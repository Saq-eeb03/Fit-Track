# Fit-Track – Gym & Fitness Management System (MERN)

Fit-Track is a full-stack **Gym and Fitness Management System** built using the **MERN stack (MongoDB, Express.js, React.js, and Node.js)**. The application helps gym owners and administrators manage members, track membership details, and maintain organized records through a modern and responsive web interface.

The project focuses on **simplicity, scalability, and real-world usability**, making it suitable for academic projects as well as small to medium fitness centers.

---

## Features

- Add, view, edit, and delete gym members  
- Auto-generated member IDs  
- Card-based member display  
- Manage membership next due dates
- Monthly Money collection Summary
- RESTful API architecture  
- Responsive and user-friendly UI  

---

## Tech Stack

### Frontend
- React.js
- Axios
- CSS

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

---

## Project Structure

### Backend (`src/`)
- `src/models/` – MongoDB schemas and data models  
- `src/routes/` – API route definitions  
- `src/controllers/` – Business logic and request handling  
- `src/config/` – Database and environment configuration  
- `src/server.js` – Backend application entry point  

### Frontend
- `frontend/src/components/` – Reusable UI components  
- `frontend/src/pages/` – Page-level components  
- `frontend/src/services/` – API communication logic  

### Root
- `README.md` – Project documentation
---

## Installation & Setup

1️ Clone the Repository
```bash
git clone https://github.com/your-username/Fit-Track.git
cd Fit-Track

```
2️ Backend Setup
```bash

Create a .env file in the backend folder:
in .env folder add following content:

PORT=3001
MONGO_URI=your_mongodb_connection_string

cd backend
npm install
npm run dev
```

3️ Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
---

Use Cases:

Gym Management Systems

Fitness Center Administration

MERN Stack Academic Project

Mini / Major Project for Computer Science
---

Future Enhancements

Role-based authentication (Admin / Trainer)

Workout recommendations by muscle group

Time-based exercise suggestions

Payment and subscription tracking

Analytics dashboard

---

Author

Shakeeb Chougle

===

License

This project is for educational purposes.




