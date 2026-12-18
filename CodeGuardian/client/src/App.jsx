import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import api from "./api";
import Layout from "./components/Layout";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import History from "./pages/History";
import Review from "./pages/Review";

export default function App() {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const token = localStorage.getItem("cg_token");
    if (!token) { setReady(true); return; }
    api.get("/auth/me").then(({data}) => setUser(data.user)).catch(() => localStorage.removeItem("cg_token")).finally(() => setReady(true));
  }, []);
  function onAuth(data) { localStorage.setItem("cg_token", data.token); setUser(data.user); }
  function onLogout() { localStorage.removeItem("cg_token"); setUser(null); }
  if (!ready) return <div className="loading-screen">Loading CodeGuardian...</div>;
  return <Routes>
    <Route path="/login" element={user ? <Navigate to="/" replace/> : <Auth mode="login" onAuth={onAuth}/>} />
    <Route path="/register" element={user ? <Navigate to="/" replace/> : <Auth mode="register" onAuth={onAuth}/>} />
    <Route path="/*" element={user ? <Layout user={user} onLogout={onLogout}><Routes>
      <Route path="/" element={<Dashboard/>}/>
      <Route path="/history" element={<History/>}/>
      <Route path="/reviews/:id" element={<Review/>}/>
      <Route path="*" element={<Navigate to="/" replace/>}/>
    </Routes></Layout> : <Navigate to="/login" replace/>}/>
  </Routes>;
}
