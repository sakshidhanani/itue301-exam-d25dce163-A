import './AppointmentCard.css';

// Reusable presentational component (Task 1).
// Receives appointment data purely via props from its parent —
// it holds no state of its own.
//
// Props:
//   patientName (string)
//   doctorName  (string)
//   date        (string)
//   timeSlot    (string)
//   status      ("pending" | "confirmed" | "cancelled")
export default function AppointmentCard({ patientName, doctorName, date, timeSlot, status }) {
  const statusClass = `status-badge status-${status}`;

  return (
    <article className="appointment-card card">
      <div className="appointment-card-header">
        <h3>{patientName}</h3>
        <span className={statusClass}>{status}</span>
      </div>
      <dl className="appointment-details">
        <div>
          <dt>Doctor</dt>
          <dd>{doctorName}</dd>
        </div>
        <div>
          <dt>Date</dt>
          <dd>{date}</dd>
        </div>
        <div>
          <dt>Time slot</dt>
          <dd>{timeSlot}</dd>
        </div>
      </dl>
    </article>
  );
}
