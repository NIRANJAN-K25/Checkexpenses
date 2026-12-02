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
      <div className="fbox">
        <label className="lbl" htmlFor="qd">Search description</label>
        <div className="sbox"><span className="sico"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg></span>
          <input id="qd" type="text" placeholder="Type a word" value={q} onChange={e => setQ(e.target.value)} /></div>
      </div>
      <div className="fbox">
        <label className="lbl" htmlFor="qday">Search by date</label>
        <div className="dayf">
          <div className="sbox">
            <input id="qday" type="date" min={minDay} max={today} value={day} onChange={e => pickDay(e.target.value)} /></div>
          <button className="link" onClick={() => setDay('')}>Clear date</button>
        </div>
      </div>
    </div>
    <HistoryList data={rows} title={`Expenses (${rows.length})`} onDelete={onDelete} />
  </>;
}