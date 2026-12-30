# Trade Nest

## Run the app locally

1. Copy `Server/.env.example` to `Server/.env` and set `MONGO_URI` and a long random `JWT_SECRET`.
2. Start MongoDB, then run the API from `Server` with `npm install` and `npm run dev`.
3. Seed the initial course catalogue with `npm run seed-courses` from `Server`.
4. Create the first administrator with `npm run create-admin -- "Admin Name" admin@example.com "a-long-password"` from `Server`.
5. In `Client`, copy `.env.example` to `.env`, run `npm install`, then `npm run dev`.
6. Sign in at `/login`; administrator accounts are sent to `/admin`.

Public signups always receive the `student` role. The admin creation command is the only built-in way to create an administrator.

## API routes

- Public: `POST /api/auth/signup`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/whoami`.
- Public content: `GET /api/courses`, `POST /api/inquiries`, `GET /api/testimonials` (approved reviews only).
- Admin only: `GET /api/admin/overview`, course CRUD under `/api/admin/courses`, inquiry list/status/delete under `/api/admin/inquiries`, testimonial moderation under `/api/admin/testimonials`, and student list/status under `/api/admin/users`.

Admin APIs require the HTTP-only session cookie and an administrator role. Contact and consultation submissions are stored in MongoDB for the dashboard. Journal entries remain local to the user's browser.
