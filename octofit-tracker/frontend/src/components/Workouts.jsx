import { useEffect, useState } from 'react';

const getApiBaseUrl = () => {
  const codespaceName = import.meta.env.VITE_CODESPACE_NAME;
  if (codespaceName) {
    return `https://${codespaceName}-8000.app.github.dev`;
  }
  return 'http://localhost:8000';
};

export default function Workouts() {
  const [workouts, setWorkouts] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchWorkouts = async () => {
      try {
        const response = await fetch(`${getApiBaseUrl()}/api/workouts/`);
        if (!response.ok) {
          throw new Error('Unable to fetch workouts');
        }
        const data = await response.json();
        const list = Array.isArray(data) ? data : data.results || data.workouts || [];
        setWorkouts(list);
      } catch (err) {
        setError(err.message || 'Unable to load workouts');
      }
    };

    fetchWorkouts();
  }, []);

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body">
        <h2 className="h4 mb-3">Workout Suggestions</h2>
        {error ? (
          <div className="alert alert-warning mb-0">{error}</div>
        ) : (
          <div className="row g-3">
            {workouts.map((workout) => (
              <div key={workout._id || workout.name} className="col-md-6">
                <div className="border rounded p-3 h-100">
                  <div className="fw-semibold">{workout.name || 'Workout'}</div>
                  <small className="text-muted d-block">{workout.duration || '30'} min</small>
                  <small className="text-muted">{workout.focus || 'Strength'} focus</small>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
