# Lab Batch Allocation & Attendance System (LBAS)

A full-stack web application for managing laboratory batch allocation and student attendance tracking.

## Tech Stack

- **Frontend**: React.js, React Router, Recharts, React Hot Toast
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (via MongoDB Compass or MongoDB Atlas)

---

## Prerequisites

Make sure you have installed:
- [Node.js](https://nodejs.org/) v16+
- [MongoDB Community Edition](https://www.mongodb.com/try/download/community) (or MongoDB Atlas)
- [MongoDB Compass](https://www.mongodb.com/try/download/compass) (optional GUI)

---

## Project Structure

```
lab-system/
├── backend/               # Express API server
│   ├── models/            # Mongoose schemas
│   ├── routes/            # API route handlers
│   ├── server.js          # Entry point
│   ├── .env               # Environment config
│   └── package.json
│
└── frontend/              # React application
    ├── public/
    ├── src/
    │   ├── pages/         # Dashboard, Students, Batches, Labs, Attendance, Allocations
    │   ├── utils/         # Axios API helpers
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    └── package.json
```

---

## Setup & Run

### 1. Start MongoDB

Make sure MongoDB is running locally:
```bash
# On Windows (if installed as a service, it may already be running)
# On Mac/Linux:
mongod
```
Or open **MongoDB Compass** and connect to `mongodb://localhost:27017`

---

### 2. Setup Backend

```bash
cd backend
npm install
```

Edit `.env` if needed (default is fine for local MongoDB):
```
MONGO_URI=mongodb://localhost:27017/lab_system
PORT=5000
```

Start the backend server:
```bash
npm start
# or for auto-reload during development:
npm run dev
```

The backend will run on **http://localhost:5000**

---

### 3. Setup Frontend

Open a new terminal:
```bash
cd frontend
npm install
npm start
```

The app will open at **http://localhost:3000**

---

## Features

### 🔬 Labs Management
- Add, edit, delete lab rooms
- Track capacity, type, building/floor, equipment

### ⊞ Batch Management
- Create batches linked to labs
- Schedule (day, start/end time)
- Set subject, instructor, department, semester

### ◈ Student Management
- Add/edit/delete students
- Filter by department
- View batch allocation status

### ⟳ Batch Allocations
- Bulk assign students to batches
- Visual capacity tracking
- One-click unassign

### ✓ Attendance
- Mark per-student: Present / Absent / Late
- One-click mark all
- Session history with percentage breakdown

### ⬡ Dashboard
- Live stats: total students, batches, labs, unallocated
- Batch fill progress bars
- Recent attendance sessions

---

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET/POST | /api/labs | List / Create labs |
| GET/PUT/DELETE | /api/labs/:id | Lab CRUD |
| GET/POST | /api/batches | List / Create batches |
| GET/PUT/DELETE | /api/batches/:id | Batch CRUD |
| GET/POST | /api/students | List / Create students |
| GET/PUT/DELETE | /api/students/:id | Student CRUD |
| POST | /api/allocations/assign | Assign student to batch |
| POST | /api/allocations/unassign | Remove from batch |
| POST | /api/allocations/bulk-assign | Bulk assign |
| GET/POST | /api/attendance | List / Mark attendance |
| GET | /api/attendance/batch/:id | Batch history |
| GET | /api/attendance/student/:id | Student summary |
| GET | /api/dashboard/stats | Dashboard statistics |

---

## MongoDB Compass

To view your data in Compass:
1. Open MongoDB Compass
2. Connect to: `mongodb://localhost:27017`
3. Navigate to database: `lab_system`
4. Collections: `students`, `batches`, `labs`, `attendances`

---

## Troubleshooting

- **Port conflict**: Change `PORT` in `.env` and update proxy in `frontend/package.json`
- **MongoDB not connecting**: Ensure `mongod` is running
- **CORS error**: Backend includes CORS middleware for all origins by default
