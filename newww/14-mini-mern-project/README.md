# Mini MERN Task Manager

Deployment-ready mini MERN stack app with JWT authentication and CRUD tasks.

## Structure
- `backend/` — Express + Mongoose + JWT + CORS REST API
- `frontend/` — React UI (`App.jsx`)

## Local Setup

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env
npm start
```

### 2. Frontend (Vite React)
```bash
npm create vite@latest client -- --template react
# Replace client/src/App.jsx with frontend/App.jsx
# Add VITE_API_URL=http://localhost:5000/api in client/.env
cd client && npm install && npm run dev
```

## API Endpoints
| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| POST | `/api/register` | No | Register user |
| POST | `/api/login` | No | Login & get JWT |
| GET | `/api/tasks` | Yes | List user tasks |
| POST | `/api/tasks` | Yes | Create task |
| PUT | `/api/tasks/:id` | Yes | Update task |
| DELETE | `/api/tasks/:id` | Yes | Delete task |

## Deployment Checklist
- **Database:** MongoDB Atlas cluster -> copy connection string to `MONGO_URI`.
- **Backend (Render / Railway):** Set `PORT`, `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`; start command `npm start`.
- **Frontend (Vercel / Netlify):** Set `VITE_API_URL` to deployed backend URL + `/api`.
