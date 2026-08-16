import { useEffect, useState } from 'react';

const getApiBaseUrl = () => {
  const codespaceName = import.meta.env.VITE_CODESPACE_NAME;
  if (codespaceName) {
    return `https://${codespaceName}-8000.app.github.dev`;
  }
  return 'http://localhost:8000';
};

export default function Users() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(`${getApiBaseUrl()}/api/users/`);
        if (!response.ok) {
          throw new Error('Unable to fetch users');
        }
        const data = await response.json();
        const list = Array.isArray(data) ? data : data.results || data.users || [];
        setUsers(list);
      } catch (err) {
        setError(err.message || 'Unable to load users');
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body">
        <h2 className="h4 mb-3">Users</h2>
        {error ? (
          <div className="alert alert-warning mb-0">{error}</div>
        ) : (
          <div className="row g-3">
            {users.map((user) => (
              <div key={user._id || user.email || user.name} className="col-md-6">
                <div className="border rounded p-3 h-100">
                  <div className="fw-semibold">{user.name || user.username || 'Student'}</div>
                  <div className="text-muted small">{user.email || user.role || 'Member'}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
