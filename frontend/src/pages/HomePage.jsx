import { Link } from 'react-router-dom';
import AppointmentCard from '../components/AppointmentCard.jsx';
import './HomePage.css';

// Sample data passed down as props to demonstrate the parent -> child
// prop flow required for AppointmentCard in Task 1.
const sampleAppointments = [
  {
    id: 1,
    patientName: 'Aarav Mehta',
    doctorName: 'Dr. Nidhi Kapoor',
    date: '2026-08-22',
    timeSlot: '10:30 AM',
    status: 'confirmed',
  },
  {
    id: 2,
    patientName: 'Priya Sharma',
    doctorName: 'Dr. Rohan Iyer',
    date: '2026-08-23',
    timeSlot: '02:00 PM',
    status: 'pending',
  },
  {
    id: 3,
    patientName: 'Kabir Shah',
    doctorName: 'Dr. Nidhi Kapoor',
    date: '2026-08-19',
    timeSlot: '09:00 AM',
    status: 'cancelled',
  },
];

export default function HomePage() {
  return (
    <div className="page home-page">
      <section className="hero">
        <span className="eyebrow">MedCare Plus · Appointment Portal</span>
        <h1 className="hero-title">
          Sanjeevani — the herb of<br />renewal, now a waiting room.
        </h1>
        <p className="hero-sub">
          Named after the life-restoring herb of legend, Sanjeevani is the booking
          desk for MedCare Plus: find a doctor, hold a slot, and skip the queue.
        </p>
        <div className="hero-actions">
          <Link to="/booking" className="btn btn-primary">
            Book an appointment
          </Link>
          <Link to="/doctors" className="btn btn-outline">
            Browse doctors
          </Link>
        </div>
      </section>

      <section className="upcoming">
        <h2>Recent activity at the desk</h2>
        <p className="section-sub">
          A live look at how appointment status changes render on the{' '}
          <code>AppointmentCard</code> component.
        </p>
        <div className="appointment-grid">
          {sampleAppointments.map((appt) => (
            <AppointmentCard
              key={appt.id}
              patientName={appt.patientName}
              doctorName={appt.doctorName}
              date={appt.date}
              timeSlot={appt.timeSlot}
              status={appt.status}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
