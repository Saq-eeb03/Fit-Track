# 🏋️ Fit-Track — Gym Management System (MERN Stack)

A full-stack **Gym Management Web Application** built with the **MERN Stack** (MongoDB, Express.js, React.js, Node.js). Fit-Track helps gym owners and administrators efficiently manage members, track membership plans, record payments, monitor overdue status, and view monthly revenue summaries — all from a clean and responsive dashboard.

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Database Schema](#-database-schema)
- [API Reference](#-api-reference)
- [Frontend Pages](#-frontend-pages)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Running the App](#running-the-app)
- [Membership Plans & Pricing](#-membership-plans--pricing)
- [Auto Overdue Detection](#-auto-overdue-detection)
- [Payment Logic](#-payment-logic)
- [Scripts Reference](#-scripts-reference)
- [Future Improvements](#-future-improvements)

---

## ✨ Features

### Member Management
- **Add new members** with name, phone, email, joining date, plan, and status
- **Auto-generated Member IDs** in format `FT-001`, `FT-002`, ... (sequential, padded)
- **View member details** by searching with Member ID
- **Edit member info** — name, phone, email, plan, status, and next due date
- **Search members** by name, email, or Member ID
- **Filter members** by status (Active / Inactive / Overdue) and plan type

### Payment Management
- **Record membership payments** — automatically updates next due date based on plan
- **Record extra/advance payments** — does not affect the due date
- **Auto-set payment amounts** based on selected membership plan
- **View full payment history** for all members or filtered by Member ID
- **Delete payments** with confirmation modal
- **Monthly collection summary** — view total revenue and payment count for any selected month

### Dashboard
- Live count of **Total Members**, **Active Members**
- **This Month's Collection** summary displayed on the home page
- Member table with status badges (Active ✅ / Overdue ⚠️ / Inactive ❌)
- Quick **View** button to navigate directly to any member's detail page

### Smart Logic
- **Auto Overdue Detection**: If a member's `nextDueDate` has passed and their status is not "Active", the system automatically marks them as `Overdue` on every fetch
- **Smart Due Date Calculation**: When a membership payment is recorded, the next due date is extended from the existing due date (if payment is before due) or from the payment date (if already past due)
- **Plan-based amounts**: Payment amounts are pre-filled based on selected plan but can be customized

---

## 🛠 Tech Stack

### Backend
| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js v5 | Web framework / REST API |
| MongoDB | NoSQL database |
| Mongoose v9 | ODM for MongoDB |
| dotenv | Environment variable management |
| cors | Cross-origin resource sharing |
| nodemon | Dev auto-restart |

### Frontend
| Technology | Purpose |
|---|---|
| React 19 | UI library |
| React Router DOM v7 | Client-side routing |
| Axios | HTTP client for API calls |
| Tailwind CSS v3 | Utility-first styling |
| DaisyUI v4 | Tailwind component library |
| Lucide React | Icon library |
| React Hot Toast | Toast notifications |
| Vite v7 | Build tool and dev server |

---

## 📁 Project Structure

```
Fit-track(MERN)/
│
├── package.json                  # Root package.json (build + start scripts)
│
├── backend/
│   ├── package.json
│   └── src/
│       ├── server.js             # Express app entry point
│       ├── config/
│       │   └── db.js             # MongoDB connection
│       ├── models/
│       │   ├── memberModel.js    # Member Mongoose schema
│       │   └── paymentModel.js   # Payment Mongoose schema
│       ├── controllers/
│       │   ├── memberController.js   # Member CRUD + search + filter + stats
│       │   └── paymentController.js  # Payment CRUD + monthly summary
│       └── routes/
│           ├── memberRoutes.js   # /members route definitions
│           └── paymentRoutes.js  # /payments route definitions
│
└── frontend/
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    └── src/
        ├── main.jsx              # React entry point
        ├── App.jsx               # Root component with routes
        ├── index.css             # Global styles
        ├── lib/
        │   └── axios.js          # Axios instance with base URL
        ├── components/
        │   └── Navbar.jsx        # Top navigation bar
        └── pages/
            ├── HomePage.jsx          # Dashboard with member table
            ├── CreateMemberPage.jsx  # Add new member form
            ├── MemberDetailPage.jsx  # Member detail, edit, payment history
            └── PaymentsPage.jsx      # Add payment, monthly summary, payment history
```

---

## 🗃 Database Schema

### Member Model (`members` collection)

| Field | Type | Required | Notes |
|---|---|---|---|
| `memberId` | String | ✅ | Auto-generated (e.g., `FT-001`) — unique |
| `Name` | String | ✅ | Trimmed |
| `phone` | String | ✅ | 10-digit |
| `email` | String | ✅ | Email pattern |
| `startDate` | Date | ✅ | Joining date |
| `Plan` | String | ✅ | `Monthly` / `Quarterly` / `Half-Yearly` / `Yearly` |
| `status` | String | ✅ | `Active` / `Inactive` / `Overdue` |
| `lastPaymentDate` | Date | ❌ | Updated on each membership payment |
| `nextDueDate` | Date | ❌ | Auto-calculated on membership payment |
| `createdAt` | Date | Auto | Mongoose timestamp |
| `updatedAt` | Date | Auto | Mongoose timestamp |

### Payment Model (`payments` collection)

| Field | Type | Required | Notes |
|---|---|---|---|
| `member` | ObjectId | ✅ | Ref to `Member` |
| `memberId` | String | ✅ | Human-readable ID (e.g., `FT-001`) |
| `amount` | Number | ✅ | Payment amount in ₹ |
| `paymentDate` | Date | ✅ | Date of payment |
| `PaymentMethod` | String | ✅ | `Cash` / `UPI` / `Card` / `Bank Transfer` |
| `Remark` | String | ❌ | Optional note; prefixed with `[EXTRA]` for extra payments |
| `createdAt` | Date | Auto | Mongoose timestamp |
| `updatedAt` | Date | Auto | Mongoose timestamp |

---

## 📡 API Reference

Base URL: `http://localhost:3001`

### Members — `/members`

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/members` | Create a new member |
| `GET` | `/members` | Get all members (with auto overdue check) |
| `GET` | `/members/filter` | Filter by `status`, `Plan`, `startDateFrom`, `startDateTo` |
| `GET` | `/members/search/:key` | Search by name, email, or memberId |
| `GET` | `/members/id/:id` | Get member by MongoDB `_id` |
| `GET` | `/members/memberid/:memberId` | Get member by custom ID (e.g., `FT-001`) |
| `PUT` | `/members/id/:id` | Update member by MongoDB `_id` |
| `PUT` | `/members/memberid/:memberId` | Update member by custom ID |

#### Example — Create Member Request Body
```json
{
  "Name": "Arjun Sharma",
  "phone": "9876543210",
  "email": "arjun@example.com",
  "startDate": "2025-01-15",
  "Plan": "Monthly",
  "status": "Active"
}
```

#### Example — Filter Members
```
GET /members/filter?status=Active&Plan=Monthly
GET /members/filter?status=Overdue
GET /members/filter?startDateFrom=2025-01-01&startDateTo=2025-06-30
```

---

### Payments — `/payments`

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/payments` | Create a new payment |
| `GET` | `/payments` | Get all payments (with member populated) |
| `GET` | `/payments/member/id/:id` | Get payments by MongoDB member `_id` |
| `GET` | `/payments/member/memberid/:memberId` | Get payments by custom member ID |
| `GET` | `/payments/summary/monthly` | Monthly collection aggregation (all months) |
| `PUT` | `/payments/:id` | Update payment by MongoDB `_id` |
| `DELETE` | `/payments/id/:id` | Delete payment by MongoDB `_id` |

#### Example — Create Payment Request Body (Membership)
```json
{
  "member": "64abc123...",
  "memberId": "FT-001",
  "amount": 1200,
  "paymentDate": "2025-03-01",
  "PaymentMethod": "UPI",
  "Remark": "March fees",
  "paymentType": "Membership"
}
```

#### Example — Monthly Summary Response
```json
[
  {
    "_id": { "year": 2025, "month": 3 },
    "totalCollection": 45600,
    "count": 38
  },
  {
    "_id": { "year": 2025, "month": 2 },
    "totalCollection": 39000,
    "count": 33
  }
]
```

---

## 🖥 Frontend Pages

### `/` — Home / Dashboard
- Summary cards: Total Members, Active Members, This Month's Collection
- Search bar: search by Member ID / Name / Email
- Filter dropdowns: by status and plan
- Members table with ID, Name, Plan, Status badge, Next Due Date, and a **View** button

### `/members/create` — Add New Member
- Form with: Full Name, Phone, Email, Joining Date, Plan, Status
- Optional **"Add Payment Now"** toggle to record first payment immediately
- Amount auto-fills based on plan selection
- Phone validated (10 digits), Email validated on submit

### `/members/details` — Member Details
- Search by Member ID or navigated via query param `?memberId=FT-001`
- Displays: all member fields in info cards
- **Edit form** below to update Name, Phone, Email, Plan, Status, Next Due Date
- **Payment History** table showing all payments (date, amount, method, note)

### `/payments` — Payments
- **Monthly Collection Summary**: pick any month, see total collected + payment count
- **Add Payment form**:
  - Select type: `Membership` (updates due date) or `Advance / Extra` (no due date change)
  - For membership: select plan to auto-set amount
  - Fields: Member ID, Amount, Date, Method, Note
- **Payment History** table with all payments
- Filter payment history by Member ID
- Delete individual payment with confirmation modal

---

## 🚀 Getting Started

### Prerequisites

Make sure the following are installed on your machine:

- [Node.js](https://nodejs.org/) (v18 or above recommended)
- [npm](https://www.npmjs.com/)
- A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account **or** a locally running MongoDB instance

---

### Installation

**1. Clone the repository**
```bash
git clone https://github.com/your-username/fit-track-mern.git
cd fit-track-mern
```

**2. Install backend dependencies**
```bash
cd backend
npm install
```

**3. Install frontend dependencies**
```bash
cd ../frontend
npm install
```

---

### Environment Variables

Inside the `backend/` folder, create a `.env` file:

```env
PORT=3001
MONGO_URI=your_mongodb_connection_string_here
```

Replace `your_mongodb_connection_string_here` with your actual MongoDB URI.

> **Example Atlas URI format:**
> ```
> mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/fittrackmern_db?retryWrites=true&w=majority
> ```

> ⚠️ **Important:** Never commit your `.env` file to GitHub. Make sure `.env` is listed in your `.gitignore`.

---

### Running the App

**Start the Backend (Development)**
```bash
cd backend
npm run dev
```
Server runs at: `http://localhost:3001`

**Start the Frontend (Development)**
```bash
cd frontend
npm run dev
```
Frontend runs at: `http://localhost:5173`

> Make sure both backend and frontend are running at the same time during development.

---

### Build for Production

From the root directory:
```bash
npm run build
```
This installs all dependencies and builds the React frontend into `frontend/dist/`.

**Start the production server:**
```bash
npm run start
```
The backend serves the API at `http://localhost:3001`.

> For full production deployment, configure the backend to also serve the static frontend build, or deploy them separately (e.g., backend on Render, frontend on Vercel).

---

## 💰 Membership Plans & Pricing

| Plan | Duration | Amount |
|---|---|---|
| Monthly | 1 Month | ₹1,200 |
| Quarterly | 3 Months | ₹3,000 |
| Half-Yearly | 6 Months | ₹6,900 |
| Yearly | 12 Months | ₹10,500 |

These amounts are pre-configured in the frontend and used as defaults when adding payments. They can be manually overridden for extra/advance payments.

---

## 🔄 Auto Overdue Detection

Every time members are fetched (either all members or by ID), the backend runs an automatic overdue check:

```
If (today > nextDueDate) AND (status !== "Active") → set status = "Overdue"
```

This ensures that members who miss renewal are automatically flagged as `Overdue` without any manual intervention.

---

## 💳 Payment Logic

### Membership Payment
When `paymentType === "Membership"`:
1. A payment record is created
2. The member's `lastPaymentDate` is updated to the payment date
3. The member's `status` is set to `"Active"`
4. The `nextDueDate` is recalculated:
   - If payment date ≤ current due date → extend from **current due date** (no gap)
   - If payment date > current due date → extend from **payment date** (late payment)
5. Extension is based on plan: +1 month / +3 months / +6 months / +12 months

### Extra / Advance Payment
When `paymentType === "Extra"`:
1. A payment record is created with `[EXTRA]` prefix in the Remark
2. Member's due date and status are **not changed**
3. Useful for collecting advance fees or miscellaneous charges

---

## 📜 Scripts Reference

### Root
| Script | Command | Description |
|---|---|---|
| `build` | `npm run build` | Install all deps + build frontend |
| `start` | `npm run start` | Start backend (production) |

### Backend (`/backend`)
| Script | Command | Description |
|---|---|---|
| `dev` | `npm run dev` | Start with nodemon (auto-restart) |
| `start` | `npm run start` | Start with node (production) |

### Frontend (`/frontend`)
| Script | Command | Description |
|---|---|---|
| `dev` | `npm run dev` | Vite dev server |
| `build` | `npm run build` | Production build |
| `preview` | `npm run preview` | Preview production build |
| `lint` | `npm run lint` | ESLint check |

---

## 🔮 Future Improvements

- [ ] **Authentication** — Admin login with JWT to protect routes
- [ ] **Member Photo Upload** — Profile picture support
- [ ] **WhatsApp / SMS Reminders** — Notify members before due date
- [ ] **Attendance Tracking** — Daily check-in/check-out records
- [ ] **Revenue Charts** — Visual graphs for monthly/yearly revenue trends
- [ ] **Export to PDF/Excel** — Download member lists and payment reports
- [ ] **Multi-gym Support** — Manage multiple gym branches
- [ ] **Dark/Light Theme Toggle** — DaisyUI theme switcher in Navbar
- [ ] **Pagination** — For large member and payment lists

---

## 👨‍💻 Author

**Shakeeb Chougle**

Built using the MERN Stack.

Feel free to fork, contribute, or raise issues!

---

## 📄 License

This project is licensed under the **MIT License**.
