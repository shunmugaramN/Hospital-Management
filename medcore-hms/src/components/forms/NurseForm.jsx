import React, { useState } from 'react';
import FormField from './FormField';
import { DEPARTMENTS, NURSE_SPECIALIZATIONS, EMPLOYEE_TYPES, GENDERS, SHIFTS } from '../../constants/departments';
import { validateNurseForm } from '../../utils/validators';

const EMPTY = {
  firstName: '', lastName: '', email: '', phone: '',
  gender: '', dateOfBirth: '', department: '', specialization: '',
  licenseNumber: '', yearsOfExperience: '', qualification: '',
  employeeType: '', shiftTiming: '',
};

export default function NurseForm({ initial, onSubmit, loading }) {
  const [form, setForm]     = useState(initial ?? EMPTY);
  const [errors, setErrors] = useState({});

  const handleChange = (name, value) => {
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: '' }));
  };

  const handleSubmit = () => {
    const errs = validateNurseForm(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSubmit(form);
  };

  const F = (props) => (
    <FormField {...props} value={form[props.name] ?? ''} onChange={handleChange} error={errors[props.name]} />
  );

  const DEPT_OPTS  = DEPARTMENTS.map((d) => ({ value: d, label: d.replace(/_/g, ' ') }));
  const SPEC_OPTS  = NURSE_SPECIALIZATIONS.map((s) => ({ value: s, label: s.replace(/_/g, ' ') }));
  const TYPE_OPTS  = EMPLOYEE_TYPES.map((t) => ({ value: t, label: t.replace(/_/g, ' ') }));
  const GENDER_OPT = GENDERS.map((g) => ({ value: g, label: g }));

  return (
    <div>
      <div className="form-grid">
        <F name="firstName"         label="First Name"         required />
        <F name="lastName"          label="Last Name"          required />
        <F name="email"             label="Email Address"      required type="email" />
        <F name="phone"             label="Phone Number"       required />
        <F name="gender"            label="Gender"             required type="select" options={GENDER_OPT} />
        <F name="dateOfBirth"       label="Date of Birth"      type="date" />
        <F name="department"        label="Department"         required type="select" options={DEPT_OPTS} />
        <F name="specialization"    label="Specialization"     required type="select" options={SPEC_OPTS} />
        <F name="licenseNumber"     label="License Number"     required />
        <F name="yearsOfExperience" label="Years of Experience" type="number" />
        <F name="qualification"     label="Qualification"      placeholder="B.Sc Nursing, GNM…" />
        <F name="employeeType"      label="Employee Type"      required type="select" options={TYPE_OPTS} />
        <F name="shiftTiming"       label="Shift Timing"       type="select" options={SHIFTS} />
      </div>

      <div className="modal-footer" style={{ padding: '20px 0 0', border: 'none' }}>
        <button className="btn btn-primary" onClick={handleSubmit} disabled={loading} style={{ minWidth: 160 }}>
          {loading ? '⏳ Saving…' : initial ? '✅ Update Nurse' : '✅ Register Nurse'}
        </button>
      </div>
    </div>
  );
}
