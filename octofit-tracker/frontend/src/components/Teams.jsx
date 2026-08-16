import { useEffect, useState } from 'react';

const getApiBaseUrl = () => {
  const codespaceName = import.meta.env.VITE_CODESPACE_NAME;
  if (codespaceName) {
    return `https://${codespaceName}-8000.app.github.dev`;
  }
  return 'http://localhost:8000';
};

export default function Teams() {
  const [teams, setTeams] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTeams = async () => {
      try {
        const response = await fetch(`${getApiBaseUrl()}/api/teams/`);
        if (!response.ok) {
          throw new Error('Unable to fetch teams');
        }
        const data = await response.json();
        const list = Array.isArray(data) ? data : data.results || data.teams || [];
        setTeams(list);
      } catch (err) {
        setError(err.message || 'Unable to load teams');
      }
    };

    fetchTeams();
  }, []);

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body">
        <h2 className="h4 mb-3">Teams</h2>
        {error ? (
          <div className="alert alert-warning mb-0">{error}</div>
        ) : (
          <div className="list-group list-group-flush">
            {teams.map((team) => (
              <div key={team._id || team.name} className="list-group-item d-flex justify-content-between align-items-center">
                <div>
                  <div className="fw-semibold">{team.name || 'Team Name'}</div>
                  <small className="text-muted">{team.description || 'No description provided'}</small>
                </div>
                <span className="badge bg-success rounded-pill">{team.members?.length || 0} members</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
