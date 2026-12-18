import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, AlertCircle, AlertTriangle, CheckCircle2, Clock3, Code2, FileCode2, Info, ShieldCheck, Trash2 } from "lucide-react";
import api from "../api";

export default function Review() {
  const { id } = useParams();
  const [review, setReview] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => { api.get(`/reviews/${id}`).then(({data}) => setReview(data.review)).catch((err) => setError(err.response?.data?.message || "Could not load review.")); }, [id]);

  if (error) return <div className="empty-state"><AlertCircle size={30}/><h2>{error}</h2><Link to="/" className="text-link">Back to dashboard</Link></div>;
  if (!review) return <div className="loading">Loading review...</div>;

  const { summary, metrics, issues } = review;
  const groups = [
    { label: "Errors", count: summary.errors, icon: AlertCircle, cls: "red" },
    { label: "Warnings", count: summary.warnings, icon: AlertTriangle, cls: "amber" },
    { label: "Info", count: summary.info, icon: Info, cls: "blue" }
  ];
  return <div>
    <Link to="/" className="back-link"><ArrowLeft size={16}/> Back to workspace</Link>
    <div className="result-heading"><div><div className="eyebrow">ANALYSIS REPORT</div><h1>{review.title}</h1><p className="muted"><Clock3 size={14}/> {new Date(review.createdAt).toLocaleString()} <span>·</span> JavaScript</p></div><div className="score-ring" style={{"--score": `${review.score}%`}}><div><strong>{review.score}</strong><small>QUALITY SCORE</small></div></div></div>
    <div className="stat-grid">
      <div className="stat-card"><span className="stat-icon red"><AlertCircle size={18}/></span><strong>{summary.errors}</strong><small>Errors</small></div>
      <div className="stat-card"><span className="stat-icon amber"><AlertTriangle size={18}/></span><strong>{summary.warnings}</strong><small>Warnings</small></div>
      <div className="stat-card"><span className="stat-icon blue"><Info size={18}/></span><strong>{summary.info}</strong><small>Info</small></div>
      <div className="stat-card"><span className="stat-icon green"><Code2 size={18}/></span><strong>{metrics.lines}</strong><small>Lines of code</small></div>
    </div>
    <div className="report-grid">
      <section className="panel issues-panel"><div className="panel-title"><div><h2>Findings</h2><p className="muted">Issues detected during static analysis</p></div><span className="count-pill">{issues.length} total</span></div>
        {issues.length === 0 ? <div className="success-empty"><CheckCircle2 size={26}/><b>No issues detected</b><span>Great work. No configured checks reported a finding.</span></div> :
          <div className="issue-list">{issues.map((issue, i) => <article className="issue" key={`${issue.ruleId}-${i}`}><div className={`issue-symbol ${issue.severity}`}>{issue.severity === "error" ? <AlertCircle size={17}/> : issue.severity === "warning" ? <AlertTriangle size={17}/> : <Info size={17}/>}</div><div className="issue-content"><div className="issue-top"><b>{issue.ruleId}</b><span className={`severity ${issue.severity}`}>{issue.severity}</span><small>Line {issue.line}:{issue.column}</small></div><p>{issue.message}</p><div className="suggestion"><b>Suggestion:</b> {issue.suggestion}</div></div></article>)}</div>}
      </section>
      <aside className="side-panels">
        <section className="panel"><div className="panel-title"><h2>Code metrics</h2><FileCode2 size={17}/></div><div className="metric-row"><span>Characters</span><b>{metrics.characters}</b></div><div className="metric-row"><span>Functions / arrows</span><b>{metrics.functions}</b></div><div className="metric-row"><span>Repeated lines</span><b>{metrics.duplicateLines}</b></div></section>
        <section className="panel score-explain"><ShieldCheck size={21}/><b>About this score</b><p>The score starts at 100 and deducts points for findings and repeated lines. It is an educational project metric, not a guarantee of code correctness.</p></section>
      </aside>
    </div>
    <section className="panel submitted-code"><div className="panel-title"><h2>Submitted source</h2><span className="count-pill">Read only</span></div><pre>{review.code}</pre></section>
  </div>;
}
