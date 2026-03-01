import React from 'react';
import Modal from './Modal';
import Avatar from '../common/Avatar';
import Badge  from '../common/Badge';
import { formatDate, formatDateTime, formatBloodGroup, formatCurrency, getAvatarColor } from '../../utils/formatters';

/** Map record type → ID field name */
const ID_FIELD = {
  doctor:     'doctorId',
  nurse:      'nurseId',
  employee:   'employeeId',
  inPatient:  'patientId',
  outPatient: 'patientId',
};

/** Build info rows from any person object */
function buildRows(person, type) {
  const rows = [];
  const add  = (label, value) => value && rows.push({ label, value });

  add('Email',          person.email);
  add('Phone',          person.phone);
  add('Gender',         person.gender);
  add('Date of Birth',  formatDate(person.dateOfBirth));
  add('Blood Group',    person.bloodGroup ? formatBloodGroup(person.bloodGroup) : null);
  add('Department',     person.department?.replace(/_/g, ' '));
  add('Specialization', person.specialization);
  add('Designation',    person.designation);
  add('License No.',    person.licenseNumber);
  add('Experience',     person.yearsOfExperience ? `${person.yearsOfExperience} years` : null);
  add('Qualification',  person.qualification);
  add('Employee Type',  person.employeeType);
  add('Shift',          person.shiftTiming);
  add('Joined',         formatDate(person.joiningDate));
  add('Salary',         formatCurrency(person.salary));
  add('Consult. Fee',   formatCurrency(person.consultationFee));
  add('Room',           person.roomNumber);
  add('Ward / Bed',     person.wardNumber ? `${person.wardNumber} / ${person.bedNumber}` : null);
  add('Admitted',       formatDateTime(person.admissionDate));
  add('Discharged',     formatDateTime(person.dischargeDate));
  add('Appointment',    formatDateTime(person.appointmentDate));
  add('Diagnosis',      person.primaryDiagnosis);
  add('Reason',         person.reasonForVisit);
  add('Insurance',      person.insuranceProvider);
  add('Status',         person.status);
  add('Notes',          person.notes);

  return rows;
}

export default function ProfileModal({ person, type, onClose, onEdit }) {
  if (!person) return null;

  const idField = ID_FIELD[type] ?? 'id';
  const rows    = buildRows(person, type);

  return (
    <Modal
      title="👁 Profile Details"
      onClose={onClose}
      size="md"
      footer={
        <>
          <button className="btn btn-outline" onClick={onClose}>Close</button>
          {onEdit && (
            <button
              className="btn btn-primary"
              onClick={() => { onClose(); onEdit(person); }}
            >
              ✏️ Edit
            </button>
          )}
        </>
      }
    >
      {/* ── Hero ── */}
      <div className="profile-card-hero">
        <div
          className="profile-avatar-lg"
          style={{
            background: `linear-gradient(135deg, ${getAvatarColor(person.firstName)}, ${getAvatarColor(person.lastName)})`,
            color: 'var(--navy)',
          }}
        >
          {(person.firstName?.[0] ?? '?').toUpperCase()}
          {(person.lastName?.[0]  ?? '?').toUpperCase()}
        </div>

        <div style={{ flex: 1 }}>
          <div className="profile-name">
            {type === 'doctor' ? 'Dr. ' : ''}
            {person.firstName} {person.lastName}
          </div>
          <div className="profile-id">{person[idField]}</div>
          {person.active !== undefined && (
            <div style={{ marginTop: 8 }}>
              <Badge
                value={person.active ? 'Active' : 'Inactive'}
                className={person.active ? 'badge-green' : 'badge-gray'}
              />
            </div>
          )}
        </div>
      </div>

      {/* ── Info Grid ── */}
      <div className="info-grid">
        {rows.map(({ label, value }) => (
          <div key={label} className="info-item">
            <div className="info-label">{label}</div>
            <div className="info-value">{String(value)}</div>
          </div>
        ))}
      </div>
    </Modal>
  );
}
