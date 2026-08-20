# Sanjeevani — Hospital Appointment System

**ITUE301 · Set A · Roll No: d25dce163 · Batch C**

Sanjeevani (सञ्जीवनी — the life-restoring herb of legend) is the appointment
portal built for MedCare Plus, a private hospital. It lets patients browse
doctors and book visits, and gives the front desk a simple API to manage
appointment data.

## 1. Project structure

```
itue301-exam-d25dce163-A/
├── frontend/     React app (Vite) — Tasks 1, 2 and 4
├── backend/      Express API (in-memory, Task 3) + Mongoose models (Task 5)
├── .env.example
├── .gitignore
└── README.md
```

## 2. Frontend setup and run

```bash
cd frontend
npm install
npm run dev
```

Runs on **http://localhost:5173**. The dev server proxies any request to
`/api/*` through to the Express backend on port 5000 (see
`frontend/vite.config.js`), so make sure the backend is running too.

Pages:
- `/` — Home
- `/doctors` — Doctors (fetches `GET /api/v1/doctors`)
- `/booking` — Booking form (posts to `POST /api/v1/appointments`)

## 3. Backend setup and run

This repo has two backend pieces that map to two different tasks:

**Task 3 — in-memory REST API** (this is what the frontend talks to):

```bash
cd backend
npm install
npm start          # or: node server.js
```

Runs on **http://localhost:5000**. Endpoints:
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/v1/appointments` | Return all appointments |
| POST | `/api/v1/appointments` | Create a new appointment |
| GET | `/api/v1/doctors` | Return all doctors |

A custom `requestLogger` middleware (`backend/middleware/requestLogger.js`)
logs every request as `[METHOD] [PATH] [TIMESTAMP]`, and a global
`errorHandler` (`backend/middleware/errorHandler.js`) is registered last and
returns structured JSON instead of a raw error stack. Try
`GET /api/v1/_debug/crash` to see the 500 path in action.

**Task 5 — Mongoose schemas + demo script** (separate from the API above):

```bash
cd backend
npm run seed:mongo   # or: node mongoDemo.js
```

This connects to MongoDB using `MONGO_URI` from `.env`, creates a Patient,
a Doctor and an Appointment that references both, then deliberately tries
to create a Patient with an invalid blood group to show schema validation
rejecting bad data with a clean error message instead of a raw Mongoose
error object.

Schemas live in `backend/models/Patient.js`, `Doctor.js`, `Appointment.js`.

## 4. MongoDB setup

1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/atlas) (or use a local `mongod`).
2. Copy the connection string.
3. Copy `.env.example` to `.env` in the repo root (or inside `backend/`,
   whichever you point `dotenv` at) and paste it in:
   ```
   MONGO_URI=mongodb+srv://<user>:<password>@<cluster>/sanjeevani
   ```
4. Run `npm run seed:mongo` from `backend/` to verify the connection and
   see the validation demo.

## 5. Required environment variables

| Variable | Used by | Description |
|---|---|---|
| `MONGO_URI` | `backend/db.js`, `mongoDemo.js` | MongoDB Atlas/local connection string (Task 5) |
| `PORT` | `backend/server.js` | Port for the Express API (defaults to 5000) |

`.env` is git-ignored — only `.env.example` is committed.

## 6. Notes for the report / evidence

The three required screenshots (React app running, a successful Postman
request, and MongoDB Compass/Atlas showing the seeded document) should be
captured locally after running the steps above with your own MongoDB
connection string, then saved as `d25dce163_SetA_Report.pdf`.
