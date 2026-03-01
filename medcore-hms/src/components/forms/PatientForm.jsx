import React, { useState } from 'react';
import FormField from './FormField';
import {
  DEPARTMENTS, GENDERS, BLOOD_GROUPS,
  PATIENT_STATUSES_IP, PATIENT_STATUSES_OP,
} from '../../constants/departments';
import { validatePatientForm } from '../../utils/validators';

const EMPTY_BASE = {
  firstName: '', lastName: '', email: '', phone: '',
  gender: '', dateOfBirth: '', bloodGroup: '', department: '',
  insuranceProvider: '', notes: '',
};
const EMPTY_IP = { ...EMPTY_BASE, admissionDate: '', roomNumber: '', wardNumber: '', bedNumber: '', primaryDiagnosis: '', status: 'ACTIVE' };
const EMPTY_OP = { ...EMPTY_BASE, appointmentDate: '', reasonForVisit: '', status: 'SCHEDULED', doctorId: '' };

/**
 * PatientForm — shared form for In-Patient (type="IN") & Out-Patient (type="OUT").
 */
export default function PatientForm({ type = 'IN', initial, onSubmit, loading }) {
  const isIP            = type === 'IN';
  const [form, setForm] = useState(initial ?? (isIP ? EMPTY_IP : EMPTY_OP));
  const [errors, setErrors] = useState({});

  const handleChange = (name, value) => {
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: '' }));
  };

  const handleSubmit = () => {
    const errs = validatePatientForm(form, type);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSubmit(form);
  };

  const F = (props) => (
    <FormField {...props} value={form[props.name] ?? ''} onChange={handleChange} error={errors[props.name]} />
  );

  const DEPT_OPT   = DEPARTMENTS.map((d) => ({ value: d, label: d.replace(/_/g, ' ') }));
  const GENDER_OPT = GENDERS.map((g) => ({ value: g, label: g }));
  const STATUS_OPT = (isIP ? PATIENT_STATUSES_IP : PATIENT_STATUSES_OP).map((s) => ({ value: s, label: s }));

  return (
    <div>
      <div className="form-grid">
        {/* ── Personal Info ── */}
        <F name="firstName"  label="First Name"    required />
        <F name="lastName"   label="Last Name"     required />
        <F name="email"      label="Email Address" required type="email" />
        <F name="phone"      label="Phone Number"  required />
        <F name="gender"     label="Gender"        required type="select" options={GENDER_OPT} />
        <F name="dateOfBirth" label="Date of Birth" type="date" />
        <F name="bloodGroup" label="Blood Group"   type="select" options={BLOOD_GROUPS} />
        <F name="department" label="Department"    required type="select" options={DEPT_OPT} />

        {/* ── Type-specific fields ── */}
        {isIP ? (
          <>
            <F name="admissionDate"    label="Admission Date & Time" required type="datetime-local" />
            <F name="roomNumber"       label="Room Number"           placeholder="R-101" />
            <F name="wardNumber"       label="Ward Number"           placeholder="W-02" />
            <F name="bedNumber"        label="Bed Number"            placeholder="B-05" />
            <F name="primaryDiagnosis" label="Primary Diagnosis"     placeholder="e.g. Acute MI" />
            <F name="status"           label="Status"                type="select" options={STATUS_OPT} />
          </>
        ) : (
          <>
            <F name="appointmentDate" label="Appointment Date & Time" required type="datetime-local" />
            <F name="reasonForVisit"  label="Reason for Visit"        placeholder="Brief description…" />
            <F name="status"          label="Status"                  type="select" options={STATUS_OPT} />
          </>
        )}

        <F name="insuranceProvider" label="Insurance Provider" placeholder="e.g. Star Health" />
        <F name="notes" label="Clinical Notes" type="textarea" rows={2} full />
      </div>

      <div className="modal-footer" style={{ padding: '20px 0 0', border: 'none' }}>
        <button className="btn btn-primary" onClick={handleSubmit} disabled={loading} style={{ minWidth: 180 }}>
          {loading
            ? '⏳ Saving…'
            : initial
            ? '✅ Update Record'
            : isIP
            ? '🏥 Admit Patient'
            : '📋 Register Patient'}
        </button>
      </div>
    </div>
  );
}
