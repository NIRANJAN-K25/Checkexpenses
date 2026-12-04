import { money } from '../utils/format.js';

function Marked({ text, term }) {
  if (!term) return text;
  const esc = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return text.split(new RegExp('(' + esc + ')', 'gi')).map((p, i) =>
    p.toLowerCase() === term.toLowerCase() ? <mark key={i}>{p}</mark> : p);
}

function Item({ e, onDelete, highlight }) {
  return <div className="item"><div><b>{e.description ? <Marked text={e.description} term={highlight} /> : '(no description)'}</b>
    <small>{new Date(e.date).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</small></div>
    <div><b>{money(e.amount)}</b> <button className="link" aria-label="Delete" onClick={() => onDelete(e._id)}>✕</button></div></div>;
}

export default Item;
