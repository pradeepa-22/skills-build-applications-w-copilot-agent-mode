import { useEffect, useState } from 'react';

const getApiBaseUrl = () => {
  const codespaceName = import.meta.env.VITE_CODESPACE_NAME;
  if (codespaceName) {
    return `https://${codespaceName}-8000.app.github.dev`;
  }
  return 'http://localhost:8000';
};

export default function Leaderboard() {
  const [entries, setEntries] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const response = await fetch(`${getApiBaseUrl()}/api/leaderboard/`);
        if (!response.ok) {
          throw new Error('Unable to fetch leaderboard');
        }
        const data = await response.json();
        const list = Array.isArray(data) ? data : data.results || data.leaderboard || [];
        setEntries(list);
      } catch (err) {
        setError(err.message || 'Unable to load leaderboard');
      }
    };

    fetchLeaderboard();
  }, []);

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body">
        <h2 className="h4 mb-3">Leaderboard</h2>
        {error ? (
          <div className="alert alert-warning mb-0">{error}</div>
        ) : (
          <div className="list-group list-group-flush">
            {entries.map((entry, index) => (
              <div key={entry._id || `${entry.name}-${index}`} className="list-group-item d-flex justify-content-between align-items-center">
                <div>
                  <div className="fw-semibold">#{index + 1} {entry.name || entry.user || 'Athlete'}</div>
                  <small className="text-muted">{entry.team || 'Team'} </small>
                </div>
                <span className="badge bg-primary rounded-pill">{entry.score ?? entry.points ?? 0}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
