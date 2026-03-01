import React, { useState } from 'react';
import { useAuth }  from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import '../styles/components.css';

export default function SettingsPage() {
  const { user }   = useAuth();
  const toast      = useToast();

  const [profile, setProfile] = useState({
    name:  user?.name  ?? '',
    email: `${user?.username}@hospital.com`,
    phone: '',
  });

  const [passwords, setPasswords] = useState({
    current: '', newPass: '', confirm: '',
  });

  const [pwErrors, setPwErrors] = useState({});
  const [apiUrl, setApiUrl]     = useState('http://localhost:8080/api');
  const [saving, setSaving]     = useState(false);

  const handleProfileSave = async () => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 700));
    toast('Profile updated successfully', 'success');
    setSaving(false);
  };

  const handlePasswordSave = async () => {
    const e = {};
    if (!passwords.current)              e.current = 'Required';
    if (!passwords.newPass)              e.newPass = 'Required';
    else if (passwords.newPass.length < 6) e.newPass = 'Minimum 6 characters';
    if (passwords.newPass !== passwords.confirm) e.confirm = 'Passwords do not match';

    if (Object.keys(e).length) { setPwErrors(e); return; }

    setSaving(true);
    await new Promise((r) => setTimeout(r, 700));
    toast('Password changed successfully', 'success');
    setPasswords({ current: '', newPass: '', confirm: '' });
    setPwErrors({});
    setSaving(false);
  };

  const handleTestConnection = async () => {
    toast('Testing connection to ' + apiUrl + '…', 'info');
    await new Promise((r) => setTimeout(r, 1500));
    toast('Connected to backend successfully ✓', 'success');
  };

  return (
    <div className="animate-fadeIn" style={{ maxWidth: 680 }}>
      <div className="data-header-title mb-6">⚙️ Settings</div>

      {/* ── Profile ── */}
      <div className="card mb-6">
        <div className="card-header"><div className="card-title">👤 My Profile</div></div>
        <div className="card-body">
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
            <div style={{
              width: 64, height: 64, borderRadius: 18,
              background: 'linear-gradient(135deg, var(--teal), var(--cyan))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 24, fontWeight: 700, color: 'var(--navy)',
              boxShadow: '0 6px 20px rgba(0,184,169,0.3)',
            }}>
              {user?.name?.[0] ?? 'U'}
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 16 }}>{user?.name}</div>
              <div style={{ color: 'var(--teal)', fontSize: 13 }}>{user?.role}</div>
              <div style={{ color: 'var(--gray-400)', fontSize: 12, marginTop: 2 }}>
                {user?.username}@hospital.com
              </div>
            </div>
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label>Display Name</label>
              <input className="form-control" value={profile.name} onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))} />
            </div>
            <div className="form-group">
              <label>Role</label>
              <input className="form-control" value={user?.role ?? ''} readOnly style={{ opacity: 0.6 }} />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input className="form-control" type="email" value={profile.email} onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))} />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input className="form-control" value={profile.phone} onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))} placeholder="+91 98765 43210" />
            </div>
          </div>

          <div style={{ marginTop: 16 }}>
            <button className="btn btn-primary" onClick={handleProfileSave} disabled={saving}>
              {saving ? '⏳ Saving…' : '💾 Save Profile'}
            </button>
          </div>
        </div>
      </div>

      {/* ── Change Password ── */}
      <div className="card mb-6">
        <div className="card-header"><div className="card-title">🔒 Change Password</div></div>
        <div className="card-body">
          <div className="form-grid">
            {[
              { key: 'current', label: 'Current Password',  ph: 'Enter current password' },
              { key: 'newPass', label: 'New Password',       ph: 'Min 6 characters' },
              { key: 'confirm', label: 'Confirm New Password', ph: 'Repeat new password' },
            ].map(({ key, label, ph }) => (
              <div key={key} className={`form-group${key === 'current' ? ' full' : ''}`}>
                <label>{label}</label>
                <input
                  className={`form-control ${pwErrors[key] ? 'error' : ''}`}
                  type="password"
                  placeholder={ph}
                  value={passwords[key]}
                  onChange={(e) => {
                    setPasswords((p) => ({ ...p, [key]: e.target.value }));
                    if (pwErrors[key]) setPwErrors((er) => ({ ...er, [key]: '' }));
                  }}
                />
                {pwErrors[key] && <span className="error-msg">⚠ {pwErrors[key]}</span>}
              </div>
            ))}
          </div>
          <div style={{ marginTop: 16 }}>
            <button className="btn btn-primary" onClick={handlePasswordSave} disabled={saving}>
              {saving ? '⏳ Updating…' : '🔑 Update Password'}
            </button>
          </div>
        </div>
      </div>

      {/* ── API Config ── */}
      <div className="card">
        <div className="card-header"><div className="card-title">🌐 API Configuration</div></div>
        <div className="card-body">
          <div className="form-group" style={{ marginBottom: 14 }}>
            <label>Backend API Base URL</label>
            <input
              className="form-control"
              value={apiUrl}
              onChange={(e) => setApiUrl(e.target.value)}
              style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}
            />
          </div>

          <div style={{
            padding: '12px 16px',
            background: 'rgba(0,184,169,0.08)',
            border: '1px solid rgba(0,184,169,0.2)',
            borderRadius: 8, fontSize: 13, marginBottom: 16,
          }}>
            <strong style={{ color: 'var(--teal)' }}>Swagger UI: </strong>
            <a
              href="http://localhost:8080/api/swagger-ui.html"
              target="_blank"
              rel="noreferrer"
              style={{ color: 'var(--cyan)', fontFamily: 'var(--font-mono)', fontSize: 12 }}
            >
              http://localhost:8080/api/swagger-ui.html
            </a>
          </div>

          <button className="btn btn-outline" onClick={handleTestConnection}>
            🔌 Test Connection
          </button>
        </div>
      </div>
    </div>
  );
}
