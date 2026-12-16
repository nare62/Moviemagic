"""Movie Magic API: Flask + boto3 on EC2. DynamoDB stores data, SES sends email, SNS sends admin alerts,
an IAM role grants permissions (no AWS keys in code). STARTER CODE: syntax-checked only, not run on real AWS.
Read AWS_SETUP.md first."""
import os, re, time, hmac, hashlib, secrets, logging
from datetime import datetime, timezone, timedelta
import boto3
from boto3.dynamodb.conditions import Key
from boto3.dynamodb.types import TypeSerializer
from botocore.exceptions import ClientError
from flask import Flask, request, jsonify
from itsdangerous import URLSafeTimedSerializer, BadSignature, SignatureExpired
from werkzeug.exceptions import HTTPException
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = 32 * 1024
log = logging.getLogger("moviemagic")
# Load local .env if present (without overriding real environment variables)
_env_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".env")
if os.path.isfile(_env_path):
    with open(_env_path, encoding="utf-8") as _ef:
        for _line in _ef:
            _line = _line.strip()
            if _line and not _line.startswith("#") and "=" in _line:
                _k, _v = _line.split("=", 1)
                os.environ.setdefault(_k.strip(), _v.strip().strip('"').strip("'"))
REGION = os.environ.get("AWS_REGION", "ap-south-1")
SENDER = os.environ.get("SES_SENDER", "")    # verified SES identity
SECRET = os.environ.get("SECRET_KEY", "")    # long random string
if not SENDER or not SECRET:
    raise RuntimeError("Missing required environment variables: SES_SENDER and SECRET_KEY must be set (see .env.example).")
ORIGINS = [o.strip() for o in os.environ.get("ALLOWED_ORIGINS", "").split(",") if o.strip()]
SNS_TOPIC = os.environ.get("SNS_TOPIC_ARN", "")
ADMINS = {e.strip().lower() for e in os.environ.get("ADMIN_EMAILS", "").split(",") if e.strip()}
FEE = int(os.environ.get("CONVENIENCE_FEE", "10"))   # must match CONVENIENCE_FEE in script.js
P = os.environ.get("TABLE_PREFIX", "mm_")
ddb = boto3.resource("dynamodb", region_name=REGION)
db = ddb.meta.client
_ser = TypeSerializer()
def ddb_item(d): return {k: _ser.serialize(v) for k, v in d.items()}
users, otps, bookings = ddb.Table(P + "users"), ddb.Table(P + "otp"), ddb.Table(P + "bookings")
seats_tbl, movie_edits = ddb.Table(P + "seats"), ddb.Table(P + "movies")
ses, sns = boto3.client("ses", region_name=REGION), boto3.client("sns", region_name=REGION)
auth_tokens = URLSafeTimedSerializer(SECRET, salt="mm-auth")
proofs = URLSafeTimedSerializer(SECRET, salt="mm-proof")
EMAIL = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
SEAT, TIME = re.compile(r"^[A-F][1-9]$"), re.compile(r"^(1[0-2]|[1-9]):[0-5]\d [AP]M$")
OTP_TTL, OTP_COOLDOWN, OTP_TRIES, PROOF_TTL = 300, 30, 5, 600

def now(): return int(time.time())
IST = timezone(timedelta(hours=5, minutes=30))
TH_ID = re.compile(r"^(default|pop-[a-z0-9-]{2,40}|[nwr]\d{1,15})$")
def show_date(day): return (datetime.now(IST) + timedelta(days=day)).strftime("%d/%m/%Y")
def mins(t):
    h, rest = t.split(":"); m, ap = rest.split(" ")
    return (int(h) % 12 + (12 if ap == "PM" else 0)) * 60 + int(m)
def err(msg, code=400): return jsonify(error=msg), code
def body(): return request.get_json(silent=True) or {}
def mail(to, subject, text):
    ses.send_email(Source=SENDER, Destination={"ToAddresses": [to]},
                   Message={"Subject": {"Data": subject}, "Body": {"Text": {"Data": text}}})
def digest(pk, code): return hmac.new(SECRET.encode(), (pk + code).encode(), hashlib.sha256).hexdigest()
def current_email():
    h = request.headers.get("Authorization", "")
    if not h.startswith("Bearer "): return None
    try: return auth_tokens.loads(h[7:], max_age=7 * 86400)["email"]
    except (BadSignature, SignatureExpired): return None
def proof_ok(token, email, purpose):
    try: d = proofs.loads(str(token), max_age=PROOF_TTL)
    except (BadSignature, SignatureExpired): return False
    return d.get("email") == email and d.get("purpose") == purpose
