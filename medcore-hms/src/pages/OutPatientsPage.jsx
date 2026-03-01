import React, { useState } from 'react';
import { DataHeader, Pagination, EmptyState } from '../components/common';
import Avatar  from '../components/common/Avatar';
import Badge   from '../components/common/Badge';
import { FormModal, ProfileModal, ConfirmModal } from '../components/modals';
import PatientForm from '../components/forms/PatientForm';
import { useToast }    from '../context/ToastContext';
import { useCrudData } from '../hooks/useCrudData';
import { usePagedData } from '../hooks/usePagedData';
import { MOCK_OUT_PATIENTS } from '../data/mockData';
import { DEPT_META, PATIENT_STATUSES_OP } from '../constants/departments';
import { formatDateTime } from '../utils/formatters';
import '../styles/components.css';

const PAGE_SIZE = 8;
const matchFn = (p, s, status) =>
  p.active &&
  (!s      || `${p.firstName} ${p.lastName} ${p.patientId}`.toLowerCase().includes(s)) &&
  (!status || p.status === status);

const STATUS_OPTS = PATIENT_STATUSES_OP.map((s) => ({ value: s, label: s }));

export default function OutPatientsPage() {
  const toast = useToast();
  const crud  = useCrudData(MOCK_OUT_PATIENTS);
  const paged = usePagedData(crud.data, matchFn, PAGE_SIZE);

  const [modal, setModal]       = useState(null);
  const [selected, setSelected] = useState(null);

  const open  = (type, item = null) => { setModal(type); setSelected(item); };
  const close = () => { setModal(null); setSelected(null); };

  const handleSave = async (formData) => {
    await new Promise((r) => setTimeout(r, 800));
    if (modal === 'add') {
      crud.create({ ...formData, id: Date.now(), patientId: `OP-250301-${6000 + crud.data.length}`, active: true });
      toast('Out-patient registered successfully', 'success');
    } else {
      crud.update({ ...selected, ...formData });
      toast('Patient record updated', 'success');
    }
    close();
  };

  const handleDelete = async () => {
    await new Promise((r) => setTimeout(r, 600));
    crud.deactivate(selected.id);
    toast('Record removed', 'info');
    close();
  };

  const scheduledCount = crud.data.filter((p) => p.status === 'SCHEDULED' && p.active).length;

  return (
    <div className="animate-fadeIn">
      <DataHeader
        title="🏃 Out-Patients"
        subtitle={`${paged.total} records · ${scheduledCount} appointments scheduled`}
        search={paged.search}
        onSearch={paged.onSearch}
        searchPlaceholder="Search by name or ID…"
        filterValue={paged.filter}
        onFilter={paged.onFilter}
        filterOptions={STATUS_OPTS}
        filterLabel="All Status"
        actions={
          <button className="btn btn-primary" onClick={() => open('add')}>+ Register Patient</button>
        }
      />

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Patient</th><th>ID</th><th>Department</th>
                <th>Appointment</th><th>Reason for Visit</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paged.paged.length ? paged.paged.map((p) => (
                <tr key={p.id} onClick={() => open('view', p)}>
                  <td>
                    <div className="flex items-center gap-2">
                      <Avatar first={p.firstName} last={p.lastName} />
                      <div>
                        <div style={{ fontWeight: 500 }}>{p.firstName} {p.lastName}</div>
                        <div className="text-xs text-muted">{p.phone}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="font-mono text-xs text-teal">{p.patientId}</span></td>
                  <td><span style={{ fontSize: 12 }}>{DEPT_META[p.department]?.icon} {p.department?.replace(/_/g, ' ')}</span></td>
                  <td className="text-sm text-muted">{formatDateTime(p.appointmentDate)}</td>
                  <td className="text-sm" style={{ maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {p.reasonForVisit}
                  </td>
                  <td><Badge value={p.status} /></td>
                  <td onClick={(e) => e.stopPropagation()}>
                    <div className="flex gap-2">
                      <button className="btn btn-sm btn-outline" onClick={() => open('edit', p)}>✏️</button>
                      <button className="btn btn-sm btn-danger"  onClick={() => open('delete', p)}>🗑️</button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan={7}><EmptyState icon="🏃" title="No out-patients found" /></td></tr>
              )}
            </tbody>
          </table>
        </div>
        <Pagination page={paged.page} totalPages={paged.totalPages} onChange={paged.setPage} />
      </div>

      {(modal === 'add' || modal === 'edit') && (
        <FormModal
          title={modal === 'add' ? '📋 Register Out-Patient' : '✏️ Edit Patient Record'}
          size="lg"
          FormComponent={PatientForm}
          formProps={{ type: 'OUT', initial: modal === 'edit' ? selected : undefined }}
          onSave={handleSave}
          onClose={close}
        />
      )}
      {modal === 'view'   && selected && <ProfileModal person={selected} type="outPatient" onClose={close} onEdit={(p) => open('edit', p)} />}
      {modal === 'delete' && selected && <ConfirmModal icon="🗑️" title="Remove Record?" message={<>Remove <strong>{selected.firstName} {selected.lastName}</strong>?</>} onConfirm={handleDelete} onClose={close} />}
    </div>
  );
}
