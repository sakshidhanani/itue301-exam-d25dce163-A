// Sanjeevani — Task 3: Express REST API + Middleware
// Appointments and doctors are held in memory here on purpose.
// The MongoDB/Mongoose version lives separately in models/ + mongoDemo.js (Task 5).
require('dotenv').config();
const express = require('express');
const cors = require('cors');

const requestLogger = require('./middleware/requestLogger');
const errorHandler = require('./middleware/errorHandler');
const { doctors } = require('./data/doctors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(requestLogger); // applied globally, runs on every request

// In-memory appointment store, seeded with one example row.
let appointments = [
  {
    id: 'appt-1',
    patientId: 'Aarav Mehta',
    doctorId: 'Dr. Nidhi Kapoor',
    date: '2026-08-22',
    timeSlot: '10:30 AM',
    status: 'confirmed',
    reason: 'Routine check-up',
  },
];
let nextApptId = 2;

// GET /api/v1/appointments — return all appointments
app.get('/api/v1/appointments', (req, res) => {
  res.status(200).json({ success: true, count: appointments.length, data: appointments });
});

// POST /api/v1/appointments — create a new appointment
app.post('/api/v1/appointments', (req, res, next) => {
  try {
    const { patientId, doctorId, date, timeSlot, status, reason } = req.body;

    if (!patientId || !doctorId || !date || !timeSlot) {
      const err = new Error('patientId, doctorId, date and timeSlot are required.');
      err.statusCode = 400;
      throw err;
    }

    const newAppointment = {
      id: `appt-${nextApptId++}`,
      patientId,
      doctorId,
      date,
      timeSlot,
      status: ['pending', 'confirmed', 'cancelled'].includes(status) ? status : 'pending',
      reason: reason || '',
    };

    appointments.push(newAppointment);
    res.status(201).json({ success: true, data: newAppointment });
  } catch (err) {
    next(err);
  }
});

// GET /api/v1/doctors — return all doctors
app.get('/api/v1/doctors', (req, res) => {
  res.status(200).json({ success: true, count: doctors.length, data: doctors });
});

// Route used only to demonstrate the global error handler returning a
// structured JSON response with a 500 status instead of a raw stack trace.
app.get('/api/v1/_debug/crash', (req, res, next) => {
  try {
    throw new Error('Simulated unhandled server error.');
  } catch (err) {
    next(err);
  }
});

// Fallback for unknown routes
app.use((req, res) => {
  res.status(404).json({ success: false, error: { message: 'Route not found.', status: 404 } });
});

// Global error-handling middleware — must stay last
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Sanjeevani backend (Task 3, in-memory) listening on http://localhost:${PORT}`);
});