def session(email, name): return jsonify(token=auth_tokens.dumps({"email": email}), name=name, email=email, admin=email in ADMINS)

@app.after_request
def cors(r):
    o = request.headers.get("Origin")
    if o and o in ORIGINS:
        r.headers["Access-Control-Allow-Origin"] = o
        r.headers["Vary"] = "Origin"
        r.headers["Access-Control-Allow-Headers"] = "Content-Type, Authorization"
        r.headers["Access-Control-Allow-Methods"] = "GET, POST, DELETE, OPTIONS"
    return r

@app.before_request
def preflight():
    if request.method == "OPTIONS": return "", 204

@app.errorhandler(Exception)
def failure(e):
    if isinstance(e, HTTPException): return jsonify(error=e.description), e.code
    log.exception("unhandled error")
    return err("Server error. Please try again.", 500)

@app.get("/api/health")
def health(): return jsonify(ok=True)

# ---------- Email OTP ----------
def otp_args():
    d = body(); email = str(d.get("email", "")).strip().lower(); purpose = d.get("purpose")
    if not EMAIL.match(email) or purpose not in ("register", "reset"): return None
    return email, purpose, str(d.get("code", ""))

@app.post("/api/otp/send")
def otp_send():
    a = otp_args()
    if not a: return err("Invalid request.")
    email, purpose, _ = a
    pk, t = f"{purpose}#{email}", now()
    item = otps.get_item(Key={"pk": pk}).get("Item")
    if item and t - int(item["sent"]) < OTP_COOLDOWN: return err("Please wait before requesting another code.", 429)
    if purpose == "reset" and not users.get_item(Key={"pk": email}).get("Item"):
        return jsonify(ok=True)                      # same answer: do not reveal which emails have accounts
    code = str(secrets.randbelow(900000) + 100000)
    mail(email, "Your Movie Magic verification code",
         f"Your Movie Magic code is {code}. It expires in 5 minutes. If you did not request it, ignore this email.")
    otps.put_item(Item={"pk": pk, "h": digest(pk, code), "exp": t + OTP_TTL, "sent": t, "tries": 0})
    return jsonify(ok=True)

@app.post("/api/otp/verify")
def otp_verify():
    a = otp_args()
    if not a: return err("Invalid request.")
    email, purpose, code = a
    pk = f"{purpose}#{email}"
    item = otps.get_item(Key={"pk": pk}).get("Item")
    if not item or now() > int(item["exp"]): return err("Code expired. Request a new one.")
    if int(item["tries"]) >= OTP_TRIES: return err("Too many attempts. Request a new code.", 429)
    if not hmac.compare_digest(item["h"], digest(pk, code)):
        otps.update_item(Key={"pk": pk}, UpdateExpression="ADD tries :one", ExpressionAttributeValues={":one": 1})
        return err("Incorrect code.")
    otps.delete_item(Key={"pk": pk})
    return jsonify(ok=True, proof=proofs.dumps({"email": email, "purpose": purpose}))

# ---------- Accounts ----------
@app.post("/api/register")
def register():
    d = body(); name = str(d.get("name", "")).strip()[:60]
    email = str(d.get("email", "")).strip().lower(); pw = str(d.get("password", ""))
    if len(name) < 2 or not EMAIL.match(email) or not 6 <= len(pw) <= 100: return err("Please check your details.")
    if not proof_ok(d.get("proof"), email, "register"): return err("Email not verified. Request a new code.", 403)
    try:
        users.put_item(Item={"pk": email, "name": name, "pw": generate_password_hash(pw), "created": now()},
                       ConditionExpression="attribute_not_exists(pk)")
    except ClientError as e:
        if e.response["Error"]["Code"] == "ConditionalCheckFailedException": return err("An account with this email already exists.", 409)
        raise
    return session(email, name)

@app.post("/api/login")
def login():
    d = body(); email = str(d.get("email", "")).strip().lower(); pw = str(d.get("password", ""))
    u = users.get_item(Key={"pk": email}).get("Item") if EMAIL.match(email) else None
    if u and int(u.get("locked_until", 0)) > now(): return err("Too many failed attempts. Try again in 10 minutes.", 429)
    if not u or not check_password_hash(u["pw"], pw):
        if u:
            f = int(u.get("fail_count", 0)) + 1
            users.update_item(Key={"pk": email}, UpdateExpression="SET fail_count=:f, locked_until=:l",
                              ExpressionAttributeValues={":f": 0 if f >= 5 else f, ":l": now() + 600 if f >= 5 else 0})
        return err("Email or password is incorrect.", 401)
    if int(u.get("fail_count", 0)):
        users.update_item(Key={"pk": email}, UpdateExpression="SET fail_count=:z", ExpressionAttributeValues={":z": 0})
    return session(email, u["name"])

