// ─── Department Lists & Metadata ─────────────────────────────────────────────

export const DEPARTMENTS = [
  'CARDIOLOGY', 'NEUROLOGY', 'ORTHOPEDICS', 'PEDIATRICS',
  'ONCOLOGY', 'RADIOLOGY', 'EMERGENCY', 'GENERAL_SURGERY',
  'GYNECOLOGY', 'DERMATOLOGY', 'PSYCHIATRY', 'OPHTHALMOLOGY',
  'ENT', 'NEPHROLOGY', 'GASTROENTEROLOGY', 'UROLOGY',
  'PULMONOLOGY', 'ENDOCRINOLOGY', 'ANESTHESIOLOGY', 'PATHOLOGY',
  'ICU', 'ADMINISTRATION',
];

export const DEPT_META = {
  CARDIOLOGY:       { icon: '❤️',  color: '#FF6B7A' },
  NEUROLOGY:        { icon: '🧠',  color: '#9B72CF' },
  ORTHOPEDICS:      { icon: '🦴',  color: '#FFB347' },
  PEDIATRICS:       { icon: '👶',  color: '#48BB78' },
  ONCOLOGY:         { icon: '🎗️', color: '#FC8181' },
  RADIOLOGY:        { icon: '🔬',  color: '#63B3ED' },
  EMERGENCY:        { icon: '🚨',  color: '#FC8181' },
  GENERAL_SURGERY:  { icon: '🔪',  color: '#76E4F7' },
  GYNECOLOGY:       { icon: '🌸',  color: '#F687B3' },
  DERMATOLOGY:      { icon: '🌿',  color: '#68D391' },
  PSYCHIATRY:       { icon: '🧘',  color: '#9F7AEA' },
  OPHTHALMOLOGY:    { icon: '👁️', color: '#4FD1C5' },
  ENT:              { icon: '👂',  color: '#F6AD55' },
  NEPHROLOGY:       { icon: '🫘',  color: '#FC8181' },
  GASTROENTEROLOGY: { icon: '🫃',  color: '#68D391' },
  UROLOGY:          { icon: '💧',  color: '#63B3ED' },
  PULMONOLOGY:      { icon: '🫁',  color: '#76E4F7' },
  ENDOCRINOLOGY:    { icon: '⚗️', color: '#FBD38D' },
  ANESTHESIOLOGY:   { icon: '💉',  color: '#B794F4' },
  PATHOLOGY:        { icon: '🧪',  color: '#F6E05E' },
  ICU:              { icon: '🏥',  color: '#FC8181' },
  ADMINISTRATION:   { icon: '🏛️', color: '#CBD5E0' },
};

export const BLOOD_GROUPS = [
  { value: 'A_POSITIVE',  label: 'A+' },
  { value: 'A_NEGATIVE',  label: 'A-' },
  { value: 'B_POSITIVE',  label: 'B+' },
  { value: 'B_NEGATIVE',  label: 'B-' },
  { value: 'AB_POSITIVE', label: 'AB+' },
  { value: 'AB_NEGATIVE', label: 'AB-' },
  { value: 'O_POSITIVE',  label: 'O+' },
  { value: 'O_NEGATIVE',  label: 'O-' },
];

export const EMPLOYEE_TYPES = ['FULL_TIME', 'PART_TIME', 'CONTRACT', 'INTERN'];

export const GENDERS = ['MALE', 'FEMALE', 'OTHER'];

export const NURSE_SPECIALIZATIONS = [
  'GENERAL', 'ICU', 'NEONATAL', 'PEDIATRIC', 'SURGICAL',
  'ONCOLOGY', 'PSYCHIATRIC', 'EMERGENCY', 'GERIATRIC', 'COMMUNITY_HEALTH',
];

export const PATIENT_STATUSES_IP = ['ACTIVE', 'DISCHARGED', 'TRANSFERRED', 'DECEASED'];
export const PATIENT_STATUSES_OP = ['SCHEDULED', 'ACTIVE', 'DISCHARGED'];

export const SHIFTS = [
  { value: 'MORNING', label: '🌅 Morning' },
  { value: 'EVENING', label: '🌆 Evening' },
  { value: 'NIGHT',   label: '🌙 Night' },
];

/** CSS badge class mapped by status / employment key */
export const STATUS_BADGE = {
  ACTIVE:      'badge-green',
  DISCHARGED:  'badge-gray',
  TRANSFERRED: 'badge-amber',
  SCHEDULED:   'badge-cyan',
  DECEASED:    'badge-rose',
  FULL_TIME:   'badge-teal',
  PART_TIME:   'badge-amber',
  CONTRACT:    'badge-cyan',
  INTERN:      'badge-rose',
};

export const SHIFT_BADGE = {
  MORNING: 'badge-amber',
  EVENING: 'badge-cyan',
  NIGHT:   'badge-rose',
};
