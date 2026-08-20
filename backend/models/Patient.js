const mongoose = require('mongoose');

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const patientSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Name is required.'] },
    email: {
      type: String,
      required: [true, 'Email is required.'],
      unique: true,
    },
    phone: { type: String },
    bloodGroup: {
      type: String,
      enum: {
        values: BLOOD_GROUPS,
        message: '{VALUE} is not a valid blood group.',
      },
    },
    age: { type: Number },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Patient', patientSchema);
module.exports.BLOOD_GROUPS = BLOOD_GROUPS;
