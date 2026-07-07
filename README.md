# AI Career Assistant — Module 1: Authentication

This module delivers a fully working authentication system end-to-end:
FastAPI + MongoDB Atlas backend, React + Tailwind frontend, JWT access/refresh
tokens, bcrypt password hashing, protected routes, and 5 frontend pages
(Landing, Login, Signup, Forgot Password, Reset Password) with full
light/dark/system theming.

No Dashboard or AI features are included in this module by design.

---

## 1. Backend Setup (FastAPI + MongoDB Atlas)

```bash
cd backend
python3 -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
```

Edit `.env`:
- `MONGODB_URI` → your MongoDB Atlas connection string (create a free cluster at
  https://www.mongodb.com/atlas if you don't have one; add your IP to the
  Atlas network access list).
- `JWT_SECRET_KEY` / `JWT_REFRESH_SECRET_KEY` → generate strong random strings, e.g.:
  ```bash
  python3 -c "import secrets; print(secrets.token_hex(32))"
  ```
- `SMTP_*` → optional for this module. If left blank, the "forgot password" email
  is printed to the server console instead of sent, so the full flow can still be
  tested without a real mailbox.

Run the API:

```bash
uvicorn app.main:app --reload --port 8000
```

- API base URL: `http://localhost:8000`
- Interactive docs: `http://localhost:8000/docs`
- Health check: `http://localhost:8000/health`

### Test the backend directly

```bash
# Register
curl -X POST http://localhost:8000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"full_name":"Jordan Lee","email":"jordan@example.com","password":"Passw0rd123"}'

# Login (returns access_token, sets httpOnly refresh cookie)
curl -X POST http://localhost:8000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{"email":"jordan@example.com","password":"Passw0rd123"}'

# Access a protected route (replace <TOKEN> with the access_token above)
curl http://localhost:8000/api/v1/users/profile \
  -H "Authorization: Bearer <TOKEN>"

# Refresh the access token using the saved cookie
curl -X POST http://localhost:8000/api/v1/auth/refresh -b cookies.txt

# Forgot password (check server console for the reset link if SMTP isn't configured)
curl -X POST http://localhost:8000/api/v1/auth/forgot-password \
  -H "Content-Type: application/json" \
  -d '{"email":"jordan@example.com"}'
```

---

## 2. Frontend Setup (React + Vite + Tailwind)

```bash
cd frontend
npm install
cp .env.example .env
```

`.env` should point at your running backend:
```
VITE_API_BASE_URL=http://localhost:8000
```

Run the dev server:

```bash
npm run dev
```

Visit `http://localhost:5173`.

### Pages to test

| Route | Page |
|---|---|
| `/` | Landing page |
| `/signup` | Create an account → auto-logs in on success |
| `/login` | Log in with an existing account |
| `/forgot-password` | Request a reset link |
| `/reset-password?token=...` | Set a new password (token comes from the email/console log) |

### What to verify

1. **Theme toggle** (top-right on every page): switch Light / Dark / System — the
   whole UI (colors, cards, inputs, sidebar-brand-panel) should transition smoothly,
   and your choice should persist across a page reload.
2. **Responsive layout**: resize the browser or use device toolbar — the auth
   brand panel collapses on mobile, the navbar adapts, forms stay usable at
   320px width and up.
3. **Signup → auto-login**: after signing up, you should land authenticated
   (an access token is held in memory) with no dashboard yet (expected —
   arrives in Module 2).
4. **Session persistence**: refresh the page after logging in — the app calls
   `/api/v1/auth/refresh` on load using the httpOnly cookie and restores your
   session silently.
5. **Forgot / reset password**: submit an email on `/forgot-password`, copy the
   reset link from the backend console (or your inbox if SMTP is configured),
   open it, and set a new password — you should be redirected to `/login`.
6. **Validation & errors**: try weak passwords, mismatched confirmations, and
   wrong credentials — inline field errors and toast notifications should
   appear appropriately.

---

## 3. Architecture Notes

- **Access tokens** live only in memory on the frontend (not localStorage), to
  reduce XSS exposure. **Refresh tokens** are httpOnly, Secure (in production),
  SameSite=Strict cookies, hashed before being stored in MongoDB.
- **Axios interceptor** automatically retries a request once with a refreshed
  access token on a 401, queuing concurrent requests during the refresh.
- **Backend layering**: routes → services → repositories → MongoDB (Motor),
  matching the architecture defined in Module 0.
- **Role-based guard** (`require_role`) is in place in `auth_middleware.py`,
  ready for the Admin module later — not yet used by any route in this module.

---

## 4. Deployment Notes (for later, not required to test locally)

- Frontend → Vercel: set `VITE_API_BASE_URL` to your deployed Render backend URL.
- Backend → Render: set all `.env` values as environment variables in the Render
  dashboard; set `ENVIRONMENT=production` so refresh cookies are marked `Secure`.
- Database → MongoDB Atlas: whitelist Render's outbound IPs (or `0.0.0.0/0` for
  simplicity during early development).
