// Task 5 — demo script.
// Run with: npm run seed:mongo   (or: node mongoDemo.js)
//
// Demonstrates:
//  1. A working end-to-end flow: create a Patient, a Doctor, and an
//     Appointment that references both (Mongoose refs).
//  2. A validation failure: an invalid blood group is rejected by the
//     Patient schema's enum, and we turn the raw Mongoose error into a
//     short, meaningful message instead of exposing the error object.
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./db');
const Patient = require('./models/Patient');
const Doctor = require('./models/Doctor');
const Appointment = require('./models/Appointment');

// Turns a raw Mongoose validation error into a compact, readable summary.
function formatValidationError(err) {
  if (err.name !== 'ValidationError') {
    return { message: 'Unexpected error.', detail: err.message };
  }
  const fields = Object.values(err.errors).map((e) => e.message);
  return { message: 'Validation failed.', fields };
}

async function run() {
  await connectDB();

  console.log('\n--- 1) Successful operation ---');
  const doctor = await Doctor.create({
    name: 'Dr. Nidhi Kapoor',
    email: 'nidhi.kapoor@medcareplus.in',
    specialisation: 'Cardiology',
  });

  const patient = await Patient.create({
    name: 'Aarav Mehta',
    email: `aarav.${Date.now()}@example.com`,
    phone: '9876543210',
    bloodGroup: 'B+',
    age: 34,
  });

  const appointment = await Appointment.create({
    patientId: patient._id,
    doctorId: doctor._id,
    date: '2026-08-22',
    timeSlot: '10:30 AM',
    reason: 'Routine cardiac check-up',
  });

  console.log('Created appointment:', {
    id: appointment._id.toString(),
    patient: patient.name,
    doctor: doctor.name,
    status: appointment.status, // defaults to "pending"
  });

  console.log('\n--- 2) Validation failure (invalid blood group) ---');
  try {
    await Patient.create({
      name: 'Invalid Blood Group Test',
      email: `invalid.${Date.now()}@example.com`,
      bloodGroup: 'Z+', // not in the allowed enum
      age: 40,
    });
  } catch (err) {
    console.log('Rejected as expected:', formatValidationError(err));
  }

  await mongoose.connection.close();
  console.log('\nDone. Connection closed.');
}

run().catch(async (err) => {
  console.error('Demo script failed:', err.message);
  await mongoose.connection.close();
  process.exit(1);
});
