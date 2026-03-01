import React, { useState } from 'react';
import { DataHeader, Pagination, EmptyState } from '../components/common';
import Avatar  from '../components/common/Avatar';
import Badge   from '../components/common/Badge';
import { FormModal, ProfileModal, ConfirmModal } from '../components/modals';
import NurseForm from '../components/forms/NurseForm';
import { useToast }    from '../context/ToastContext';
import { useCrudData } from '../hooks/useCrudData';
import { usePagedData } from '../hooks/usePagedData';
import { MOCK_NURSES } from '../data/mockData';
import { DEPARTMENTS, DEPT_META } from '../constants/departments';
import '../styles/components.css';

const PAGE_SIZE = 8;
const SHIFT_ICON = { MORNING: '🌅', EVENING: '🌆', NIGHT: '🌙' };

const matchFn = (n, s, dept) =>
  n.active &&
  (!s    || `${n.firstName} ${n.lastName} ${n.nurseId} ${n.specialization}`.toLowerCase().includes(s)) &&
  (!dept || n.department === dept);

const DEPT_OPTS = DEPARTMENTS.map((d) => ({ value: d, label: d.replace(/_/g, ' ') }));

export default function NursesPage() {
  const toast = useToast();
  const crud  = useCrudData(MOCK_NURSES);
  const paged = usePagedData(crud.data, matchFn, PAGE_SIZE);

  const [modal, setModal]       = useState(null);
  const [selected, setSelected] = useState(null);
  const [saving, setSaving]     = useState(false);

  const open  = (type, item = null) => { setModal(type); setSelected(item); };
  const close = () => { setModal(null); setSelected(null); };

  const handleSave = async (formData) => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 700));
    if (modal === 'add') {
      crud.create({ ...formData, id: Date.now(), nurseId: `NRS-25-${2000 + crud.data.length}`, active: true });
      toast('Nurse registered successfully', 'success');
    } else {
      crud.update({ ...selected, ...formData });
      toast('Nurse updated successfully', 'success');
    }
    setSaving(false);
    close();
  };

  const handleDelete = async () => {
    await new Promise((r) => setTimeout(r, 600));
    crud.deactivate(selected.id);
    toast('Nurse deactivated', 'info');
    close();
  };

  return (
    <div className="animate-fadeIn">
      <DataHeader
        title="👩‍⚕️ Nurses"
        subtitle={`${paged.total} active nurses`}
        search={paged.search}
        onSearch={paged.onSearch}
        searchPlaceholder="Search by name, ID…"
        filterValue={paged.filter}
        onFilter={paged.onFilter}
        filterOptions={DEPT_OPTS}
        filterLabel="All Departments"
        actions={
          <button className="btn btn-primary" onClick={() => open('add')}>+ Add Nurse</button>
        }
      />

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Nurse</th><th>ID</th><th>Department</th>
                <th>Specialization</th><th>Shift</th><th>Type</th><th>Exp</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paged.paged.length ? paged.paged.map((n) => (
                <tr key={n.id} onClick={() => open('view', n)}>
                  <td>
                    <div className="flex items-center gap-2">
                      <Avatar first={n.firstName} last={n.lastName} />
                      <div>
                        <div style={{ fontWeight: 500 }}>{n.firstName} {n.lastName}</div>
                        <div className="text-xs text-muted">{n.email}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="font-mono text-xs text-teal">{n.nurseId}</span></td>
                  <td><span style={{ fontSize: 12 }}>{DEPT_META[n.department]?.icon} {n.department?.replace(/_/g, ' ')}</span></td>
                  <td className="text-sm">{n.specialization}</td>
                  <td>
                    <Badge
                      value={`${SHIFT_ICON[n.shiftTiming] ?? ''} ${n.shiftTiming}`}
                      type="shift"
                      className={n.shiftTiming === 'MORNING' ? 'badge-amber' : n.shiftTiming === 'EVENING' ? 'badge-cyan' : 'badge-rose'}
                      small
                    />
                  </td>
                  <td><Badge value={n.employeeType} small /></td>
                  <td className="text-sm">{n.yearsOfExperience}y</td>
                  <td onClick={(e) => e.stopPropagation()}>
                    <div className="flex gap-2">
                      <button className="btn btn-sm btn-outline" onClick={() => open('edit', n)}>✏️</button>
                      <button className="btn btn-sm btn-danger"  onClick={() => open('delete', n)}>🗑️</button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan={8}><EmptyState icon="👩‍⚕️" title="No nurses found" /></td></tr>
              )}
            </tbody>
          </table>
        </div>
        <Pagination page={paged.page} totalPages={paged.totalPages} onChange={paged.setPage} />
      </div>

      {(modal === 'add' || modal === 'edit') && (
        <FormModal
          title={modal === 'add' ? '👩‍⚕️ Register Nurse' : '✏️ Edit Nurse'}
          FormComponent={NurseForm}
          formProps={{ initial: modal === 'edit' ? selected : undefined }}
          onSave={handleSave}
          onClose={close}
        />
      )}
      {modal === 'view'   && selected && <ProfileModal person={selected} type="nurse"    onClose={close} onEdit={(n) => open('edit', n)} />}
      {modal === 'delete' && selected && <ConfirmModal icon="🗑️" title="Deactivate Nurse?" message={<>Deactivate <strong>{selected.firstName} {selected.lastName}</strong>?</>} onConfirm={handleDelete} onClose={close} />}
    </div>
  );
}
