"""Run ONCE from your EC2 instance or laptop (with AWS permissions): creates the DynamoDB tables, TTL and SNS topic."""
import os, boto3
from botocore.exceptions import ClientError
R, P = os.environ.get("AWS_REGION", "ap-south-1"), os.environ.get("TABLE_PREFIX", "mm_")
db = boto3.client("dynamodb", region_name=R)
S = lambda n: {"AttributeName": n, "AttributeType": "S"}
K = lambda n, t: {"AttributeName": n, "KeyType": t}
specs = [
    dict(TableName=P + "users", KeySchema=[K("pk", "HASH")], AttributeDefinitions=[S("pk")]),
    dict(TableName=P + "otp", KeySchema=[K("pk", "HASH")], AttributeDefinitions=[S("pk")]),
    dict(TableName=P + "movies", KeySchema=[K("pk", "HASH")], AttributeDefinitions=[S("pk")]),
    dict(TableName=P + "seats", KeySchema=[K("pk", "HASH"), K("sk", "RANGE")], AttributeDefinitions=[S("pk"), S("sk")]),
    dict(TableName=P + "bookings", KeySchema=[K("pk", "HASH")],
         AttributeDefinitions=[S("pk"), S("email"), {"AttributeName": "created", "AttributeType": "N"}],
         GlobalSecondaryIndexes=[{"IndexName": "email-index", "KeySchema": [K("email", "HASH"), K("created", "RANGE")],
                                  "Projection": {"ProjectionType": "ALL"}}]),
]
for sp in specs:
    try:
        db.create_table(BillingMode="PAY_PER_REQUEST", **sp); print("creating", sp["TableName"])
    except ClientError as e:
        if e.response["Error"]["Code"] != "ResourceInUseException": raise
        print("already exists", sp["TableName"])
for sp in specs: db.get_waiter("table_exists").wait(TableName=sp["TableName"])
try:
    db.update_time_to_live(TableName=P + "otp", TimeToLiveSpecification={"Enabled": True, "AttributeName": "exp"})
except ClientError as e: print("TTL:", e.response["Error"]["Message"])
arn = boto3.client("sns", region_name=R).create_topic(Name="moviemagic-bookings")["TopicArn"]
print("Done. Put this in your env file:  SNS_TOPIC_ARN=" + arn)
print("Then subscribe your admin email to the topic in the SNS console and confirm the email.")
