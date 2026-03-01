import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar   from './Sidebar';
import Topbar    from './Topbar';
import { ROUTES } from '../../constants/routes';
import '../../styles/layout.css';

// Pages (lazy would be ideal in production, using direct imports here)
import Dashboard      from '../../pages/Dashboard';
import DoctorsPage    from '../../pages/DoctorsPage';
import NursesPage     from '../../pages/NursesPage';
import EmployeesPage  from '../../pages/EmployeesPage';
import InPatientsPage from '../../pages/InPatientsPage';
import OutPatientsPage from '../../pages/OutPatientsPage';
import DepartmentsPage from '../../pages/DepartmentsPage';
import SearchPage     from '../../pages/SearchPage';
import SettingsPage   from '../../pages/SettingsPage';

export default function AppShell() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="app-shell">
      <Sidebar collapsed={collapsed} />

      <div className={`main ${collapsed ? 'expanded' : ''}`}>
        <Topbar onToggleSidebar={() => setCollapsed((c) => !c)} />

        <main className="page-content">
          <Routes>
            <Route index                          element={<Navigate to={ROUTES.DASHBOARD} replace />} />
            <Route path={ROUTES.DASHBOARD}        element={<Dashboard />} />
            <Route path={ROUTES.DOCTORS}          element={<DoctorsPage />} />
            <Route path={ROUTES.NURSES}           element={<NursesPage />} />
            <Route path={ROUTES.EMPLOYEES}        element={<EmployeesPage />} />
            <Route path={ROUTES.IN_PATIENTS}      element={<InPatientsPage />} />
            <Route path={ROUTES.OUT_PATIENTS}     element={<OutPatientsPage />} />
            <Route path={ROUTES.DEPARTMENTS}      element={<DepartmentsPage />} />
            <Route path={ROUTES.SEARCH}           element={<SearchPage />} />
            <Route path={ROUTES.SETTINGS}         element={<SettingsPage />} />
            <Route path="*"                       element={<Navigate to={ROUTES.DASHBOARD} replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
