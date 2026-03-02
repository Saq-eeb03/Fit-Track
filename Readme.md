# 🏋️ Fit-Track

<div align="center">

![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

**A full-stack fitness tracking web application built with the MERN stack.**  
Log workouts, monitor your progress, and stay consistent on your fitness journey.

[Report Bug](https://github.com/Saq-eeb03/Fit-Track/issues) · [Request Feature](https://github.com/Saq-eeb03/Fit-Track/issues)

</div>

---

## 📋 Table of Contents

- [About the Project](#-about-the-project)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Running the App](#running-the-app)
- [API Endpoints](#-api-endpoints)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

---

## 📖 About the Project

**Fit-Track** is a full-stack fitness tracking application that lets users log and monitor their workout activities over time. Built with the **MERN stack** (MongoDB, Express.js, React, Node.js), it features a separate `frontend` and `backend` that communicate via a RESTful API.

Whether you're just starting your fitness journey or optimizing your training, Fit-Track gives you a clean and intuitive interface to keep all your workout data in one place.

---

## ✨ Features

- 🔐 **User Authentication** — Secure register/login using JWT
- 💪 **Workout Logging** — Track exercises with sets, reps, weight, and duration
- 📊 **Progress Dashboard** — Summary of recent workouts and activity
- 🗂️ **Workout History** — Browse all past workout sessions
- ✏️ **Full CRUD** — Create, read, update, and delete workouts
- 🔒 **Protected Routes** — Private pages for authenticated users only
- 📱 **Responsive UI** — Works on desktop, tablet, and mobile

---

## 🛠 Tech Stack

### Frontend
| Technology | Role |
|---|---|
| React.js | UI Library |
| React Router DOM | Client-side Routing |
| Context API | Global State Management |
| Axios | HTTP Client |

### Backend
| Technology | Role |
|---|---|
| Node.js | JavaScript Runtime |
| Express.js | Web Server Framework |
| MongoDB | NoSQL Database |
| Mongoose | MongoDB ODM |
| JSON Web Token (JWT) | Authentication |
| bcryptjs | Password Hashing |
| dotenv | Environment Variables |
| cors | Cross-Origin Resource Sharing |

---

## 📁 Project Structure
```
Fit-Track/
│
├── backend/
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── controllers/            # Route logic
│   ├── middleware/
│   │   └── authMiddleware.js   # JWT verification
│   ├── models/
│   │   ├── User.js             # User schema
│   │   └── Workout.js          # Workout schema
│   ├── routes/
│   │   ├── authRoutes.js       # /api/auth
│   │   └── workoutRoutes.js    # /api/workouts
│   └── server.js               # Entry point
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/         # Reusable components
│       ├── context/            # Auth context
│       ├── hooks/              # Custom hooks
│       ├── pages/              # Page views
│       ├── App.js              # Routes
│       └── index.js            # Entry point
│
├── .gitignore
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v16+
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [MongoDB](https://www.mongodb.com/) (local) or a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster

---

### Installation

**1. Clone the repository**
```bash
git clone https://github.com/Saq-eeb03/Fit-Track.git
cd Fit-Track
```

**2. Install Backend Dependencies**
```bash
cd backend
npm install
```

**3. Install Frontend Dependencies**
```bash
cd ../frontend
npm install
```

---

### Environment Variables

Create a `.env` file inside the `backend/` folder:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

| Variable | Description |
|---|---|
| `PORT` | Port for the backend server (default: `5000`) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key for signing JWT tokens |

> ⚠️ Never commit your `.env` file — it's already in `.gitignore`.

---

### Running the App

**Start the Backend**
```bash
cd backend
npm run dev
```

API will run at: `http://localhost:5000`

**Start the Frontend**
```bash
cd frontend
npm start
```

App will open at: `http://localhost:3000`

> 💡 If a `concurrently` script is set up in the root `package.json`, you can run both with:
> ```bash
> npm run dev
> ```

---

## 📡 API Endpoints

### Auth — `/api/auth`

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `POST` | `/api/auth/register` | Register a new user | ❌ |
| `POST` | `/api/auth/login` | Login and receive JWT | ❌ |

### Workouts — `/api/workouts`

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `GET` | `/api/workouts` | Get all workouts (current user) | ✅ |
| `GET` | `/api/workouts/:id` | Get single workout | ✅ |
| `POST` | `/api/workouts` | Create new workout | ✅ |
| `PATCH` | `/api/workouts/:id` | Update workout | ✅ |
| `DELETE` | `/api/workouts/:id` | Delete workout | ✅ |

> Protected routes require a JWT in the `Authorization` header:
> ```
> Authorization: Bearer <your_token>
> ```

---

## 🤝 Contributing

Contributions are welcome! To get started:

1. Fork the repo
2. Create your branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add: your feature"`
4. Push to your branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).

---

## 📬 Contact

**Saqeeb** — [@Saq-eeb03](https://github.com/Saq-eeb03)  
Project: [https://github.com/Saq-eeb03/Fit-Track](https://github.com/Saq-eeb03/Fit-Track)

---

<div align="center">Made with ❤️ using the MERN Stack</div>
