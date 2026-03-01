import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { useAuth } from '../context/AuthContext';
import { StatCard } from '../components/common';
import { ROUTES } from '../constants/routes';
import { MOCK_STATS, MOCK_CHART_DATA, MOCK_DEPT_STATS, MOCK_IN_PATIENTS } from '../data/mockData';
import { DEPT_META } from '../constants/departments';
import { formatDate } from '../utils/formatters';
import Avatar from '../components/common/Avatar';
import Badge  from '../components/common/Badge';
import '../styles/components.css';

const TOOLTIP_STYLE = {
  background: 'var(--navy-mid)',
  border: '1px solid var(--border)',
  borderRadius: 8,
  fontSize: 13,
  color: 'var(--white)',
};

export default function Dashboard() {
  const { user }   = useAuth();
  const navigate   = useNavigate();
  const d          = new Date();
  const greeting   = d.getHours() < 12 ? 'Morning' : d.getHours() < 17 ? 'Afternoon' : 'Evening';

  const recentIP = MOCK_IN_PATIENTS.slice(0, 6);

  return (
    <div className="animate-fadeIn">
      {/* ── Greeting ── */}
      <div className="greeting">
        <h2>Good {greeting}, {user?.name} 👋</h2>
        <p>
          {d.toLocaleDateString('en-IN', {
            weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
          })}
        </p>
      </div>

      {/* ── KPI Row 1 ── */}
      <div className="stats-grid">
        <StatCard label="Total Doctors"  value={MOCK_STATS.doctors}     icon="👨‍⚕️" accent="var(--teal)"  change={3.2}  onClick={() => navigate(ROUTES.DOCTORS)} />
        <StatCard label="Nurses"         value={MOCK_STATS.nurses}      icon="👩‍⚕️" accent="var(--cyan)"  change={1.8}  onClick={() => navigate(ROUTES.NURSES)} />
        <StatCard label="In-Patients"    value={MOCK_STATS.inPatients}  icon="🛏️"  accent="var(--amber)" change={-2.1} onClick={() => navigate(ROUTES.IN_PATIENTS)} />
        <StatCard label="Out-Patients"   value={MOCK_STATS.outPatients} icon="🏃"   accent="var(--rose)"  change={5.4}  onClick={() => navigate(ROUTES.OUT_PATIENTS)} />
      </div>

      {/* ── KPI Row 2 ── */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <StatCard label="All Staff"   value={MOCK_STATS.employees}   icon="🧑‍💼" accent="#9B72CF" onClick={() => navigate(ROUTES.EMPLOYEES)} />
        <StatCard label="Departments" value={MOCK_STATS.departments}  icon="🏛️"  accent="#48BB78" onClick={() => navigate(ROUTES.DEPARTMENTS)} />
        <StatCard label="Bed Occupancy" value="68%"                   icon="🛏️"  accent="var(--amber)" />
      </div>

      {/* ── Charts ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
        {/* Line Chart */}
        <div className="card">
          <div className="card-header"><div className="card-title">📈 Patient Trends (6 months)</div></div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={MOCK_CHART_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.07)" />
                <XAxis dataKey="month" stroke="var(--gray-400)" fontSize={11} />
                <YAxis stroke="var(--gray-400)" fontSize={11} />
                <Tooltip contentStyle={TOOLTIP_STYLE} />
                <Line type="monotone" dataKey="inPatients"  stroke="var(--teal)"  strokeWidth={2} dot={false} name="In-Patients" />
                <Line type="monotone" dataKey="outPatients" stroke="var(--amber)" strokeWidth={2} dot={false} name="Out-Patients" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="card">
          <div className="card-header"><div className="card-title">🏥 Top Departments (Patients)</div></div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={MOCK_DEPT_STATS} barSize={22}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.07)" />
                <XAxis dataKey="dept" stroke="var(--gray-400)" fontSize={9} />
                <YAxis stroke="var(--gray-400)" fontSize={11} />
                <Tooltip contentStyle={TOOLTIP_STYLE} />
                <Bar dataKey="count" fill="var(--teal)" radius={[4, 4, 0, 0]} name="Patients" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ── Recent In-Patients table ── */}
      <div className="card mb-6">
        <div className="card-header">
          <div className="card-title">🩺 Recent In-Patients</div>
          <button className="btn btn-outline btn-sm" onClick={() => navigate(ROUTES.IN_PATIENTS)}>
            View All →
          </button>
        </div>
        <div className="card-body">
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Patient ID</th>
                  <th>Department</th>
                  <th>Admitted</th>
                  <th>Room</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentIP.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <div className="flex items-center gap-2">
                        <Avatar first={p.firstName} last={p.lastName} size={32} radius={8} />
                        {p.firstName} {p.lastName}
                      </div>
                    </td>
                    <td><span className="font-mono text-xs text-teal">{p.patientId}</span></td>
                    <td>
                      <span style={{ fontSize: 12 }}>
                        {DEPT_META[p.department]?.icon} {p.department?.replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td className="text-sm text-muted">{formatDate(p.admissionDate)}</td>
                    <td className="text-sm">{p.roomNumber}</td>
                    <td><Badge value={p.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
