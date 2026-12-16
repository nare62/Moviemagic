# Deploy the Movie Magic API on AWS

Not tested on a real AWS account. Do these in order. Costs: EC2, DynamoDB, SES and SNS can all cost money after any free tier; check your AWS billing page.

1. **SES (email):** SES console, Verified identities, verify a sender email (or your domain). New accounts are in *sandbox*: you can only email verified addresses until you request production access. Put the sender in `SES_SENDER`.
2. **IAM role:** IAM, Roles, create a role for **EC2**. Add an inline policy from `iam-policy.json` (replace `REGION` and `ACCOUNT_ID`). This gives the server only what it needs. Never put AWS keys in website code.
3. **EC2:** launch an Ubuntu instance, attach that role, and open ports 22 (only your IP), 80 and 443 in the security group.
4. **Copy and install:** upload the `backend/` folder to `/home/ubuntu/backend`, then:
   `cd backend && sudo apt update && sudo apt install -y python3-venv nginx && python3 -m venv venv && venv/bin/pip install -r requirements.txt`
5. **Settings:** `sudo cp .env.example /etc/moviemagic.env`, edit it (new random `SECRET_KEY`, your `ALLOWED_ORIGINS`), then `sudo chmod 600 /etc/moviemagic.env`.
6. **Create tables and SNS topic (once):** run `setup_aws.py` from your laptop (with an admin AWS CLI profile) or with temporary creation permissions, since the runtime `iam-policy.json` intentionally omits `CreateTable`/`CreateTopic`: `set -a; . /etc/moviemagic.env; set +a; venv/bin/python setup_aws.py`. Copy the printed `SNS_TOPIC_ARN` into the env file, and subscribe your admin email to the topic in the SNS console.
7. **Run it:** `sudo cp moviemagic.service /etc/systemd/system/ && sudo systemctl enable --now moviemagic`. Check with `curl http://127.0.0.1:5000/api/health`.
8. **HTTPS (required):** a site on https (GitHub Pages) cannot call a plain http server. Point a domain name (for example `api.yourdomain.com`) at the instance, copy `nginx-moviemagic.conf` to `/etc/nginx/sites-available/`, enable it, then run `sudo certbot --nginx -d api.yourdomain.com`.
9. **Connect the website:** open `api.js` and set `const API_BASE="https://api.yourdomain.com";`. Make sure your website address is in `ALLOWED_ORIGINS`, then restart: `sudo systemctl restart moviemagic`.

If something fails: `sudo journalctl -u moviemagic -n 50`.
