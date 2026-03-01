// ─── Shared Validation Rules ──────────────────────────────────────────────────

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export const isPhone = (v) =>
  /^\+?[0-9]{10,15}$/.test((v || '').replace(/\s/g, ''));

export const validateDoctorForm = (form) => {
  const e = {};
  if (!form.firstName?.trim())         e.firstName = 'First name is required';
  else if (form.firstName.length < 2)  e.firstName = 'Minimum 2 characters';
  if (!form.lastName?.trim())          e.lastName  = 'Last name is required';
  if (!form.email?.trim())             e.email     = 'Email is required';
  else if (!isEmail(form.email))       e.email     = 'Invalid email format';
  if (!form.phone?.trim())             e.phone     = 'Phone is required';
  else if (!isPhone(form.phone))       e.phone     = 'Invalid phone number';
  if (!form.gender)                    e.gender    = 'Gender is required';
  if (!form.department)                e.department = 'Department is required';
  if (!form.specialization?.trim())    e.specialization = 'Specialization is required';
  if (!form.licenseNumber?.trim())     e.licenseNumber = 'License number is required';
  if (!form.employeeType)              e.employeeType = 'Employee type is required';
  if (form.yearsOfExperience !== '' && (form.yearsOfExperience < 0 || form.yearsOfExperience > 60))
    e.yearsOfExperience = '0–60 years only';
  if (form.consultationFee !== '' && form.consultationFee < 0)
    e.consultationFee = 'Cannot be negative';
  return e;
};

export const validateNurseForm = (form) => {
  const e = {};
  if (!form.firstName?.trim())      e.firstName     = 'Required';
  if (!form.lastName?.trim())       e.lastName      = 'Required';
  if (!form.email?.trim() || !isEmail(form.email)) e.email = 'Valid email required';
  if (!form.phone?.trim() || !isPhone(form.phone)) e.phone = 'Valid phone required';
  if (!form.gender)                 e.gender        = 'Required';
  if (!form.department)             e.department    = 'Required';
  if (!form.specialization)         e.specialization= 'Required';
  if (!form.licenseNumber?.trim())  e.licenseNumber = 'Required';
  if (!form.employeeType)           e.employeeType  = 'Required';
  return e;
};

export const validateEmployeeForm = (form) => {
  const e = {};
  if (!form.firstName?.trim())    e.firstName   = 'Required';
  if (!form.lastName?.trim())     e.lastName    = 'Required';
  if (!form.email?.trim() || !isEmail(form.email)) e.email = 'Valid email required';
  if (!form.phone?.trim())        e.phone       = 'Required';
  if (!form.gender)               e.gender      = 'Required';
  if (!form.department)           e.department  = 'Required';
  if (!form.designation?.trim())  e.designation = 'Required';
  if (!form.employeeType)         e.employeeType= 'Required';
  return e;
};

export const validatePatientForm = (form, type) => {
  const e = {};
  if (!form.firstName?.trim())    e.firstName  = 'Required';
  if (!form.lastName?.trim())     e.lastName   = 'Required';
  if (!form.email?.trim() || !isEmail(form.email)) e.email = 'Valid email required';
  if (!form.phone?.trim() || !isPhone(form.phone)) e.phone = 'Valid phone required';
  if (!form.gender)               e.gender     = 'Required';
  if (!form.department)           e.department = 'Required';
  if (type === 'IN'  && !form.admissionDate)   e.admissionDate   = 'Required';
  if (type === 'OUT' && !form.appointmentDate) e.appointmentDate = 'Required';
  return e;
};

export const validateLogin = (form) => {
  const e = {};
  if (!form.username?.trim()) e.username = 'Username is required';
  if (!form.password)         e.password = 'Password is required';
  else if (form.password.length < 4) e.password = 'Minimum 4 characters';
  return e;
};
