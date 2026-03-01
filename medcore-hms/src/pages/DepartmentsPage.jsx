import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { StatCard } from '../components/common';
import Avatar from '../components/common/Avatar';
import { DEPARTMENTS, DEPT_META } from '../constants/departments';
import { MOCK_DOCTORS, MOCK_NURSES, MOCK_IN_PATIENTS, MOCK_OUT_PATIENTS } from '../data/mockData';
import { ROUTES } from '../constants/routes';
import '../styles/components.css';

/** Pre-compute stats per department once */
const DEPT_DATA = DEPARTMENTS.map((dept) => {
  const docs   = MOCK_DOCTORS.filter((d) => d.department === dept && d.active).length;
  const nurses = MOCK_NURSES.filter((n) => n.department === dept && n.active).length;
  const ip     = MOCK_IN_PATIENTS.filter((p) => p.department === dept && p.active).length;
  const op     = MOCK_OUT_PATIENTS.filter((p) => p.department === dept && p.active).length;
  return { dept, docs, nurses, ip, op, total: docs + nurses + ip + op, ...DEPT_META[dept] };
}).sort((a, b) => b.total - a.total);

export default function DepartmentsPage() {
  const navigate      = useNavigate();
  const [selected, setSelected] = useState(null);

  const detailDept = selected ? DEPT_DATA.find((d) => d.dept === selected) : null;
  const detailDocs   = selected ? MOCK_DOCTORS.filter((d) => d.department === selected && d.active) : [];
  const detailNurses = selected ? MOCK_NURSES.filter((n) => n.department === selected && n.active) : [];

  return (
    <div className="animate-fadeIn">
      {/* ── Header ── */}
      <div className="data-header mb-6">
        <div>
          <div className="data-header-title">🏛️ Departments</div>
          <p className="text-sm text-muted">{DEPARTMENTS.length} departments across the hospital</p>
        </div>
      </div>

      {/* ── Department Grid ── */}
      <div className="dept-grid mb-6">
        {DEPT_DATA.map((d) => (
          <div
            key={d.dept}
            className="dept-card"
            style={{ borderColor: selected === d.dept ? d.color : undefined }}
            onClick={() => setSelected(selected === d.dept ? null : d.dept)}
          >
            <div className="dept-emoji">{d.icon}</div>
            <div className="dept-name">{d.dept.replace(/_/g, ' ')}</div>
            <div className="dept-count">{d.docs} Doctors · {d.nurses} Nurses</div>
            {(d.ip > 0 || d.op > 0) && (
              <div style={{ marginTop: 6, fontSize: 11, color: 'var(--gray-400)' }}>
                {d.ip} In · {d.op} Out-Patients
              </div>
            )}
          </div>
        ))}
      </div>

      {/* ── Department Detail Panel ── */}
      {selected && detailDept && (
        <div className="card animate-fadeIn">
          <div className="card-header">
            <div className="card-title">
              {detailDept.icon} {selected.replace(/_/g, ' ')} Department
            </div>
            <button className="btn btn-outline btn-sm" onClick={() => setSelected(null)}>
              ✕ Close
            </button>
          </div>
          <div className="card-body">
            {/* Mini stats */}
            <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', marginBottom: 24 }}>
              <StatCard label="Doctors"     value={detailDept.docs}   icon="👨‍⚕️" accent="var(--teal)"  onClick={() => navigate(ROUTES.DOCTORS)} />
              <StatCard label="Nurses"      value={detailDept.nurses} icon="👩‍⚕️" accent="var(--cyan)"  onClick={() => navigate(ROUTES.NURSES)} />
              <StatCard label="In-Patients" value={detailDept.ip}     icon="🛏️"  accent="var(--amber)" onClick={() => navigate(ROUTES.IN_PATIENTS)} />
              <StatCard label="Out-Patients"value={detailDept.op}     icon="🏃"   accent="var(--rose)"  onClick={() => navigate(ROUTES.OUT_PATIENTS)} />
            </div>

            {/* Doctor chips */}
            {detailDocs.length > 0 && (
              <>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 12, color: 'var(--teal)' }}>
                  Doctors in {selected.replace(/_/g, ' ')}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 24 }}>
                  {detailDocs.map((doc) => (
                    <div key={doc.id} style={{
                      display: 'flex', alignItems: 'center', gap: 8,
                      padding: '8px 14px',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid var(--border)',
                      borderRadius: 10,
                    }}>
                      <Avatar first={doc.firstName} last={doc.lastName} size={28} radius={8} />
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 500 }}>Dr. {doc.firstName} {doc.lastName}</div>
                        <div style={{ fontSize: 11, color: 'var(--gray-400)' }}>{doc.specialization}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* Nurse chips */}
            {detailNurses.length > 0 && (
              <>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 12, color: 'var(--cyan)' }}>
                  Nurses in {selected.replace(/_/g, ' ')}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  {detailNurses.map((n) => (
                    <div key={n.id} style={{
                      display: 'flex', alignItems: 'center', gap: 8,
                      padding: '8px 14px',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid var(--border)',
                      borderRadius: 10,
                    }}>
                      <Avatar first={n.firstName} last={n.lastName} size={28} radius={8} />
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 500 }}>{n.firstName} {n.lastName}</div>
                        <div style={{ fontSize: 11, color: 'var(--gray-400)' }}>{n.specialization} · {n.shiftTiming}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {detailDocs.length === 0 && detailNurses.length === 0 && (
              <p style={{ color: 'var(--gray-400)', textAlign: 'center', padding: '20px 0' }}>
                No active staff assigned to this department.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