@app.post("/api/reset-password")
def reset_password():
    d = body(); email = str(d.get("email", "")).strip().lower(); pw = str(d.get("password", ""))
    if not EMAIL.match(email) or not 6 <= len(pw) <= 100: return err("Please check your details.")
    if not proof_ok(d.get("proof"), email, "reset"): return err("Email not verified. Request a new code.", 403)
    try:
        users.update_item(Key={"pk": email}, UpdateExpression="SET pw=:p, fail_count=:z, locked_until=:z",
                          ConditionExpression="attribute_exists(pk)",
                          ExpressionAttributeValues={":p": generate_password_hash(pw), ":z": 0})
    except ClientError as e:
        if e.response["Error"]["Code"] == "ConditionalCheckFailedException": return err("No account found for this email.", 404)
        raise
    return jsonify(ok=True)

# ---------- Seats and bookings ----------
def public(b):
    return {"code": b["pk"], "title": b["title"], "image": b.get("image", ""), "time": b["time"], "date": b["date"],
            "seats": list(b["seats"]), "base": int(b["base"]), "fee": int(b["fee"]), "total": int(b["total"]),
            "payment": b.get("payment", {}), "status": b["status"],
            "theatre": b.get("theatre", ""), "theatreId": b.get("theatreId", "default")}

@app.get("/api/seats")
def taken_seats():
    mid, t, day, th = request.args.get("movieId", ""), request.args.get("time", ""), request.args.get("day", "0"), request.args.get("theatre", "default")
    if not mid.isdigit() or not TIME.match(t) or day not in ("0", "1") or not TH_ID.match(th): return err("Invalid request.")
    r = seats_tbl.query(KeyConditionExpression=Key("pk").eq(f"{mid}#{show_date(int(day))}#{t}#{th}"))
    return jsonify(seats=[i["sk"] for i in r["Items"]])

@app.post("/api/bookings")
def create_booking():
    email = current_email()
    if not email: return err("Please log in.", 401)
    d = body(); mid, t, seats, price = d.get("movieId"), str(d.get("time", "")), d.get("seats"), d.get("price")
    day = d.get("day", 0); th = d.get("theatre") if isinstance(d.get("theatre"), dict) else {"id": "default", "name": "Movie Magic Demo Cinema"}
    ok = (isinstance(mid, int) and 0 < mid < 100000 and TIME.match(t) and isinstance(seats, list) and 1 <= len(seats) <= 8
          and all(isinstance(s, str) and SEAT.match(s) for s in seats) and len(set(seats)) == len(seats)
          and isinstance(price, int) and 50 <= price <= 1000)
    if not ok: return err("Invalid booking request.")
    thid, thname = str(th.get("id", "")), str(th.get("name", ""))[:80]
    if day not in (0, 1) or isinstance(day, bool) or not TH_ID.match(thid): return err("Invalid booking request.")
    clock = datetime.now(IST)
    if day == 0 and mins(t) <= clock.hour * 60 + clock.minute: return err("That show has already started. Please choose another time.")
    pay = d.get("payment") if isinstance(d.get("payment"), dict) else {}
    img = str(d.get("image", ""))
    bid, n = "MM" + secrets.token_hex(3).upper(), len(seats)
    item = {"pk": bid, "email": email, "title": str(d.get("title", ""))[:80], "image": img if img.startswith("https://") and len(img) < 600 else "",
            "time": t, "movieId": mid, "date": show_date(day), "theatre": thname, "theatreId": thid, "show": f"{mid}#{show_date(day)}#{t}#{thid}",
            "seats": sorted(seats), "base": n * price, "fee": n * FEE, "total": n * (price + FEE),
            "payment": {"method": str(pay.get("method", "demo"))[:30], "ref": str(pay.get("ref", ""))[:30]},
            "status": "CONFIRMED", "created": now()}
    show = item["show"]
    ops = [{"Put": {"TableName": P + "seats", "Item": ddb_item({"pk": show, "sk": s, "bid": bid}), "ConditionExpression": "attribute_not_exists(pk)"}} for s in seats]
    ops.append({"Put": {"TableName": P + "bookings", "Item": ddb_item(item)}})
    try: db.transact_write_items(TransactItems=ops)      # all seats or none: prevents double booking
    except ClientError as e:
        if e.response["Error"]["Code"] == "TransactionCanceledException": return err("One of those seats was just taken. Please choose again.", 409)
        raise
    text = f"Booking {bid}: {item['title']} at {t}, seats {', '.join(item['seats'])}. Total Rs.{item['total']} (demo payment)."
    for fn in (lambda: mail(email, "Your Movie Magic booking " + bid, text),
               lambda: SNS_TOPIC and sns.publish(TopicArn=SNS_TOPIC, Subject="New booking " + bid, Message=f"{email}: {text}")):
        try: fn()
        except Exception: log.exception("notification failed")   # never fail a booking because of a notification
    return jsonify(booking=public(item)), 201

