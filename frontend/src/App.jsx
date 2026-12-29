import { Link, NavLink, Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './auth.jsx';
import AuthPage from './pages/AuthPage.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Rewards from './pages/Rewards.jsx';
import Leaderboard from './pages/Leaderboard.jsx';

function Navbar() {
  const { summary, logout } = useAuth();
  return (
    <header className="nav">
      <div className="nav-inner">
        <Link className="brand" to="/" aria-label="GreenCycle home"><span className="brand-mark" aria-hidden="true">↻</span>GreenCycle</Link>
        <nav>
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/rewards">Rewards</NavLink>
          <NavLink to="/leaderboard">Leaderboard</NavLink>
        </nav>
        <div className="nav-right">
          <span className="coin-pill" title="Your coin balance">
            <span className="coin">GC</span>
            {summary ? summary.coins : '…'}
          </span>
          <button className="btn ghost" onClick={logout}>Log out</button>
        </div>
      </div>
    </header>
  );
}

export default function App() {
  const { token } = useAuth();
  // Pehla page: login / register. Login ke baad hi baaki pages khulte hain.
  if (!token) return <AuthPage />;
  return (
    <>
      <Navbar />
      <main className="page">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/rewards" element={<Rewards />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}
