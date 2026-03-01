import React, { useState } from 'react';
import { DataHeader, Pagination, EmptyState } from '../components/common';
import Avatar  from '../components/common/Avatar';
import Badge   from '../components/common/Badge';
import { FormModal, ProfileModal, ConfirmModal } from '../components/modals';
import PatientForm from '../components/forms/PatientForm';
import { useToast }    from '../context/ToastContext';
import { useCrudData } from '../hooks/useCrudData';
import { usePagedData } from '../hooks/usePagedData';
import { MOCK_IN_PATIENTS } from '../data/mockData';
import { DEPT_META, PATIENT_STATUSES_IP } from '../constants/departments';
import { formatDate, formatBloodGroup } from '../utils/formatters';
import '../styles/components.css';

const PAGE_SIZE = 8;

const matchFn = (p, s, status) =>
  p.active &&
  (!s      || `${p.firstName} ${p.lastName} ${p.patientId}`.toLowerCase().includes(s)) &&
  (!status || p.status === status);

const STATUS_OPTS = PATIENT_STATUSES_IP.map((s) => ({ value: s, label: s }));

export default function InPatientsPage() {
  const toast = useToast();
  const crud  = useCrudData(MOCK_IN_PATIENTS);
  const paged = usePagedData(crud.data, matchFn, PAGE_SIZE);

  const [modal, setModal]       = useState(null); // 'add'|'edit'|'view'|'delete'|'discharge'
  const [selected, setSelected] = useState(null);

  const open  = (type, item = null) => { setModal(type); setSelected(item); };
  const close = () => { setModal(null); setSelected(null); };

  const handleSave = async (formData) => {
    await new Promise((r) => setTimeout(r, 800));
    if (modal === 'add') {
      crud.create({ ...formData, id: Date.now(), patientId: `IP-250301-${5000 + crud.data.length}`, active: true });
      toast('Patient admitted successfully', 'success');
    } else {
      crud.update({ ...selected, ...formData });
      toast('Patient record updated', 'success');
    }
    close();
  };

  const handleDischarge = async () => {
    await new Promise((r) => setTimeout(r, 600));
    crud.patchField(selected.id, { status: 'DISCHARGED', dischargeDate: new Date().toISOString() });
    toast(`${selected.firstName} ${selected.lastName} discharged successfully`, 'success');
    close();
  };

  const handleDelete = async () => {
    await new Promise((r) => setTimeout(r, 600));
    crud.deactivate(selected.id);
    toast('Record removed', 'info');
    close();
  };

  const activeCount = crud.data.filter((p) => p.status === 'ACTIVE' && p.active).length;

  return (
    <div className="animate-fadeIn">
      <DataHeader
        title="🏥 In-Patients"
        subtitle={`${paged.total} records · ${activeCount} currently admitted`}
        search={paged.search}
        onSearch={paged.onSearch}
        searchPlaceholder="Search by name or ID…"
        filterValue={paged.filter}
        onFilter={paged.onFilter}
        filterOptions={STATUS_OPTS}
        filterLabel="All Status"
        actions={
          <button className="btn btn-primary" onClick={() => open('add')}>+ Admit Patient</button>
        }
      />

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Patient</th><th>ID</th><th>Department</th>
                <th>Admitted</th><th>Room</th><th>Diagnosis</th><th>Status</th><th>Actions</th>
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
                        <div className="text-xs text-muted">{formatBloodGroup(p.bloodGroup)}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="font-mono text-xs text-teal">{p.patientId}</span></td>
                  <td><span style={{ fontSize: 12 }}>{DEPT_META[p.department]?.icon} {p.department?.replace(/_/g, ' ')}</span></td>
                  <td className="text-sm text-muted">{formatDate(p.admissionDate)}</td>
                  <td className="text-sm">{p.roomNumber}</td>
                  <td className="text-sm" style={{ maxWidth: 140, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {p.primaryDiagnosis}
                  </td>
                  <td><Badge value={p.status} /></td>
                  <td onClick={(e) => e.stopPropagation()}>
                    <div className="flex gap-2">
                      <button className="btn btn-sm btn-outline" onClick={() => open('edit', p)}>✏️</button>
                      {p.status === 'ACTIVE' && (
                        <button className="btn btn-sm btn-success" onClick={() => open('discharge', p)}>
                          🏠 Discharge
                        </button>
                      )}
                      <button className="btn btn-sm btn-danger" onClick={() => open('delete', p)}>🗑️</button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan={8}><EmptyState icon="🏥" title="No patients found" /></td></tr>
              )}
            </tbody>
          </table>
        </div>
        <Pagination page={paged.page} totalPages={paged.totalPages} onChange={paged.setPage} />
      </div>

      {/* ── Modals ── */}
      {(modal === 'add' || modal === 'edit') && (
        <FormModal
          title={modal === 'add' ? '🏥 Admit In-Patient' : '✏️ Edit Patient Record'}
          size="lg"
          FormComponent={PatientForm}
          formProps={{ type: 'IN', initial: modal === 'edit' ? selected : undefined }}
          onSave={handleSave}
          onClose={close}
        />
      )}
      {modal === 'view' && selected && (
        <ProfileModal person={selected} type="inPatient" onClose={close} onEdit={(p) => open('edit', p)} />
      )}
      {modal === 'discharge' && selected && (
        <ConfirmModal
          icon="🏠"
          title="Discharge Patient?"
          message={<>Discharge <strong>{selected.firstName} {selected.lastName}</strong>? The discharge time will be set to now.</>}
          confirmLabel="✅ Confirm Discharge"
          confirmClass="btn-primary"
          onConfirm={handleDischarge}
          onClose={close}
        />
      )}
      {modal === 'delete' && selected && (
        <ConfirmModal
          icon="🗑️"
          title="Remove Record?"
          message={<>Remove <strong>{selected.firstName} {selected.lastName}</strong> from active records?</>}
          onConfirm={handleDelete}
          onClose={close}
        />
      )}
    </div>
  );
}
