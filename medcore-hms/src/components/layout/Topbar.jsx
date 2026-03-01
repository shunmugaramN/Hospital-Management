import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { PAGE_TITLES, ROUTES } from '../../constants/routes';
import '../../styles/layout.css';

export default function Topbar({ onToggleSidebar }) {
  const navigate     = useNavigate();
  const { pathname } = useLocation();
  const title        = PAGE_TITLES[pathname] ?? 'MedCore HMS';

  return (
    <header className="topbar">
      <button
        className="menu-toggle"
        onClick={onToggleSidebar}
        aria-label="Toggle sidebar"
      >
        ☰
      </button>

      <h1 className="page-title">{title}</h1>

      <div className="topbar-actions">
        {/* Quick search shortcut */}
        <button
          className="topbar-search"
          onClick={() => navigate(ROUTES.SEARCH)}
          aria-label="Open global search"
        >
          🔍 <span>Quick search…</span>
        </button>

        {/* Notifications */}
        <button className="icon-btn notif-dot" aria-label="Notifications">
          🔔
        </button>

        {/* Profile shortcut */}
        <button
          className="icon-btn"
          onClick={() => navigate(ROUTES.SETTINGS)}
          aria-label="Profile settings"
        >
          👤
        </button>
      </div>
    </header>
  );
}
