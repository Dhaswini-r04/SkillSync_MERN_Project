# SkillSync — MERN Student Collaboration Platform

A beginner-friendly MERN starter project for discovering student projects and collaborating with other learners.

## Features included
- Student registration and login (JWT + bcrypt password hashing)
- Protected dashboard
- Create, browse, and join project listings
- MongoDB persistence
- Responsive React interface
- Express REST API

## Requirements
- Node.js LTS and npm
- MongoDB local installation **or** a MongoDB Atlas database

## 1. Configure the backend
```bash
cd backend
npm install
```
Copy `.env.example` to `.env` and fill in:
- `MONGO_URI`: your MongoDB connection string
- `JWT_SECRET`: a long random secret
- `PORT`: 5000 (default)

Start the backend:
```bash
npm run dev
```
API runs at `http://localhost:5000`.

## 2. Configure the frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the local URL printed by Vite (normally `http://localhost:5173`).

## 3. Try it
1. Register a student account.
2. Sign in.
3. Create a project in the Projects section.
4. Browse projects and use Join to request to join another project.

## API routes
| Method | Route | Purpose |
|---|---|---|
| GET | `/api/health` | API health check |
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Sign in |
| GET | `/api/auth/me` | Get current user (protected) |
| GET | `/api/projects` | List projects |
| POST | `/api/projects` | Create project (protected) |
| POST | `/api/projects/:id/join` | Request to join (protected) |

## Project structure
```text
SkillSync/
├── backend/
│   ├── config/db.js
│   ├── middleware/auth.js
│   ├── models/Project.js
│   ├── models/User.js
│   ├── routes/authRoutes.js
│   ├── routes/projectRoutes.js
│   ├── .env.example
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/Navbar.jsx
│   │   ├── context/AuthContext.jsx
│   │   ├── pages/Dashboard.jsx
│   │   ├── pages/Login.jsx
│   │   ├── pages/Register.jsx
│   │   ├── pages/Projects.jsx
│   │   ├── services/api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── index.html
│   └── package.json
└── README.md
```

## Important learning notes
- Never commit your real `.env` file or share your database password.
- This is a learning/MVP foundation, not a production-audited service.
- Before public production use, add email verification, password reset, rate limiting, stronger validation, security headers, logging, and deployment-specific configuration.
