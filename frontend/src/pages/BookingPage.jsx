import { useState } from 'react';
import axios from 'axios';
import './BookingPage.css';

const TIME_SLOTS = ['09:00 AM', '10:30 AM', '12:00 PM', '02:00 PM', '04:00 PM'];

// Task 2 — form state managed with useState.
// Two state values are used meaningfully:
//   1. formData      — the full form (patient name, doctor, date, time slot, reason)
//   2. selectedDoctor — mirrors the chosen doctor so the confirmation
//                       strip below can react to it independently
export default function BookingPage() {
  const [formData, setFormData] = useState({
    patientName: '',
    doctorName: '',
    date: '',
    timeSlot: '',
    reason: '',
  });
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [submitStatus, setSubmitStatus] = useState(null); // null | 'saving' | 'success' | 'error'

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === 'doctorName') {
      setSelectedDoctor(value);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitStatus('saving');
    try {
      await axios.post('/api/v1/appointments', {
        patientId: formData.patientName,
        doctorId: formData.doctorName,
        date: formData.date,
        timeSlot: formData.timeSlot,
        reason: formData.reason,
        status: 'pending',
      });
      setSubmitStatus('success');
    } catch (err) {
      setSubmitStatus('error');
    }
  }

  return (
    <div className="page booking-page">
      <span className="eyebrow">Reserve a slot</span>
      <h1>Book a visit</h1>
      <p className="section-sub">
        Fill in the details below. Everything you type is reflected live in the
        confirmation strip on the right.
      </p>

      <div className="booking-layout">
        <form className="booking-form card" onSubmit={handleSubmit}>
          <label>
            Patient name
            <input
              type="text"
              name="patientName"
              value={formData.patientName}
              onChange={handleChange}
              placeholder="e.g. Ananya Rao"
              required
            />
          </label>

          <label>
            Doctor name
            <input
              type="text"
              name="doctorName"
              value={formData.doctorName}
              onChange={handleChange}
              placeholder="e.g. Dr. Nidhi Kapoor"
              required
            />
          </label>

          <div className="form-row">
            <label>
              Date
              <input type="date" name="date" value={formData.date} onChange={handleChange} required />
            </label>

            <label>
              Time slot
              <select name="timeSlot" value={formData.timeSlot} onChange={handleChange} required>
                <option value="" disabled>
                  Select a slot
                </option>
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label>
            Reason for visit
            <textarea
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              rows={3}
              maxLength={300}
              placeholder="Brief description (max 300 characters)"
            />
          </label>

          <button type="submit" className="btn btn-primary" disabled={submitStatus === 'saving'}>
            {submitStatus === 'saving' ? 'Booking…' : 'Confirm booking'}
          </button>

          {submitStatus === 'success' && (
            <p className="form-feedback form-feedback-ok">Appointment request sent.</p>
          )}
          {submitStatus === 'error' && (
            <p className="form-feedback form-feedback-bad">
              Could not reach the backend. Make sure the Express server is running.
            </p>
          )}
        </form>

        <aside className="confirmation-strip card">
          <h2>Live preview</h2>
          <p className="section-sub">Updates as the two state values change.</p>
          <dl>
            <div>
              <dt>Patient</dt>
              <dd>{formData.patientName || '—'}</dd>
            </div>
            <div>
              <dt>Doctor</dt>
              <dd>{selectedDoctor || '—'}</dd>
            </div>
            <div>
              <dt>Date</dt>
              <dd>{formData.date || '—'}</dd>
            </div>
            <div>
              <dt>Time slot</dt>
              <dd>{formData.timeSlot || '—'}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}
