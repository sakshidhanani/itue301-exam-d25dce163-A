import { useEffect, useState } from 'react';
import axios from 'axios';
import './DoctorsPage.css';

// Task 4 — REST API consumption in React.
// Fetches GET /api/v1/doctors from the Express backend built in Task 3
// (in-memory data — MongoDB is not involved in this flow).
export default function DoctorsPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchDoctors() {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get('/api/v1/doctors');
        if (isMounted) {
          setData(response.data.data ?? response.data);
        }
      } catch (err) {
        if (isMounted) {
          setError('Could not load doctors right now. Is the backend running on port 5000?');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchDoctors();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="page doctors-page">
      <span className="eyebrow">Our specialists</span>
      <h1>Doctors on duty</h1>
      <p className="section-sub">
        Live data pulled from <code>GET /api/v1/doctors</code>, not hardcoded here.
      </p>

      {loading && (
        <div className="state-banner state-loading" role="status">
          <span className="spinner" aria-hidden="true" />
          Fetching the doctor roster…
        </div>
      )}

      {error && (
        <div className="state-banner state-error" role="alert">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="doctor-grid">
          {data.map((doc) => (
            <div className="doctor-card card" key={doc.id || doc._id}>
              <div className="doctor-avatar" aria-hidden="true">
                {doc.name?.charAt(0) ?? '?'}
              </div>
              <div>
                <h3>{doc.name}</h3>
                <p className="doctor-spec">{doc.specialisation}</p>
                <span
                  className={
                    'availability-pill ' + (doc.available ? 'is-available' : 'is-unavailable')
                  }
                >
                  <span className="pulse-dot" aria-hidden="true" />
                  {doc.available ? 'Available today' : 'Not available'}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
