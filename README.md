# Social App API

## Run locally
1. Install Node.js and MongoDB Community Server, then start the MongoDB service.
2. The included `.env` is a local development configuration. Change `DB_URI` if MongoDB is hosted elsewhere.
3. Run `npm install` once, then `npm run build`, then `npm start`.
4. The API listens on `http://localhost:3000` only after MongoDB connects.

`npm run start:dev` runs TypeScript watch + Node watch.

Redis is optional for local testing. If `REDIS_CLOUD_URL` is empty or Redis is unreachable, OTP and session data use process memory, so it is lost when the server restarts. Email is optional in development; OTPs are printed in the server terminal. Add `EMAIL_USER` and `EMAIL_PASS` to `.env` to enable Gmail delivery.

## Signup test in Postman
Import `postman/social_app.postman_collection.json`.
1. Run **1. Signup** with a unique email.
2. Copy the 5-digit OTP printed in the API terminal into the collection variable `otp`.
3. Run **2. Confirm email**.
4. Run **3. Signin**. Access and refresh tokens are saved automatically.

Default signup JSON:
```json
{
  "firstName": "Lola",
  "lastName": "Tester",
  "email": "test@example.com",
  "password": "Test@123456",
  "gender": "female",
  "age": 25
}
```

## Important
- Never commit `.env` or real cloud credentials.
- Credentials present in the uploaded archive should be rotated, especially AWS access keys and the Redis/Upstash password. Use new values in your private `.env` only.
- The local `.env` generated for this repaired archive contains fresh development-only signing/encryption secrets and points to local MongoDB.

## User module endpoints (all need `Authorization: Bearer <accessToken>`)
| Method | Path | Purpose |
|---|---|---|
| GET / PATCH | `/user/profile` | my profile / update (firstName, lastName, age, gender, phone, bio) |
| GET | `/user/:id` | another profile (private accounts show a basic card unless you are an accepted follower) |
| POST / DELETE | `/user/:id/follow` | follow (pending if private) / unfollow or cancel request |
| GET | `/user/follow-requests` | requests I received |
| PATCH / DELETE | `/user/follow-requests/:followerId(/accept)` | accept / reject |
| GET | `/user/followers`, `/user/following` | my lists |
| GET | `/user/search?q=&page=&limit=` | search by name |
| GET | `/user/suggestions` | friends-of-friends, filled with newest users |
| GET | `/user/settings` | account settings |
| PATCH | `/user/settings/privacy` | `{ "isPrivate": true/false }` (going public accepts pending requests) |
| PATCH | `/user/settings/password` | change password (system accounts) |
