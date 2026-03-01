import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { ROUTES } from '../../constants/routes';
import '../../styles/layout.css';

const NAV_ITEMS = [
  { id: ROUTES.DASHBOARD,    icon: '📊', label: 'Dashboard' },
  { divider: true, label: 'Staff' },
  { id: ROUTES.DOCTORS,      icon: '👨‍⚕️', label: 'Doctors',     badge: 148 },
  { id: ROUTES.NURSES,       icon: '👩‍⚕️', label: 'Nurses',      badge: 312 },
  { id: ROUTES.EMPLOYEES,    icon: '🧑‍💼', label: 'All Staff' },
  { divider: true, label: 'Patients' },
  { id: ROUTES.IN_PATIENTS,  icon: '🏥', label: 'In-Patients',  badge: 203 },
  { id: ROUTES.OUT_PATIENTS, icon: '🏃', label: 'Out-Patients', badge: 89  },
  { divider: true, label: 'Management' },
  { id: ROUTES.DEPARTMENTS,  icon: '🏛️', label: 'Departments' },
  { id: ROUTES.SEARCH,       icon: '🔍', label: 'Patient Search' },
  { divider: true, label: 'System' },
  { id: ROUTES.SETTINGS,     icon: '⚙️', label: 'Settings' },
];

export default function Sidebar({ collapsed }) {
  const { user, logout } = useAuth();
  const toast            = useToast();
  const navigate         = useNavigate();
  const { pathname }     = useLocation();

  const handleLogout = () => {
    logout();
    toast('Signed out successfully', 'info');
    navigate(ROUTES.LOGIN);
  };

  return (
    <nav className={`sidebar ${collapsed ? 'collapsed' : ''}`} aria-label="Main navigation">
      {/* ── Logo ── */}
      <div className="sidebar-logo">
        <div className="logo-mark" onClick={() => navigate(ROUTES.DASHBOARD)} style={{ cursor: 'pointer' }}>
          <div className="logo-icon">M</div>
          <div>
            <div className="logo-text">MedCore</div>
            <div className="logo-sub">HMS v1.0</div>
          </div>
        </div>
      </div>

      {/* ── Nav Items ── */}
      <div className="sidebar-nav">
        {NAV_ITEMS.map((item, i) =>
          item.divider ? (
            <div key={`div-${i}`} className="nav-section-label">
              {item.label}
            </div>
          ) : (
            <div
              key={item.id}
              className={`nav-item ${pathname === item.id ? 'active' : ''}`}
              onClick={() => navigate(item.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && navigate(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
              {item.badge && <span className="nav-badge">{item.badge}</span>}
            </div>
          )
        )}
      </div>

      {/* ── Footer ── */}
      <div className="sidebar-footer">
        <div className="sidebar-user-card" onClick={() => navigate(ROUTES.SETTINGS)}>
          <div className="user-avatar">{user?.name?.[0] ?? 'U'}</div>
          <div>
            <div className="user-name">{user?.name}</div>
            <div className="user-role">{user?.role}</div>
          </div>
        </div>
        <button
          className="btn btn-danger btn-sm w-full"
          style={{ justifyContent: 'center' }}
          onClick={handleLogout}
        >
          ⏻ Sign Out
        </button>
      </div>
    </nav>
  );
}
