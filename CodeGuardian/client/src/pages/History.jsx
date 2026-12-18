import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Clock3, FileCode2, Search, Trash2 } from "lucide-react";
import api from "../api";

export default function History() {
  const [reviews, setReviews] = useState([]);
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  async function load() {
    try { const { data } = await api.get("/reviews"); setReviews(data.reviews); }
    catch (err) { setError(err.response?.data?.message || "Could not load history."); }
  }
  useEffect(() => { load(); }, []);
  async function remove(id) {
    if (!window.confirm("Delete this review permanently?")) return;
    try { await api.delete(`/reviews/${id}`); setReviews((items) => items.filter((item) => item._id !== id)); }
    catch (err) { setError(err.response?.data?.message || "Could not delete review."); }
  }
  const filtered = reviews.filter((item) => item.title.toLowerCase().includes(query.toLowerCase()));
  return <div><div className="eyebrow">YOUR WORKSPACE</div><div className="history-heading"><div><h1>Review history</h1><p className="muted">Revisit previous analysis reports.</p></div><div className="search-box"><Search size={16}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search reviews"/></div></div>
    {error && <div className="alert error">{error}</div>}
    {filtered.length === 0 ? <div className="empty-state"><FileCode2 size={32}/><h2>{reviews.length ? "No matching reviews" : "No reviews yet"}</h2><p className="muted">{reviews.length ? "Try another search." : "Submit your first JavaScript snippet to see it here."}</p><Link className="primary-btn inline-btn" to="/">Start a review</Link></div> :
      <div className="history-list">{filtered.map((item) => <div className="history-item" key={item._id}><div className="file-icon"><FileCode2 size={20}/></div><div className="history-main"><b>{item.title}</b><small><Clock3 size={13}/> {new Date(item.createdAt).toLocaleString()} <span>·</span> {item.metrics.lines} lines</small></div><div className="history-score"><strong>{item.score}</strong><small>score</small></div><div className="history-counts"><span className="red-text">{item.summary.errors} errors</span><span className="amber-text">{item.summary.warnings} warnings</span></div><Link className="icon-button" title="Open report" to={`/reviews/${item._id}`}><ArrowUpRight size={18}/></Link><button className="icon-button danger-hover" title="Delete review" onClick={() => remove(item._id)}><Trash2 size={17}/></button></div>)}</div>}
  </div>;
}
