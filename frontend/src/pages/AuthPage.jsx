import { useEffect, useState } from 'react';
import { api } from '../api';
import { useAuth } from '../auth.jsx';
import { WASTE_ICON } from '../constants';

export default function AuthPage() {
  const { login } = useAuth();
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [types, setTypes] = useState([]);

  useEffect(() => { api('/waste-types').then(setTypes).catch(() => {}); }, []);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setError('');
    if (mode === 'register' && form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setBusy(true);
    try {
      const body = mode === 'login'
        ? { email: form.email, password: form.password }
        : { name: form.name, email: form.email, password: form.password };
      login(await api(`/auth/${mode}`, { method: 'POST', body }));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth">
      <section className="auth-hero">
        <span className="auth-kicker">↻ &nbsp; A cleaner future starts here</span>
        <h1>Turn everyday recycling into real rewards.</h1>
        <p>Sort it, weigh it, deposit it. Every kilo turns into coins you can spend on shopping, food, travel and more.</p>
        <ul className="rates">
          {types.map((t) => (
            <li key={t.key}>
              <span>{WASTE_ICON[t.key]} {t.label}</span>
              <b>{t.coinsPerKg} coins / kg</b>
            </li>
          ))}
        </ul>
      </section>

      <section className="auth-card">
        <p className="eyebrow">Welcome to GreenCycle</p>
        <h2>{mode === 'login' ? 'Good to see you again' : 'Create your account'}</h2>
        <p className="auth-subtitle">{mode === 'login' ? 'Log in to check your impact and wallet.' : 'Start recycling and earn your first coins today.'}</p>
        <div className="tabs">
          <button className={mode === 'login' ? 'on' : ''} onClick={() => { setMode('login'); setError(''); }}>Log in</button>
          <button className={mode === 'register' ? 'on' : ''} onClick={() => { setMode('register'); setError(''); }}>Create account</button>
        </div>
        <form onSubmit={submit}>
          {mode === 'register' && (
            <label>Full name
              <input value={form.name} onChange={set('name')} required autoComplete="name" />
            </label>
          )}
          <label>Email
            <input type="email" value={form.email} onChange={set('email')} required autoComplete="email" />
          </label>
          <label>Password
            <input type="password" value={form.password} onChange={set('password')} required minLength={mode === 'register' ? 6 : undefined}
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />
          </label>
          {mode === 'register' && (
            <label>Confirm password
              <input type="password" value={form.confirmPassword} onChange={set('confirmPassword')} required minLength={6} autoComplete="new-password" />
            </label>
          )}
          {error && <p className="msg bad">{error}</p>}
          <button className="btn" disabled={busy}>
            {busy ? 'Please wait…' : mode === 'login' ? 'Log in' : 'Create account'}
          </button>
          {mode === 'register' && <p className="hint">New accounts start with 20 welcome coins.</p>}
        </form>
      </section>
    </div>
  );
}
