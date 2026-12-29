import { useEffect, useState } from 'react';
import { api } from '../api';

export default function Leaderboard() {
  const [rows, setRows] = useState([]);
  useEffect(() => { api('/leaderboard').then(setRows).catch(() => {}); }, []);

  return (
    <>
      <div className="page-heading"><p className="eyebrow">Small actions, big impact</p><h2>Top recyclers</h2></div>
      <p className="hint">Ranked by total coins earned.</p>
      <div className="card">
        {rows.length === 0 ? <p className="hint">No recycling activity yet. Be the first to make the leaderboard!</p> : <div className="table-wrap"><table>
          <thead><tr><th>#</th><th>Name</th><th>Coins earned</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.rank}><td>{r.rank}</td><td>{r.name}</td><td className="plus">{r.lifetimeCoins}</td></tr>
            ))}
          </tbody>
        </table></div>}
      </div>
    </>
  );
}
