import { useEffect, useState } from 'react';
import { api } from '../api';
import { useAuth } from '../auth.jsx';
import { CATEGORIES } from '../constants';

export default function Rewards() {
  const { summary, refresh } = useAuth();
  const [rewards, setRewards] = useState([]);
  const [mine, setMine] = useState([]);
  const [cat, setCat] = useState('ALL');
  const [msg, setMsg] = useState(null);

  const load = () => {
    api('/rewards').then(setRewards).catch(() => {});
    api('/redemptions').then(setMine).catch(() => {});
  };
  useEffect(load, []);

  async function redeem(r) {
    if (!window.confirm(`Redeem "${r.title}" for ${r.cost} coins?`)) return;
    try {
      const res = await api(`/rewards/${r.id}/redeem`, { method: 'POST' });
      setMsg({ ok: true, text: `Redeemed! Your code: ${res.code}` });
      await refresh();
      load();
    } catch (err) {
      setMsg({ ok: false, text: err.message });
    }
  }

  const coins = summary?.coins ?? 0;
  const shown = rewards.filter((r) => cat === 'ALL' || r.category === cat);

  return (
    <>
      <div className="page-heading"><p className="eyebrow">A little reward for doing good</p><h2>Spend your coins</h2></div>
      {msg && <p className={`msg ${msg.ok ? 'good' : 'bad'}`}>{msg.text}</p>}

      <div className="chips">
        {['ALL', ...Object.keys(CATEGORIES)].map((c) => (
          <button key={c} className={cat === c ? 'on' : ''} onClick={() => setCat(c)}>
            {c === 'ALL' ? 'All' : CATEGORIES[c]}
          </button>
        ))}
      </div>

      <div className="cards">
        {shown.map((r) => (
          <div className="card reward" key={r.id}>
            <small>{CATEGORIES[r.category]} · {r.partner}</small>
            <h3>{r.title}</h3>
            <p>{r.description}</p>
            <div className="reward-foot">
              <span className="coin-pill"><span className="coin">GC</span>{r.cost}</span>
              <button className="btn" disabled={coins < r.cost} onClick={() => redeem(r)}>
                {coins < r.cost ? `Need ${r.cost - coins} more` : 'Redeem'}
              </button>
            </div>
          </div>
        ))}
      </div>

      <h3 className="section">My coupons</h3>
      {mine.length === 0 ? (
        <p className="hint">Redeemed coupons and their codes will show up here.</p>
      ) : (
        <div className="card">
          <div className="table-wrap"><table>
            <thead><tr><th>Reward</th><th>Partner</th><th>Coins</th><th>Code</th></tr></thead>
            <tbody>
              {mine.map((m) => (
                <tr key={m.id}><td>{m.title}</td><td>{m.partner}</td><td>{m.coinsSpent}</td><td><code>{m.code}</code></td></tr>
              ))}
            </tbody>
          </table></div>
        </div>
      )}
    </>
  );
}
