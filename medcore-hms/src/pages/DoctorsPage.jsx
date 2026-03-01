import React, { useState } from 'react';
import { DataHeader, Pagination, EmptyState } from '../components/common';
import Avatar  from '../components/common/Avatar';
import Badge   from '../components/common/Badge';
import { FormModal, ProfileModal, ConfirmModal } from '../components/modals';
import DoctorForm from '../components/forms/DoctorForm';
import { useToast }    from '../context/ToastContext';
import { useCrudData } from '../hooks/useCrudData';
import { usePagedData } from '../hooks/usePagedData';
import { MOCK_DOCTORS } from '../data/mockData';
import { DEPARTMENTS, DEPT_META } from '../constants/departments';
import { formatCurrency } from '../utils/formatters';
import '../styles/components.css';

const PAGE_SIZE = 8;

const matchFn = (doc, s, dept) =>
  doc.active &&
  (!s    || `${doc.firstName} ${doc.lastName} ${doc.email} ${doc.specialization} ${doc.doctorId}`.toLowerCase().includes(s)) &&
  (!dept || doc.department === dept);

const DEPT_OPTS = DEPARTMENTS.map((d) => ({ value: d, label: d.replace(/_/g, ' ') }));

export default function DoctorsPage() {
  const toast  = useToast();
  const crud   = useCrudData(MOCK_DOCTORS);
  const paged  = usePagedData(crud.data, matchFn, PAGE_SIZE);

  const [modal, setModal]       = useState(null); // 'add' | 'edit' | 'view' | 'delete'
  const [selected, setSelected] = useState(null);
  const [saving, setSaving]     = useState(false);

  const open = (type, item = null) => { setModal(type); setSelected(item); };
  const close = () => { setModal(null); setSelected(null); };

  const handleSave = async (formData) => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 700));
    if (modal === 'add') {
      crud.create({ ...formData, id: Date.now(), doctorId: `DOC-25-${1000 + crud.data.length}`, active: true });
      toast('Doctor registered successfully', 'success');
    } else {
      crud.update({ ...selected, ...formData });
      toast('Doctor updated successfully', 'success');
    }
    setSaving(false);
    close();
  };

  const handleDelete = async () => {
    await new Promise((r) => setTimeout(r, 600));
    crud.deactivate(selected.id);
    toast('Doctor deactivated', 'info');
    close();
  };

  return (
    <div className="animate-fadeIn">
      <DataHeader
        title="👨‍⚕️ Doctors"
        subtitle={`${paged.total} active doctors`}
        search={paged.search}
        onSearch={paged.onSearch}
        searchPlaceholder="Search by name, ID, specialization…"
        filterValue={paged.filter}
        onFilter={paged.onFilter}
        filterOptions={DEPT_OPTS}
        filterLabel="All Departments"
        actions={
          <button className="btn btn-primary" onClick={() => open('add')}>+ Add Doctor</button>
        }
      />

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Doctor</th>
                <th>ID</th>
                <th>Department</th>
                <th>Specialization</th>
                <th>Type</th>
                <th>Exp</th>
                <th>Fee</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paged.paged.length ? (
                paged.paged.map((doc) => (
                  <tr key={doc.id} onClick={() => open('view', doc)}>
                    <td>
                      <div className="flex items-center gap-2">
                        <Avatar first={doc.firstName} last={doc.lastName} />
                        <div>
                          <div style={{ fontWeight: 500 }}>Dr. {doc.firstName} {doc.lastName}</div>
                          <div className="text-xs text-muted">{doc.email}</div>
                        </div>
                      </div>
                    </td>
                    <td><span className="font-mono text-xs text-teal">{doc.doctorId}</span></td>
                    <td>
                      <span style={{ fontSize: 12 }}>
                        {DEPT_META[doc.department]?.icon} {doc.department?.replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td className="text-sm">{doc.specialization}</td>
                    <td><Badge value={doc.employeeType} small /></td>
                    <td className="text-sm">{doc.yearsOfExperience}y</td>
                    <td className="text-sm">{formatCurrency(doc.consultationFee)}</td>
                    <td onClick={(e) => e.stopPropagation()}>
                      <div className="flex gap-2">
                        <button className="btn btn-sm btn-outline" onClick={() => open('edit', doc)}>✏️</button>
                        <button className="btn btn-sm btn-danger"  onClick={() => open('delete', doc)}>🗑️</button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8}>
                    <EmptyState icon="👨‍⚕️" title="No doctors found" desc="Try clearing your search or filters" />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <Pagination page={paged.page} totalPages={paged.totalPages} onChange={paged.setPage} />
      </div>

      {/* ── Modals ── */}
      {(modal === 'add' || modal === 'edit') && (
        <FormModal
          title={modal === 'add' ? '👨‍⚕️ Register New Doctor' : '✏️ Edit Doctor'}
          size="lg"
          FormComponent={DoctorForm}
          formProps={{ initial: modal === 'edit' ? selected : undefined }}
          onSave={handleSave}
          onClose={close}
        />
      )}

      {modal === 'view' && selected && (
        <ProfileModal
          person={selected}
          type="doctor"
          onClose={close}
          onEdit={(doc) => open('edit', doc)}
        />
      )}

      {modal === 'delete' && selected && (
        <ConfirmModal
          icon="🗑️"
          title="Deactivate Doctor?"
          message={<>Are you sure you want to deactivate <strong>Dr. {selected.firstName} {selected.lastName}</strong>? This action is reversible.</>}
          confirmLabel="Yes, Deactivate"
          onConfirm={handleDelete}
          onClose={close}
        />
      )}
    </div>
  );
}
