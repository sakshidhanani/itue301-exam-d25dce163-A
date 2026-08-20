// Hardcoded doctor roster used by the Task 3 in-memory API.
// The MongoDB/Mongoose implementation (Task 5) is a separate concern.
let doctors = [
  { id: 'doc-1', name: 'Dr. Nidhi Kapoor', email: 'nidhi.kapoor@medcareplus.in', specialisation: 'Cardiology', available: true },
  { id: 'doc-2', name: 'Dr. Rohan Iyer', email: 'rohan.iyer@medcareplus.in', specialisation: 'Orthopedics', available: true },
  { id: 'doc-3', name: 'Dr. Meera Pillai', email: 'meera.pillai@medcareplus.in', specialisation: 'Dermatology', available: false },
  { id: 'doc-4', name: 'Dr. Aditya Verma', email: 'aditya.verma@medcareplus.in', specialisation: 'Pediatrics', available: true },
  { id: 'doc-5', name: 'Dr. Sanya Joshi', email: 'sanya.joshi@medcareplus.in', specialisation: 'ENT', available: false },
];

module.exports = { doctors };
