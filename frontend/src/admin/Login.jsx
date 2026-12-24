import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api.js';
import Logo from '../components/Logo.jsx';
export default function Login() {
  const nav = useNavigate(); const [f, setF] = useState({ username: '', password: '' }); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  const submit = async e => { e.preventDefault(); setBusy(true); setErr('');
    try { const r = await api.post('/auth/login', f); localStorage.setItem('sse_token', r.data.token); nav('/admin'); } catch { setErr('Invalid username or password'); } finally { setBusy(false); } };
  return (<div className="login"><form onSubmit={submit}><Logo size={56} /><h2>Admin Login</h2>
    <label>Username<input value={f.username} onChange={e => setF({ ...f, username: e.target.value })} required autoFocus /></label>
    <label>Password<input type="password" value={f.password} onChange={e => setF({ ...f, password: e.target.value })} required /></label>
    {err && <p className="err">{err}</p>}<button className="btn" disabled={busy}>{busy ? 'Signing in…' : 'Sign In'}</button></form></div>);
}
