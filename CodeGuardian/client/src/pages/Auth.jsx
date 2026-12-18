import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ShieldCheck, Code2, ArrowRight } from "lucide-react";
import api from "../api";

export default function Auth({ mode, onAuth }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const isRegister = mode === "register";
  const update = (key) => (event) => setForm((old) => ({ ...old, [key]: event.target.value }));

  async function submit(event) {
    event.preventDefault(); setError(""); setBusy(true);
    try {
      const { data } = await api.post(`/auth/${isRegister ? "register" : "login"}`, form);
      onAuth(data); navigate("/");
    } catch (err) { setError(err.response?.data?.message || "Could not connect to the server. Is the API running?"); }
    finally { setBusy(false); }
  }

  return <div className="auth-page"><div className="auth-card">
    <div className="auth-logo"><ShieldCheck size={25}/></div>
    <div className="eyebrow">CODE QUALITY STUDIO</div>
    <h1>{isRegister ? "Create your workspace" : "Welcome back"}</h1>
    <p className="muted">{isRegister ? "Start reviewing code with clarity and confidence." : "Sign in to continue to your code reviews."}</p>
    <form onSubmit={submit} className="auth-form">
      {isRegister && <label>Full name<input value={form.name} onChange={update("name")} placeholder="e.g. Alex Morgan" required maxLength="60"/></label>}
      <label>Email address<input type="email" value={form.email} onChange={update("email")} placeholder="you@example.com" required/></label>
      <label>Password<input type="password" value={form.password} onChange={update("password")} placeholder="At least 8 characters" minLength="8" required/></label>
      {error && <div className="alert error">{error}</div>}
      <button className="primary-btn full" disabled={busy}>{busy ? "Please wait..." : isRegister ? "Create account" : "Sign in"} <ArrowRight size={17}/></button>
    </form>
    <div className="auth-switch">{isRegister ? "Already have an account?" : "New to CodeGuardian?"} <Link to={isRegister ? "/login" : "/register"}>{isRegister ? "Sign in" : "Create account"}</Link></div>
    <div className="auth-foot"><Code2 size={14}/> JavaScript static analysis · Your code is never executed</div>
  </div></div>;
}
