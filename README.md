# BeatBox Dance & Fitness Studio

Full-stack MERN web application for BeatBox Dance & Fitness Studio, featuring a public studio website (Home, Classes, Instructors, Gallery) and a protected admin portal for managing students, monthly fee transactions, and WhatsApp payment reminders.

## Tech Stack

- **Frontend (`client/`):** React 19, React Router 7, Bootstrap 5, Axios, React Hot Toast
- **Backend (`server/`):** Node.js, Express 5, MongoDB (Mongoose), JWT cookies, bcrypt, node-cron, Twilio (optional)

## Local Development

### 1. Backend (`server/`)

```bash
cd server
npm install
cp .env.example .env
# Edit .env with your MongoDB URI, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
npm start
```

The API runs on `http://localhost:5000`. Twilio variables are optional; if omitted, the server still boots and WhatsApp reminder requests return HTTP `503`.

### 2. Frontend (`client/`)

```bash
cd client
npm install --legacy-peer-deps
cp .env.example .env   # optional, defaults to http://localhost:5000
npm start
```

The app runs on `http://localhost:3000`.

## Deployment

### Frontend on Vercel

1. Import this repository into Vercel.
2. Set **Root Directory** to `client`.
3. Set **Install Command** to `npm install --legacy-peer-deps` and **Build Command** to `npm run build`.
4. Add environment variable:
   - `REACT_APP_API_URL` = your deployed backend URL (e.g., `https://your-backend.onrender.com`, no trailing slash).
5. `client/vercel.json` is included for React Router SPA rewrites.

### Backend on Render / Railway + MongoDB Atlas

1. Create a free MongoDB Atlas cluster and copy its connection string (`MONGO_URI`).
2. Create a Node.js web service pointing to `server/` (Build: `npm install`, Start: `node index.js`).
3. Set environment variables:
   - `NODE_ENV=production`
   - `PORT=5000` (or platform-assigned port)
   - `CLIENT_URL=https://your-frontend.vercel.app`
   - `MONGO_URI=<your-mongodb-atlas-uri>`
   - `JWT_SECRET=<strong-random-secret>`
   - `ADMIN_EMAIL=<admin-email>`
   - `ADMIN_PASSWORD=<admin-password>`
   - Optional: `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_PHONE_NUMBER`

In production (`NODE_ENV=production`), auth cookies automatically use `secure: true` and `sameSite: 'none'` for cross-origin Vercel ↔ Render/Railway authentication.

> **Note:** Streamlit Community Cloud only supports Python Streamlit apps and cannot host this MERN (React + Express + MongoDB) project.
