import { BrowserRouter as Router, NavLink, Route, Routes } from 'react-router-dom';
import Activities from './components/Activities.jsx';
import Leaderboard from './components/Leaderboard.jsx';
import Teams from './components/Teams.jsx';
import Users from './components/Users.jsx';
import Workouts from './components/Workouts.jsx';

const navItems = [
  { to: '/', label: 'Dashboard' },
  { to: '/activities', label: 'Activities' },
  { to: '/leaderboard', label: 'Leaderboard' },
  { to: '/teams', label: 'Teams' },
  { to: '/users', label: 'Users' },
  { to: '/workouts', label: 'Workouts' },
];

function Dashboard() {
  return (
    <div className="row g-4">
      <div className="col-lg-6">
        <Leaderboard />
      </div>
      <div className="col-lg-6">
        <Workouts />
      </div>
      <div className="col-lg-6">
        <Teams />
      </div>
      <div className="col-lg-6">
        <Activities />
      </div>
      <div className="col-12">
        <Users />
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="container py-4">
        <header className="mb-4">
          <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
            <div>
              <p className="text-uppercase text-primary fw-semibold mb-1">OctoFit Tracker</p>
              <h1 className="h2 mb-0">Student fitness dashboard</h1>
            </div>
            <div className="btn-group flex-wrap" role="navigation" aria-label="Main navigation">
              {navItems.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    `btn ${isActive ? 'btn-primary' : 'btn-outline-primary'}`
                  }
                  end={to === '/'}
                >
                  {label}
                </NavLink>
              ))}
            </div>
          </div>
        </header>

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/users" element={<Users />} />
          <Route path="/workouts" element={<Workouts />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
