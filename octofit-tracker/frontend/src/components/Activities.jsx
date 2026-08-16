import { useEffect, useState } from 'react';

const getApiBaseUrl = () => {
  const codespaceName = import.meta.env.VITE_CODESPACE_NAME;
  if (codespaceName) {
    return `https://${codespaceName}-8000.app.github.dev`;
  }
  return 'http://localhost:8000';
};

export default function Activities() {
  const [activities, setActivities] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const response = await fetch(`${getApiBaseUrl()}/api/activities/`);
        if (!response.ok) {
          throw new Error('Unable to fetch activities');
        }
        const data = await response.json();
        const list = Array.isArray(data) ? data : data.results || data.activities || [];
        setActivities(list);
      } catch (err) {
        setError(err.message || 'Unable to load activities');
      }
    };

    fetchActivities();
  }, []);

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body">
        <h2 className="h4 mb-3">Recent Activities</h2>
        {error ? (
          <div className="alert alert-warning mb-0">{error}</div>
        ) : (
          <div className="list-group list-group-flush">
            {activities.map((activity) => (
              <div key={activity._id || `${activity.type}-${activity.date}`} className="list-group-item">
                <div className="fw-semibold">{activity.type || 'Workout'}</div>
                <small className="text-muted">{activity.user || 'Athlete'} • {activity.date || 'Today'}</small>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
