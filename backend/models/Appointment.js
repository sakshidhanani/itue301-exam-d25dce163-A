const mongoose = require('mongoose');

const APPOINTMENT_STATUSES = ['pending', 'confirmed', 'cancelled'];

const appointmentSchema = new mongoose.Schema(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Patient',
      required: [true, 'patientId is required.'],
    },
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Doctor',
      required: [true, 'doctorId is required.'],
    },
    date: { type: String, required: [true, 'date is required.'] },
    timeSlot: { type: String, required: [true, 'timeSlot is required.'] },
    status: {
      type: String,
      enum: {
        values: APPOINTMENT_STATUSES,
        message: '{VALUE} is not a valid appointment status.',
      },
      default: 'pending',
    },
    reason: {
      type: String,
      maxlength: [300, 'Reason cannot exceed 300 characters.'],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Appointment', appointmentSchema);
module.exports.APPOINTMENT_STATUSES = APPOINTMENT_STATUSES;
