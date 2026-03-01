import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth }  from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { validateLogin } from '../utils/validators';
import { ROUTES } from '../constants/routes';
import '../styles/modals.css';

const DEMO_CREDS = [
  { role: '🔑 Admin',      user: 'admin',     pass: 'admin123' },
  { role: '👨‍⚕️ Doctor',   user: 'doctor',    pass: 'doc123'   },
  { role: '📋 Reception',  user: 'reception', pass: 'rec123'   },
];

const FEATURES = [
  { icon: '👨‍⚕️', label: 'Doctor & Staff Management',  sub: 'Complete CRUD for all hospital staff' },
  { icon: '🛏️',  label: 'In & Out Patient Records',   sub: 'Admissions, discharges & appointments' },
  { icon: '📊',  label: 'Real-time Analytics',        sub: 'Department-wise reports & charts' },
  { icon: '🔍',  label: 'Global Search',              sub: 'Find any patient or staff instantly' },
];

export default function LoginPage() {
  const { login }   = useAuth();
  const toast       = useToast();
  const navigate    = useNavigate();
  const [tab, setTab]       = useState('admin');
  const [form, setForm]     = useState({ username: 'admin', password: 'admin123' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [remember, setRemember] = useState(false);

  const set = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: '' }));
  };

  const fillDemo = (cred) => {
    setForm({ username: cred.user, password: cred.pass });
    setTab(cred.user === 'admin' ? 'admin' : cred.user === 'doctor' ? 'doctor' : 'reception');
    setErrors({});
  };

  const handleLogin = async () => {
    const errs = validateLogin(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    const result = await login(form.username, form.password);
    setLoading(false);

    if (result.success) {
      toast(`Welcome back, ${result.user.name}!`, 'success');
      navigate(ROUTES.DASHBOARD, { replace: true });
    } else {
      toast(result.message, 'error');
    }
  };

  const onKey = (e) => { if (e.key === 'Enter') handleLogin(); };

  return (
    <div className="login-page">
      {/* ── Left panel ── */}
      <div className="login-left">
        <div className="login-hero">
          <div className="login-hero-icon">🏥</div>
          <h1>MedCore<br />Hospital Management</h1>
          <p>
            A comprehensive solution for managing your hospital's doctors, nurses,
            staff and patients — all in one place.
          </p>
          <div className="login-features">
            {FEATURES.map((f) => (
              <div key={f.label} className="login-feat">
                <div className="feat-icon">{f.icon}</div>
                <div>
                  <div className="feat-label">{f.label}</div>
                  <div className="feat-sub">{f.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Right panel ── */}
      <div className="login-right">
        <div className="login-form">
          <h2>Welcome Back</h2>
          <p>Sign in to your MedCore account</p>

          {/* Role tabs */}
          <div className="login-tabs">
            {DEMO_CREDS.map((c) => {
              const key = c.user;
              return (
                <button
                  key={key}
                  className={`login-tab ${tab === key ? 'active' : ''}`}
                  onClick={() => { setTab(key); fillDemo(c); }}
                >
                  {c.role}
                </button>
              );
            })}
          </div>

          {/* Username */}
          <div className="form-group mb-4">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              className={`form-control ${errors.username ? 'error' : ''}`}
              type="text"
              placeholder="e.g. admin"
              value={form.username}
              onChange={(e) => set('username', e.target.value)}
              onKeyDown={onKey}
              autoComplete="username"
            />
            {errors.username && <span className="error-msg">⚠ {errors.username}</span>}
          </div>

          {/* Password */}
          <div className="form-group" style={{ marginBottom: 4 }}>
            <label htmlFor="password">Password</label>
            <input
              id="password"
              className={`form-control ${errors.password ? 'error' : ''}`}
              type="password"
              placeholder="Enter password"
              value={form.password}
              onChange={(e) => set('password', e.target.value)}
              onKeyDown={onKey}
              autoComplete="current-password"
            />
            {errors.password && <span className="error-msg">⚠ {errors.password}</span>}
          </div>

          {/* Remember / Forgot */}
          <div className="remember-row">
            <label className="remember-label">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                style={{ accentColor: 'var(--teal)' }}
              />
              Remember me
            </label>
            <button className="forgot-link">Forgot password?</button>
          </div>

          {/* Submit */}
          <button
            className="btn btn-primary w-full"
            style={{ justifyContent: 'center', padding: '13px' }}
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? '⏳ Signing in…' : '→ Sign In'}
          </button>

          {/* Demo credentials */}
          <div className="demo-credentials">
            <div className="demo-title">🎯 Demo Credentials</div>
            {DEMO_CREDS.map((c) => (
              <div key={c.user} className="demo-row" onClick={() => fillDemo(c)}>
                <span className="demo-key">{c.role}:</span>
                <span>
                  <span className="demo-val">{c.user}</span>
                  {' / '}
                  <span className="demo-val">{c.pass}</span>
                </span>
              </div>
            ))}
            <div className="demo-hint">Click any row to autofill credentials</div>
          </div>
        </div>
      </div>
    </div>
  );
}
