# MOVIE MAGIC

Open `index.html` (Acode: Preview).

## Two modes
- **Local demo mode (default):** `API_BASE=""` in `api.js`. Accounts and bookings stay in the browser. OTP emails use EmailJS (see `EMAILJS` in `login.html`).
- **AWS mode:** deploy `backend/` (Flask on EC2, DynamoDB, SES, SNS, IAM; steps in `backend/AWS_SETUP.md`), then set `API_BASE` in `api.js` to your HTTPS server URL. Registration, login, password reset, OTP email, bookings and cancellations then run on the server, and two people can never book the same seat.

## Status and limits
- The backend and the website changes were syntax-checked only. They have NOT been run on a real AWS account. Expect to debug when you first deploy.
- Server checks: email OTP (hashed, 5 min, 5 tries), password hashing, signed login tokens (7 days), login lockout, atomic seat booking.
- Payment is a demo. The server trusts the ticket price sent by the website (the movie list lives in `script.js`), and refunds are display-only. Do not use for real money.
- Not built: a movie list API, admin screens, rate limiting by IP (add AWS WAF or API Gateway throttling for real traffic).
- Movies, showtimes and seats are sample data. Posters are hotlinked from third-party sites.

## Admin: edit movies
- A search button (magnifier) is now in the header and jumps to the movie search bar.
- Admins also see a gear button that opens a searchable movie list with Edit. They can change title, genre, language, duration, rating, price, tag line, poster link and showtimes, or restore the original.
- **AWS mode:** put admin emails in `ADMIN_EMAILS` in `/etc/moviemagic.env` (comma separated). The server checks this on every change, so hiding the button is not the only protection. Rerun `setup_aws.py` once to create the new `mm_movies` table, and update the IAM policy from `iam-policy.json`.
- **Local demo mode:** add your email to `ADMIN_EMAILS` in `api.js`. Edits are saved only in that browser, and this check is NOT secure.
- Admin edits change what is shown and the showtimes offered. The server still trusts the ticket price sent by the website.

## Live showtimes, GPS and nearby theatres
- Showtimes are hidden once they have started (uses the phone's clock). A Today / Tomorrow switch lets you book the next day. The server also rejects shows that already started.
- The GPS button (search panel and booking window) asks for your location, fills in your city, and lists nearby cinemas from OpenStreetMap, nearest first. Your location is not stored or sent to our server.
- Limits: OpenStreetMap coverage varies, so small towns may show few or no cinemas, and the free lookup services can be slow. Before GPS is used, a list of popular theatres (Prasads IMAX, AMB Cinemas, PVR, INOX, etc.) is shown. Theatre names are real but **showtimes and seats are demo data**, not those theatres' schedules. GPS needs https and your permission. The PDF ticket does not show the theatre yet.
- AWS mode: redeploy `backend/app.py` (seat keys now include date and theatre).

## Movie catalogue sections (admin)
The catalogue is displayed in separate **Upcoming movies** and **Released movies** shelves. In the Admin movie manager, use **Mark released** or **Move to upcoming** to change a title's shelf. The Edit/Add form also includes a **Movie section** selector. These changes are saved in the MovieMagic movies DynamoDB table when the API is enabled; demo mode stores them in the current browser only.

When deploying this update to AWS, deploy both the frontend and `backend/app.py`, then restart the `moviemagic` systemd service. The backend now accepts and stores the `releaseStatus` field on movie edit records. No DynamoDB table schema change is required because the table stores movie fields as item attributes.
