# Hospital Management System (MERN)

A hospital appointment system with **Patient** and **Doctor** logins.

- Patients can register, search/find doctors, book appointments, view their
  appointment history, and see prescriptions once a doctor adds them.
- Doctors can register (with specialization), view appointments booked with
  them, confirm/complete/cancel appointments, and add prescriptions.

## Tech stack
- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT auth, bcrypt password hashing
- **Frontend:** React (Vite), React Router, Axios, Bootstrap 5

## Project structure
```
hospital-mgmt/
├── backend/
│   ├── config/db.js          MongoDB connection
│   ├── models/                User, Doctor, Appointment schemas
│   ├── controllers/           Business logic
│   ├── routes/                API routes
│   ├── middleware/auth.js     JWT verification + role checks
│   └── server.js              Entry point
└── frontend/
    └── src/
        ├── api/axios.js       Axios instance w/ auth token
        ├── context/AuthContext.jsx
        ├── components/        Navbar, ProtectedRoute
        └── pages/
            ├── Home, Login, Register
            ├── patient/        FindDoctors, BookAppointment, MyAppointments
            └── doctor/         DoctorAppointments
```

## Setup

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env
```
Edit `.env`:
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/hospital_management
JWT_SECRET=replace_this_with_a_long_random_secret
JWT_EXPIRES_IN=7d
```
- No local MongoDB? Use a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster
  and paste its connection string in as `MONGO_URI` instead.

Run it:
```bash
npm run dev
```
Server starts on `http://localhost:5000`.

### 2. Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Opens on `http://localhost:5173`. `.env` should contain:
```
VITE_API_URL=http://localhost:5000/api
```

## How login works
There's **one register form** with a role toggle:
- Choose **Patient** → just fill name/email/password.
- Choose **Doctor** → also fill specialization, qualification, experience,
  and fee. This creates both a login (User) and a Doctor profile in one step.

There's no separate "admin" signup in the UI — this project is scoped to the
patient/doctor flow you asked for (find doctor → book appointment → doctor
manages appointments/prescriptions). The API does have admin-only routes for
creating/removing doctor accounts in bulk, if you want to extend it later.

## API Routes

| Method | Route | Access | Purpose |
|---|---|---|---|
| POST | /api/auth/register | Public | Register as patient or doctor |
| POST | /api/auth/login | Public | Login |
| GET  | /api/auth/me | Logged in | Get own profile |
| GET  | /api/doctors | Public | List/search doctors (`?name=`, `?specialization=`) |
| GET  | /api/doctors/:id | Public | Get one doctor's profile |
| PUT  | /api/doctors/me/profile | Doctor | Update own profile/availability |
| POST | /api/doctors | Admin | Create a doctor account |
| DELETE | /api/doctors/:id | Admin | Delete a doctor (cascades) |
| POST | /api/appointments | Patient | Book an appointment |
| GET  | /api/appointments/mine | Patient | View own appointments |
| PATCH | /api/appointments/:id/cancel | Patient | Cancel own appointment |
| GET  | /api/appointments/doctor | Doctor | View appointments booked with them |
| PATCH | /api/appointments/:id/status | Doctor | Confirm/complete/cancel |
| PATCH | /api/appointments/:id/prescription | Doctor | Add a prescription |
| GET  | /api/appointments | Admin | View all appointments |

## Notes on implementation
- **Double-booking prevention:** a compound unique index on
  `(doctor, date, timeSlot)` (for non-cancelled appointments) means the
  database itself rejects a second booking for the same doctor/date/time —
  the API returns a clear "slot already booked" message.
- **Passwords** are hashed with bcrypt before being saved; never stored in plain text.
- **JWT** is issued on login/register and sent as `Authorization: Bearer <token>`
  on every protected request; `frontend/src/api/axios.js` attaches it automatically.
- I could not run an actual MongoDB or `npm run build` in the sandbox that
  generated this project (no network/DB access there), so please do a quick
  smoke test — register a patient, register a doctor, book an appointment —
  once you have it running locally.

## Ideas if you want to extend this later
- Calendar-style slot picker instead of a raw time input
- Email/SMS reminders for upcoming appointments
- Doctor profile photos, patient medical history tab
- Admin dashboard UI (the backend routes already exist)
