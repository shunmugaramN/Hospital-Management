import React, { useState } from 'react';
import FormField from './FormField';
import { DEPARTMENTS, EMPLOYEE_TYPES, GENDERS } from '../../constants/departments';
import { validateEmployeeForm } from '../../utils/validators';

const EMPTY = {
  firstName: '', lastName: '', email: '', phone: '',
  gender: '', dateOfBirth: '', department: '', designation: '',
  employeeType: '', salary: '', emergencyContact: '', address: '',
};

export default function EmployeeForm({ initial, onSubmit, loading }) {
  const [form, setForm]     = useState(initial ?? EMPTY);
  const [errors, setErrors] = useState({});

  const handleChange = (name, value) => {
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: '' }));
  };

  const handleSubmit = () => {
    const errs = validateEmployeeForm(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSubmit(form);
  };

  const F = (props) => (
    <FormField {...props} value={form[props.name] ?? ''} onChange={handleChange} error={errors[props.name]} />
  );

  const DEPT_OPT   = DEPARTMENTS.map((d) => ({ value: d, label: d.replace(/_/g, ' ') }));
  const TYPE_OPT   = EMPLOYEE_TYPES.map((t) => ({ value: t, label: t.replace(/_/g, ' ') }));
  const GENDER_OPT = GENDERS.map((g) => ({ value: g, label: g }));

  return (
    <div>
      <div className="form-grid">
        <F name="firstName"       label="First Name"   required />
        <F name="lastName"        label="Last Name"    required />
        <F name="email"           label="Email"        required type="email" />
        <F name="phone"           label="Phone"        required />
        <F name="gender"          label="Gender"       required type="select" options={GENDER_OPT} />
        <F name="dateOfBirth"     label="Date of Birth" type="date" />
        <F name="department"      label="Department"   required type="select" options={DEPT_OPT} />
        <F name="designation"     label="Designation"  required placeholder="e.g. HR Manager" />
        <F name="employeeType"    label="Employee Type" required type="select" options={TYPE_OPT} />
        <F name="salary"          label="Salary (₹)"   type="number" placeholder="30000" />
        <F name="emergencyContact" label="Emergency Contact" placeholder="+91 XXXXX XXXXX" />
        <F name="address"         label="Address"      type="textarea" rows={2} full />
      </div>

      <div className="modal-footer" style={{ padding: '20px 0 0', border: 'none' }}>
        <button className="btn btn-primary" onClick={handleSubmit} disabled={loading} style={{ minWidth: 160 }}>
          {loading ? '⏳ Saving…' : initial ? '✅ Update Employee' : '✅ Add Employee'}
        </button>
      </div>
    </div>
  );
}
