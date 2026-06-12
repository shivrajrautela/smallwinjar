# 🫙 Small Wins Jar

> *Never forget where you started.*

A personal motivational web app where you collect your small life victories as paper chits inside beautiful animated glass jars.

![Stack](https://img.shields.io/badge/React_18-61DAFB?style=flat&logo=react&logoColor=black)
![Stack](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)
![Stack](https://img.shields.io/badge/Express-000000?style=flat&logo=express&logoColor=white)
![Stack](https://img.shields.io/badge/MongoDB-47A248?style=flat&logo=mongodb&logoColor=white)

## ✨ Features

- **Two Glass Jars** — amber jar for wins, teal jar for goals
- **Paper Chit Cards** — warm, crumpled-paper style with handwritten fonts
- **Flying Chit Animation** — when you complete a goal, it flies from the goals jar to the wins jar
- **Surprise Me** — random past win with confetti celebration
- **Category Filters** — social, skill, health, work, personal
- **Warm Design** — handcrafted, personal aesthetic with Playfair Display, Caveat, and Inter fonts
- **Full Auth** — JWT-based registration and login
- **Stats** — total wins, wins by category, recent activity

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+
- **MongoDB** running locally on port 27017

### 1. Backend

```bash
cd backend
npm install       # Already done if cloned with node_modules
cp .env.example .env  # Or use the included .env
npm run seed      # Seed demo data (user: demo@smallwins.app / demo1234)
npm run dev       # Starts on http://localhost:5000
```

### 2. Frontend

```bash
cd frontend
npm install       # Already done if cloned with node_modules
npm run dev       # Starts on http://localhost:5173
```

### 3. Open the app

Visit **http://localhost:5173** and log in with:
- **Email:** `demo@smallwins.app`
- **Password:** `demo1234`

## 📁 Project Structure

```
small-wins-jar/
├── backend/                    # Node.js + Express REST API
│   ├── src/
│   │   ├── config/             # DB connection, env validation
│   │   ├── controllers/        # Auth, Wins, Goals handlers
│   │   ├── middleware/         # Auth, error handler, rate limiter
│   │   ├── models/             # User, Win, Goal (Mongoose)
│   │   ├── routes/             # API route definitions
│   │   ├── seeders/            # Demo data seeder
│   │   ├── utils/              # JWT helper, response helper
│   │   └── app.js              # Express app setup
│   └── server.js               # Entry point
│
├── frontend/                   # React + Vite SPA
│   ├── src/
│   │   ├── animations/         # Framer Motion configs
│   │   ├── components/
│   │   │   ├── Chit/           # WinChit, GoalChit, FlyingChit
│   │   │   ├── Jar/            # WinsJar, GoalsJar, JarScene
│   │   │   ├── Layout/         # Navbar, Footer
│   │   │   ├── Modals/         # AddWin, AddGoal, ViewChit
│   │   │   └── UI/             # Button, Toast, Loader, EmptyState
│   │   ├── context/            # AuthContext, JarContext
│   │   ├── hooks/              # useAuth, useWins, useGoals, useAnimation
│   │   ├── pages/              # Home, Login, Register, AllWins, AllGoals, RandomWin, Profile
│   │   ├── services/           # Axios API layer
│   │   └── utils/              # Colors, quotes, date formatting
│   └── index.html
└── README.md
```

## 🔌 API Endpoints

### Auth (`/api/auth`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/register` | Create account |
| POST | `/login` | Login, returns JWT |
| POST | `/logout` | Logout (client-side) |
| GET | `/me` | Current user profile |
| PATCH | `/me` | Update username/avatar |

### Wins (`/api/wins`) — all protected
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | All user's wins |
| POST | `/` | Add a new win |
| GET | `/random` | Random win |
| GET | `/stats` | Win statistics |
| GET | `/:id` | Single win |
| PATCH | `/:id` | Update a win |
| DELETE | `/:id` | Delete a win |

### Goals (`/api/goals`) — all protected
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | All goals (filter by status) |
| POST | `/` | Add a new goal |
| PATCH | `/:id` | Update a goal |
| PATCH | `/:id/complete` | **Complete goal → creates win** |
| DELETE | `/:id` | Delete a goal |

## 🎨 Design System

| Element | Value |
|---------|-------|
| Background | `#1C1A16` (deep warm charcoal) |
| Wins Jar | `#F5C97A` (amber) |
| Goals Jar | `#7CB5A0` (sage teal) |
| Chit Paper | `#FFF8E7`, `#F5ECD7`, `#FDECC0` |
| Accent | `#E8863A` (warm orange) |
| Ink | `#3B2F1E` |
| Display Font | Playfair Display |
| Handwritten | Caveat |
| Body | Inter |

## 🔐 Demo Credentials

After running `npm run seed`:
- **Email:** `demo@smallwins.app`
- **Password:** `demo1234`
- Pre-loaded with 8 wins and 3 goals

## 📝 License

MIT
