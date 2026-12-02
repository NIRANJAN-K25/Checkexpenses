import { useState } from 'react';
import HistoryList from '../components/HistoryList.jsx';
import { dkey } from '../utils/dates.js';

export default function HistoryPage({ data, onDelete, onAdd }) {
  const [q, setQ] = useState(''), [day, setDay] = useState('');
  const today = dkey(new Date());
  const y = new Date(); y.setFullYear(y.getFullYear() - 1);
  const minDay = dkey(y);

  const pickDay = v => setDay(v && (v < minDay || v > today) ? '' : v);

  const rows = data.filter(e =>
    (e.description || '').toLowerCase().includes(q.trim().toLowerCase()) &&
    (!day || dkey(new Date(e.date)) === day));

  return <>
    <div className="hhead">
      <h1 className="title">History</h1>
      <button className="p plus" onClick={onAdd} aria-label="Add expense">+</button>
    </div>
    <div className="filters">
      <input type="search" placeholder="Search description" aria-label="Search description" value={q} onChange={e => setQ(e.target.value)} />
      <div className="dayf">
        <input type="date" aria-label="Pick a date" min={minDay} max={today} value={day} onChange={e => pickDay(e.target.value)} />
        <button className="link" onClick={() => setDay('')}>Clear date</button>
      </div>
    </div>
    <HistoryList data={rows} title={`Expenses (${rows.length})`} onDelete={onDelete} />
  </>;
}