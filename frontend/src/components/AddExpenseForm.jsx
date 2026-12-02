import { useState, useRef, useEffect } from 'react';
import expenseService from '../services/expenseService.js';
import { nowLocal, dkey } from '../utils/dates.js';

export default function AddExpenseForm({ onSaved }) {
  const yearAgo = () => { const d = new Date(); d.setFullYear(d.getFullYear() - 1); return dkey(d) + 'T00:00'; };
  const [amount, setAmount] = useState(''), [when, setWhen] = useState(nowLocal()), [desc, setDesc] = useState('');
  const [lang, setLang] = useState(() => localStorage.getItem('voiceLang') || 'en-IN'), [msg, setMsg] = useState(''), [listening, setListening] = useState(false);
  const rec = useRef(), base = useRef(''), edited = useRef(false);
  useEffect(() => { const t = setInterval(() => { if (!edited.current) setWhen(nowLocal()); }, 20000); return () => clearInterval(t); }, []);

  const save = async () => {
    setMsg('');
    if (amount === '' || +amount < 0) return setMsg('Enter an amount.');
    const w = edited.current ? when : nowLocal();
    if (new Date(w) > new Date()) return setMsg('Date cannot be in the future.');
    if (new Date(w) < new Date(yearAgo())) return setMsg('You can only add dates from the last 1 year.');
    try {
      await expenseService.create({ amount, date: new Date(w).toISOString(), description: desc.trim() });
      edited.current = false;
      setAmount(''); setDesc(''); setWhen(nowLocal()); setMsg('Saved.'); onSaved();
    } catch (e) { setMsg(e.message); }
  };
  const mic = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return setMsg('Voice input needs Chrome, Edge or Safari.');
    if (listening) return rec.current.stop();
    const r = rec.current = new SR(); r.lang = lang; r.interimResults = true; r.continuous = false;
    base.current = desc ? desc.trim() + ' ' : '';
    r.onresult = e => { let t = ''; for (let i = 0; i < e.results.length; i++) t += e.results[i][0].transcript; setDesc((base.current + t).trim()); };
    r.onend = () => setListening(false);
    r.onerror = e => setMsg('Voice error: ' + e.error);
    r.start(); setListening(true); setMsg('');
  };
  return <section className="card compose">
    <div>
      <label className="lbl" htmlFor="amount">Amount</label>
      <div className="amt-wrap"><span className="cur">₹</span>
        <input id="amount" className="amt" type="number" inputMode="decimal" enterKeyHint="done" onKeyDown={e => e.key === 'Enter' && e.target.blur()} min="0" step="0.01" placeholder="0" value={amount} onChange={e => setAmount(e.target.value)} /></div>
      <label className="lbl" htmlFor="when">Date and time</label>
      <input id="when" type="datetime-local" min={yearAgo()} max={nowLocal()} value={when} onChange={e => { edited.current = true; setWhen(e.target.value); }} />
      <button className="link" onClick={() => { edited.current = false; setWhen(nowLocal()); }}>Set to now</button>
    </div>
    <div>
      <label className="lbl" htmlFor="desc">Description</label>
      <textarea id="desc" rows="5" placeholder="What was it for?" value={desc} onChange={e => setDesc(e.target.value)} />
      <p className="hint">{listening ? 'Listening… speak now, then tap Stop.' : 'Type it, or tap the mic and speak. You can edit the text before saving.'}</p>
      <div className="row">
        <select aria-label="Voice language" value={lang} onChange={e => { setLang(e.target.value); localStorage.setItem('voiceLang', e.target.value); }}>
          <option value="en-IN">English</option><option value="ta-IN">Tamil</option><option value="hi-IN">Hindi</option>
          <option value="te-IN">Telugu</option><option value="ml-IN">Malayalam</option><option value="kn-IN">Kannada</option></select>
        <button className={'mic' + (listening ? ' rec' : '')} onClick={mic}>{listening ? '⏹ Stop' : '🎤 Speak'}</button>
        <button className="p" onClick={save}>Save expense</button>
      </div>
      <p id="msg" className={msg === 'Saved.' ? 'ok' : ''}>{msg}</p>
    </div>
  </section>;
}
