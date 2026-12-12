# ✒ Inkwell — Blog Platform with Comments (MERN)

React + Tailwind frontend · Express REST API · MongoDB/Mongoose · JWT auth · bcrypt

## Prerequisites
Node.js 18+, and MongoDB (local `mongod` or a free MongoDB Atlas URI).

## Run locally
```bash
# 1. Backend
cd backend
cp .env.example .env        # edit MONGO_URI and JWT_SECRET
npm install
npm run dev                 # http://localhost:5000

# 2. Frontend (new terminal)
cd frontend
npm install
npm run dev                 # http://localhost:5173  (proxies /api to :5000)
```

## API
| Method | Endpoint | Auth |
|---|---|---|
| POST | /api/auth/register, /api/auth/login | – |
| GET | /api/auth/me | ✔ |
| GET | /api/blogs?q=&category=&sort=newest\|oldest&author= | – |
| GET | /api/blogs/:id | – |
| POST / PUT / DELETE | /api/blogs, /api/blogs/:id | ✔ (owner for PUT/DELETE) |
| GET | /api/blogs/:id/comments | – |
| POST | /api/blogs/:id/comments | ✔ |
| PUT / DELETE | /api/comments/:id | ✔ (owner) |

## Manual test checklist
Register → login → create post (try URL and upload cover) → see it on Home → search / filter / sort →
comment, edit and delete your comment → log in as a 2nd user and confirm you cannot edit/delete the first user's post or comments (403).

## Deployment
- **Database:** MongoDB Atlas → set `MONGO_URI`.
- **Backend:** Render/Railway; set `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` (your frontend URL); start command `npm start`.
- **Frontend:** `npm run build` → deploy `dist/` to Netlify/Vercel. Since the API is on another domain, set axios `baseURL` in `src/services/api.js` to your backend URL + `/api`.
