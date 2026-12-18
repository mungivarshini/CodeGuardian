import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Activity, AlertTriangle, CheckCircle2, Code2, FileCode2, Gauge, Play, ShieldAlert, Sparkles } from "lucide-react";
import api from "../api";

const sample = `function calculateTotal(items) {
  var total = 0;
  for (var i = 0; i < items.length; i++) {
    if (items[i].price == null) {
      console.log("Missing price");
    }
    total += items[i].price;
  }
  debugger;
  return total;
}

const apiKey = "sk_test_123456789abcdef";
document.querySelector("#output").innerHTML = userInput;`;

export default function Dashboard() {
  const [title, setTitle] = useState("Checkout utility review");
  const [code, setCode] = useState(sample);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function analyze(event) {
    event.preventDefault(); setError(""); setBusy(true);
    try {
      const { data } = await api.post("/reviews", { title, code, language: "javascript" });
      navigate(`/reviews/${data.review._id}`);
    } catch (err) { setError(err.response?.data?.message || "Analysis failed. Please try again."); }
    finally { setBusy(false); }
  }

  return <div className="dashboard">
    <div className="welcome-row"><div><div className="eyebrow">DEVELOPER WORKSPACE / OVERVIEW</div><h1>Code review, <span>made clearer.</span></h1><p className="muted">Inspect JavaScript, catch common issues, and improve code quality.</p></div><div className="welcome-mark"><ShieldAlert size={31}/><span>STATIC ANALYSIS</span></div></div>
    <div className="feature-strip">
      <div><span className="strip-icon blue"><Activity size={18}/></span><b>Instant diagnostics</b><small>ESLint-powered checks</small></div>
      <div><span className="strip-icon purple"><Gauge size={18}/></span><b>Quality metrics</b><small>Understand your code</small></div>
      <div><span className="strip-icon green"><CheckCircle2 size={18}/></span><b>Review history</b><small>Track improvements</small></div>
    </div>
    <form onSubmit={analyze} className="editor-card">
      <div className="section-heading"><div><div className="eyebrow">NEW ANALYSIS</div><h2>Submit your code</h2><p className="muted">Paste a JavaScript snippet to run a safe static review.</p></div><span className="language-pill"><span/> JavaScript</span></div>
      <label className="field-label">REVIEW NAME<input className="title-input" value={title} onChange={(e) => setTitle(e.target.value)} maxLength="100" placeholder="Give this review a name"/></label>
      <div className="code-toolbar"><span><FileCode2 size={15}/> submitted-code.js</span><span>{code.length.toLocaleString()} / 50,000 chars</span></div>
      <textarea className="code-editor" value={code} onChange={(e) => setCode(e.target.value)} spellCheck="false" placeholder="// Paste JavaScript code here..." required maxLength="50000"/>
      <div className="editor-bottom"><span><ShieldAlert size={15}/> Submitted code is analyzed, never executed.</span><button className="primary-btn" disabled={busy || !code.trim()}><Play size={16} fill="currentColor"/>{busy ? "Analyzing..." : "Analyze code"}</button></div>
      {error && <div className="alert error">{error}</div>}
    </form>
    <div className="bottom-note"><Sparkles size={16}/><p><b>What gets checked?</b> Undefined and unused variables, loose equality, debugger statements, unsafe patterns, duplicate lines and basic code metrics.</p></div>
  </div>;
}
