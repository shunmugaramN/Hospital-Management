import React, { useState } from 'react';
import FormField from './FormField';
import { DEPARTMENTS, EMPLOYEE_TYPES, GENDERS, BLOOD_GROUPS } from '../../constants/departments';
import { validateDoctorForm } from '../../utils/validators';

const EMPTY = {
  firstName: '', lastName: '', email: '', phone: '',
  gender: '', dateOfBirth: '', department: '', specialization: '',
  licenseNumber: '', yearsOfExperience: '', qualification: '',
  employeeType: '', bloodGroup: '', joiningDate: '',
  address: '', consultationFee: '',
};

export default function DoctorForm({ initial, onSubmit, loading }) {
  const [form, setForm]     = useState(initial ?? EMPTY);
  const [errors, setErrors] = useState({});

  const handleChange = (name, value) => {
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: '' }));
  };

  const handleSubmit = () => {
    const errs = validateDoctorForm(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSubmit(form);
  };

  const F = (props) => (
    <FormField {...props} value={form[props.name] ?? ''} onChange={handleChange} error={errors[props.name]} />
  );

  const DEPT_OPTS    = DEPARTMENTS.map((d) => ({ value: d, label: d.replace(/_/g, ' ') }));
  const GENDER_OPTS  = GENDERS.map((g) => ({ value: g, label: g }));
  const EMPTYPE_OPTS = EMPLOYEE_TYPES.map((t) => ({ value: t, label: t.replace(/_/g, ' ') }));

  return (
    <div>
      <div className="form-grid">
        <F name="firstName"        label="First Name"         required />
        <F name="lastName"         label="Last Name"          required />
        <F name="email"            label="Email Address"      required type="email"  placeholder="doctor@hospital.com" />
        <F name="phone"            label="Phone Number"       required placeholder="+91 98765 43210" />
        <F name="gender"           label="Gender"             required type="select" options={GENDER_OPTS} />
        <F name="dateOfBirth"      label="Date of Birth"      type="date" />
        <F name="department"       label="Department"         required type="select" options={DEPT_OPTS} />
        <F name="specialization"   label="Specialization"     required placeholder="e.g. Interventional Cardiology" />
        <F name="licenseNumber"    label="License Number"     required placeholder="MCI-2025-XXXXX" />
        <F name="yearsOfExperience" label="Years of Experience" type="number" placeholder="0" />
        <F name="qualification"    label="Qualification"      placeholder="MBBS, MD, MCh…" />
        <F name="employeeType"     label="Employee Type"      required type="select" options={EMPTYPE_OPTS} />
        <F name="bloodGroup"       label="Blood Group"        type="select" options={BLOOD_GROUPS} />
        <F name="joiningDate"      label="Joining Date"       type="date" />
        <F name="consultationFee"  label="Consultation Fee (₹)" type="number" placeholder="500" />
        <F name="address"          label="Address"            type="textarea" rows={2} full />
      </div>

      <div className="modal-footer" style={{ padding: '20px 0 0', border: 'none' }}>
        <button
          className="btn btn-primary"
          onClick={handleSubmit}
          disabled={loading}
          style={{ minWidth: 160 }}
        >
          {loading
            ? '⏳ Saving…'
            : initial
            ? '✅ Update Doctor'
            : '✅ Register Doctor'}
        </button>
      </div>
    </div>
  );
}
