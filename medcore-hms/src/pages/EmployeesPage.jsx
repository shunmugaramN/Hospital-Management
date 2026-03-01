import React, { useState } from 'react';
import { DataHeader, Pagination, EmptyState } from '../components/common';
import Avatar  from '../components/common/Avatar';
import Badge   from '../components/common/Badge';
import { FormModal, ProfileModal, ConfirmModal } from '../components/modals';
import EmployeeForm from '../components/forms/EmployeeForm';
import { useToast }    from '../context/ToastContext';
import { useCrudData } from '../hooks/useCrudData';
import { usePagedData } from '../hooks/usePagedData';
import { MOCK_EMPLOYEES } from '../data/mockData';
import { DEPT_META } from '../constants/departments';
import { formatCurrency } from '../utils/formatters';
import '../styles/components.css';

const PAGE_SIZE = 8;

const matchFn = (e, s, _dept) =>
  e.active !== false &&
  (!s || `${e.firstName} ${e.lastName} ${e.designation} ${e.employeeId ?? ''}`.toLowerCase().includes(s));

export default function EmployeesPage() {
  const toast = useToast();
  const crud  = useCrudData(MOCK_EMPLOYEES);
  const paged = usePagedData(crud.data, matchFn, PAGE_SIZE);

  const [modal, setModal]       = useState(null);
  const [selected, setSelected] = useState(null);

  const open  = (type, item = null) => { setModal(type); setSelected(item); };
  const close = () => { setModal(null); setSelected(null); };

  const handleSave = async (formData) => {
    await new Promise((r) => setTimeout(r, 700));
    if (modal === 'add') {
      crud.create({ ...formData, id: Date.now(), employeeId: `EMP-25-${3000 + crud.data.length}`, active: true });
      toast('Employee added successfully', 'success');
    } else {
      crud.update({ ...selected, ...formData });
      toast('Employee updated successfully', 'success');
    }
    close();
  };

  const handleDelete = async () => {
    await new Promise((r) => setTimeout(r, 600));
    crud.deactivate(selected.id);
    toast('Employee deactivated', 'info');
    close();
  };

  return (
    <div className="animate-fadeIn">
      <DataHeader
        title="🧑‍💼 All Staff"
        subtitle={`${paged.total} active employees`}
        search={paged.search}
        onSearch={paged.onSearch}
        searchPlaceholder="Search by name, designation, ID…"
        actions={
          <button className="btn btn-primary" onClick={() => open('add')}>+ Add Employee</button>
        }
      />

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Employee</th><th>ID</th><th>Department</th>
                <th>Designation</th><th>Type</th><th>Salary</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paged.paged.length ? paged.paged.map((emp) => (
                <tr key={emp.id} onClick={() => open('view', emp)}>
                  <td>
                    <div className="flex items-center gap-2">
                      <Avatar first={emp.firstName} last={emp.lastName} />
                      <div>
                        <div style={{ fontWeight: 500 }}>{emp.firstName} {emp.lastName}</div>
                        <div className="text-xs text-muted">{emp.email}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="font-mono text-xs text-teal">{emp.employeeId}</span></td>
                  <td><span style={{ fontSize: 12 }}>{DEPT_META[emp.department]?.icon} {emp.department?.replace(/_/g, ' ')}</span></td>
                  <td className="text-sm">{emp.designation}</td>
                  <td><Badge value={emp.employeeType} small /></td>
                  <td className="text-sm">{formatCurrency(emp.salary)}</td>
                  <td onClick={(e) => e.stopPropagation()}>
                    <div className="flex gap-2">
                      <button className="btn btn-sm btn-outline" onClick={() => open('edit', emp)}>✏️</button>
                      <button className="btn btn-sm btn-danger"  onClick={() => open('delete', emp)}>🗑️</button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan={7}><EmptyState icon="🧑‍💼" title="No staff records found" /></td></tr>
              )}
            </tbody>
          </table>
        </div>
        <Pagination page={paged.page} totalPages={paged.totalPages} onChange={paged.setPage} />
      </div>

      {(modal === 'add' || modal === 'edit') && (
        <FormModal
          title={modal === 'add' ? '👤 Add Employee' : '✏️ Edit Employee'}
          FormComponent={EmployeeForm}
          formProps={{ initial: modal === 'edit' ? selected : undefined }}
          onSave={handleSave}
          onClose={close}
        />
      )}
      {modal === 'view'   && selected && <ProfileModal person={selected} type="employee" onClose={close} onEdit={(e) => open('edit', e)} />}
      {modal === 'delete' && selected && <ConfirmModal icon="🗑️" title="Deactivate Employee?" message={<>Deactivate <strong>{selected.firstName} {selected.lastName}</strong>?</>} onConfirm={handleDelete} onClose={close} />}
    </div>
  );
}