@app.get("/api/bookings")
def list_bookings():
    email = current_email()
    if not email: return err("Please log in.", 401)
    r = bookings.query(IndexName="email-index", KeyConditionExpression=Key("email").eq(email), ScanIndexForward=False, Limit=100)
    return jsonify(bookings=[public(b) for b in r["Items"]])

@app.post("/api/bookings/<bid>/cancel")
def cancel_booking(bid):
    email = current_email()
    if not email: return err("Please log in.", 401)
    b = bookings.get_item(Key={"pk": bid}).get("Item")
    if not b or b["email"] != email: return err("Booking not found.", 404)
    if b["status"] != "CONFIRMED": return err("This booking is already cancelled.", 409)
    show = b.get("show") or f"{int(b['movieId'])}#{b['time']}"
    ops = [{"Delete": {"TableName": P + "seats", "Key": ddb_item({"pk": show, "sk": s})}} for s in b["seats"]]
    ops.append({"Update": {"TableName": P + "bookings", "Key": ddb_item({"pk": bid}), "UpdateExpression": "SET #s = :c",
                           "ConditionExpression": "#s = :ok", "ExpressionAttributeNames": {"#s": "status"},
                           "ExpressionAttributeValues": ddb_item({":c": "CANCELLED", ":ok": "CONFIRMED"})}})
    try: db.transact_write_items(TransactItems=ops)
    except ClientError as e:
        if e.response["Error"]["Code"] == "TransactionCanceledException": return err("This booking is already cancelled.", 409)
        raise
    return jsonify(ok=True)

# ---------- Movie edits (admin only to change; anyone can read) ----------
def clean_movie(d):
    try:
        title, genre, language = str(d["title"]).strip()[:80], str(d["genre"]).strip()[:30], str(d["language"]).strip()[:30]
        tag, image = str(d.get("tag", "")).strip()[:40], str(d.get("image", "")).strip()
        rating, duration, price, times = str(d["rating"]).strip(), str(d["duration"]).strip(), d["price"], d["times"]
    except (KeyError, TypeError): return None
    if len(title) < 2 or not genre or not language: return None
    if not (rating == "UPCOMING" or re.fullmatch(r"(10(\.0)?|\d(\.\d)?)", rating)): return None
    if not (duration == "TBA" or re.fullmatch(r"\d{1,2}h \d{2}m", duration)): return None
    if not (isinstance(price, int) and not isinstance(price, bool) and 50 <= price <= 1000): return None
    if not (isinstance(times, list) and 1 <= len(times) <= 8 and all(isinstance(t, str) and TIME.match(t) for t in times)): return None
    if image and not (image.startswith("https://") and len(image) < 600): return None
    return {"title": title, "genre": genre, "language": language, "tag": tag, "image": image,
            "rating": rating, "duration": duration, "price": price, "times": times}

def admin_gate():
    email = current_email()
    if not email: return err("Please log in.", 401)
    if email not in ADMINS: return err("Admin access only.", 403)
    return None

@app.get("/api/movies")
def get_movie_edits():
    r = movie_edits.scan(); items = r["Items"]
    while "LastEvaluatedKey" in r:
        r = movie_edits.scan(ExclusiveStartKey=r["LastEvaluatedKey"]); items += r["Items"]
    out = {i["pk"]: {k: (int(v) if k == "price" else list(v) if k == "times" else v) for k, v in i.items() if k != "pk"} for i in items}
    return jsonify(edits=out)

@app.post("/api/admin/movies/<int:mid>")
def edit_movie(mid):
    denied = admin_gate()
    if denied: return denied
    m = clean_movie(body())
    if not m or not 0 < mid < 100000: return err("Please check the movie details.")
    movie_edits.put_item(Item={"pk": str(mid), **m})
    return jsonify(ok=True)

@app.delete("/api/admin/movies/<int:mid>")
def reset_movie(mid):
    denied = admin_gate()
    if denied: return denied
    movie_edits.delete_item(Key={"pk": str(mid)})
    return jsonify(ok=True)

if __name__ == "__main__":
    app.run(port=5000)
