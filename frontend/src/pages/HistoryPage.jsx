import { useState, useRef } from 'react';
import HistoryList from '../components/HistoryList.jsx';
import { dkey } from '../utils/dates.js';

export default function HistoryPage({ data, onDelete, onAdd }) {
  const [q, setQ] = useState(''), [day, setDay] = useState('');
  const [listening, setListening] = useState(false), rec = useRef();
  const mic = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return alert('Voice search needs Chrome, Edge or Safari.');
    if (listening) return rec.current.stop();
    const r = rec.current = new SR();
    r.lang = localStorage.getItem('voiceLang') || 'en-IN'; r.interimResults = true; r.continuous = false;
    r.onresult = e => { let t = ''; for (let i = 0; i < e.results.length; i++) t += e.results[i][0].transcript; setQ(t.replace(/[.,!?।\s]+$/, '')); };
    r.onend = () => setListening(false);
    r.onerror = () => setListening(false);
    r.start(); setListening(true);
  };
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
      <button className="p plus" onClick={onAdd}>+ Expense</button>
    </div>
    <div className="filters">
      <div className="fbox">
        <label className="lbl" htmlFor="qd">Search description</label>
        <div className="sbox"><span className="sico"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg></span>
          <input id="qd" type="text" placeholder="     Type or speak a word" value={q} onChange={e => setQ(e.target.value)} />
          <button type="button" className={'smic' + (listening ? ' rec' : '')} onClick={mic} aria-label="Search by voice">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg></button></div>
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
    <HistoryList data={rows} title={`Expenses (${rows.length})`} onDelete={onDelete} highlight={q.trim()} />
  </>;
}