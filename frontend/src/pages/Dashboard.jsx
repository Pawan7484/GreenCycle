import { useEffect, useState } from 'react';
import { api } from '../api';
import { useAuth } from '../auth.jsx';
import { WASTE_ICON } from '../constants';

export default function Dashboard() {
  const { summary, refresh } = useAuth();
  const [types, setTypes] = useState([]);
  const [type, setType] = useState('PLASTIC');
  const [kg, setKg] = useState('');
  const [history, setHistory] = useState([]);
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  const loadHistory = () => api('/waste').then(setHistory).catch(() => {});
  useEffect(() => { api('/waste-types').then(setTypes); loadHistory(); }, []);

  const rate = types.find((t) => t.key === type)?.coinsPerKg ?? 0;
  const preview = Number(kg) > 0 ? Math.max(1, Math.round(Number(kg) * rate)) : 0;

  async function submit(e) {
    e.preventDefault();
    setBusy(true); setMsg(null);
    try {
      const r = await api('/waste', { method: 'POST', body: { type, weightKg: Number(kg) } });
      setMsg({ ok: true, text: `+${r.coinsEarned} coins added to your wallet` });
      setKg('');
      await Promise.all([refresh(), loadHistory()]);
    } catch (err) {
      setMsg({ ok: false, text: err.message });
    } finally {
      setBusy(false);
    }
  }

  const stats = summary && [
    ['Wallet balance', `${summary.coins} coins`],
    ['Total earned', `${summary.lifetimeCoins} coins`],
    ['Waste recycled', `${summary.totalKg} kg`],
    ['CO₂ saved', `${summary.co2SavedKg} kg`],
  ];

  return (
    <>
      <div className="page-heading"><p className="eyebrow">Your impact at a glance</p><h2>Hi {summary?.name?.split(' ')[0] ?? ''}, ready to recycle?</h2></div>

      <div className="stats">
        {stats?.map(([label, value]) => (
          <div className="stat" key={label}><small>{label}</small><b>{value}</b></div>
        ))}
      </div>

      <div className="grid-2">
        <form className="card" onSubmit={submit}>
          <h3>Deposit waste</h3>
          <label>Waste type
            <select value={type} onChange={(e) => setType(e.target.value)}>
              {types.map((t) => (
                <option key={t.key} value={t.key}>{WASTE_ICON[t.key]} {t.label} — {t.coinsPerKg} coins/kg</option>
              ))}
            </select>
          </label>
          <label>Weight (kg)
            <input type="number" step="0.1" min="0.1" max="100" value={kg} onChange={(e) => setKg(e.target.value)} required />
          </label>
          <p className="preview">You will earn <b>{preview}</b> coins</p>
          {msg && <p className={`msg ${msg.ok ? 'good' : 'bad'}`}>{msg.text}</p>}
          <button className="btn" disabled={busy}>{busy ? 'Saving…' : 'Deposit & earn coins'}</button>
        </form>

        <div className="card">
          <h3>Recent deposits</h3>
          {history.length === 0 ? (
            <p className="hint">No deposits yet. Your first one goes here.</p>
          ) : (
            <div className="table-wrap"><table>
              <thead><tr><th>Waste</th><th>Weight</th><th>Coins</th><th>When</th></tr></thead>
              <tbody>
                {history.slice(0, 8).map((h) => (
                  <tr key={h.id}>
                    <td>{WASTE_ICON[h.type]} {h.label}</td>
                    <td>{h.weightKg} kg</td>
                    <td className="plus">+{h.coins}</td>
                    <td>{new Date(h.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table></div>
          )}
        </div>
      </div>
    </>
  );
}
