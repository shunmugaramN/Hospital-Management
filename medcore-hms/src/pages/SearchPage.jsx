import React, { useState, useCallback } from 'react';
import { EmptyState } from '../components/common';
import Avatar  from '../components/common/Avatar';
import Badge   from '../components/common/Badge';
import { ProfileModal } from '../components/modals';
import {
  MOCK_DOCTORS, MOCK_NURSES, MOCK_EMPLOYEES,
  MOCK_IN_PATIENTS, MOCK_OUT_PATIENTS,
} from '../data/mockData';
import { DEPT_META } from '../constants/departments';
import '../styles/modals.css';
import '../styles/components.css';

const QUICK_TAGS = [
  'Cardiology', 'Emergency', 'ICU', 'Cardiology doctor',
  'In-patient active', 'Nursing staff', 'Neurology',
];

const TYPE_LABEL = {
  doctor:     '👨‍⚕️ Doctor',
  nurse:      '👩‍⚕️ Nurse',
  employee:   '🧑‍💼 Staff',
  inPatient:  '🏥 In-Patient',
  outPatient: '🏃 Out-Patient',
};

function doSearch(q) {
  const s = q.toLowerCase();
  const tag = (item, type, idKey) => ({ ...item, _type: type, _id: item[idKey] });

  return {
    doctors:     MOCK_DOCTORS.filter((d) => d.active && `${d.firstName} ${d.lastName} ${d.doctorId} ${d.specialization} ${d.department}`.toLowerCase().includes(s)).map((d) => tag(d, 'doctor', 'doctorId')),
    nurses:      MOCK_NURSES.filter((n) => n.active && `${n.firstName} ${n.lastName} ${n.nurseId} ${n.department}`.toLowerCase().includes(s)).map((n) => tag(n, 'nurse', 'nurseId')),
    employees:   MOCK_EMPLOYEES.filter((e) => e.active !== false && `${e.firstName} ${e.lastName} ${e.employeeId ?? ''} ${e.designation}`.toLowerCase().includes(s)).map((e) => tag(e, 'employee', 'employeeId')),
    inPatients:  MOCK_IN_PATIENTS.filter((p) => p.active && `${p.firstName} ${p.lastName} ${p.patientId} ${p.primaryDiagnosis}`.toLowerCase().includes(s)).map((p) => tag(p, 'inPatient', 'patientId')),
    outPatients: MOCK_OUT_PATIENTS.filter((p) => p.active && `${p.firstName} ${p.lastName} ${p.patientId} ${p.reasonForVisit}`.toLowerCase().includes(s)).map((p) => tag(p, 'outPatient', 'patientId')),
  };
}

const TABS = [
  { key: 'all',        label: 'All' },
  { key: 'doctors',    label: 'Doctors' },
  { key: 'nurses',     label: 'Nurses' },
  { key: 'employees',  label: 'Staff' },
  { key: 'inPatients', label: 'In-Patients' },
  { key: 'outPatients',label: 'Out-Patients' },
];

export default function SearchPage() {
  const [query,   setQuery]   = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  const [selected, setSelected]   = useState(null);

  const runSearch = useCallback(async (q) => {
    if (!q.trim()) { setResults(null); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 300));
    setResults(doSearch(q));
    setLoading(false);
  }, []);

  const handleInput = (e) => {
    setQuery(e.target.value);
    if (e.target.value.length >= 2) runSearch(e.target.value);
    else setResults(null);
  };

  const allItems = results
    ? Object.values(results).flat()
    : [];

  const tabItems = (tab) => {
    if (!results) return [];
    return tab === 'all' ? allItems : results[tab] ?? [];
  };

  const displayItems = tabItems(activeTab);

  const total = allItems.length;

  return (
    <div className="search-page animate-fadeIn">
      {/* ── Hero ── */}
      <div className="search-hero">
        <h2>🔍 Patient &amp; Staff Search</h2>
        <p>Search across all doctors, nurses, staff and patients instantly</p>
      </div>

      {/* ── Search Bar ── */}
      <div className="global-search">
        <input
          placeholder="Search by name, ID, department, specialization, diagnosis…"
          value={query}
          onChange={handleInput}
          onKeyDown={(e) => e.key === 'Enter' && runSearch(query)}
          autoFocus
          aria-label="Global search"
        />
        <button onClick={() => runSearch(query)}>Search</button>
      </div>

      {/* ── Quick Tags ── */}
      <div className="search-tags">
        {QUICK_TAGS.map((tag) => (
          <span
            key={tag}
            className="search-tag"
            onClick={() => { setQuery(tag); runSearch(tag); }}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* ── Loading ── */}
      {loading && (
        <div style={{ textAlign: 'center', padding: 40 }}>
          <div style={{ fontSize: 32 }} className="loading-pulse">⏳</div>
          <p className="text-muted mt-3">Searching…</p>
        </div>
      )}

      {/* ── Results ── */}
      {results && !loading && (
        <>
          <p className="text-muted mb-4" style={{ fontSize: 14 }}>
            Found <strong style={{ color: 'var(--teal)' }}>{total}</strong> result{total !== 1 ? 's' : ''} for &quot;{query}&quot;
          </p>

          {/* Tabs */}
          <div className="tabs">
            {TABS.map((t) => {
              const count = t.key === 'all' ? total : (results[t.key]?.length ?? 0);
              return (
                <button
                  key={t.key}
                  className={`tab ${activeTab === t.key ? 'active' : ''}`}
                  onClick={() => setActiveTab(t.key)}
                >
                  {t.label} ({count})
                </button>
              );
            })}
          </div>

          <div className="card">
            {displayItems.length ? (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th><th>ID</th><th>Type</th>
                      <th>Department / Role</th><th>Status / Type</th>
                    </tr>
                  </thead>
                  <tbody>
                    {displayItems.map((r, i) => (
                      <tr key={`${r._type}-${r.id ?? i}`} onClick={() => setSelected(r)}>
                        <td>
                          <div className="flex items-center gap-2">
                            <Avatar first={r.firstName} last={r.lastName} size={32} radius={8} />
                            <div>
                              <div style={{ fontWeight: 500 }}>
                                {r._type === 'doctor' ? 'Dr. ' : ''}{r.firstName} {r.lastName}
                              </div>
                              <div className="text-xs text-muted">{r.email}</div>
                            </div>
                          </div>
                        </td>
                        <td><span className="font-mono text-xs text-teal">{r._id}</span></td>
                        <td>
                          <span className="badge badge-teal" style={{ fontSize: 10 }}>
                            {TYPE_LABEL[r._type]}
                          </span>
                        </td>
                        <td className="text-sm">
                          {DEPT_META[r.department]?.icon} {r.department?.replace(/_/g, ' ') ?? ''}
                          {r.specialization ? ` · ${r.specialization}` : ''}
                          {r.designation ? ` · ${r.designation}` : ''}
                        </td>
                        <td>
                          <Badge value={r.status ?? r.employeeType ?? 'ACTIVE'} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <EmptyState icon="🔍" title="No results in this category" />
            )}
          </div>
        </>
      )}

      {/* ── Initial empty state ── */}
      {!results && !loading && (
        <div className="empty-state" style={{ paddingTop: 20 }}>
          <div className="empty-icon">🏥</div>
          <div className="empty-title">Start typing to search</div>
          <div className="empty-desc">
            Search across 500+ doctors, nurses, staff and patients
          </div>
        </div>
      )}

      {/* ── Profile Drawer ── */}
      {selected && (
        <ProfileModal
          person={selected}
          type={selected._type}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}
