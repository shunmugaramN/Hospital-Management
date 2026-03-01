import axios from 'axios';

// ─── Axios Base Instance ─────────────────────────────────────────────────────
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8080/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

// Attach Authorization header if token exists
api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('hms_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Uniform error handling
api.interceptors.response.use(
  (res) => res.data,
  (err) => {
    const msg =
      err.response?.data?.message ||
      err.response?.data?.error ||
      err.message ||
      'Network error';
    return Promise.reject(new Error(msg));
  }
);

// ─── Helpers ─────────────────────────────────────────────────────────────────
const buildParams = ({ page = 0, size = 20, sortBy = 'id', sortDir = 'asc' } = {}) =>
  ({ page, size, sortBy, sortDir });

// ─── Auth ─────────────────────────────────────────────────────────────────────
export const authService = {
  login:  (credentials) => api.post('/auth/login', credentials),
  logout: ()            => api.post('/auth/logout'),
};

// ─── Doctors ─────────────────────────────────────────────────────────────────
export const doctorService = {
  getAll:      (params)  => api.get('/doctors', { params: buildParams(params) }),
  getById:     (id)      => api.get(`/doctors/${id}`),
  getByCode:   (code)    => api.get(`/doctors/code/${code}`),
  getByDept:   (dept)    => api.get(`/doctors/department/${dept}`),
  search:      (q)       => api.get('/doctors/search', { params: { q } }),
  create:      (data)    => api.post('/doctors', data),
  update:      (id, data)=> api.put(`/doctors/${id}`, data),
  delete:      (id)      => api.delete(`/doctors/${id}`),
};

// ─── Nurses ──────────────────────────────────────────────────────────────────
export const nurseService = {
  getAll:      (params)  => api.get('/nurses', { params: buildParams(params) }),
  getById:     (id)      => api.get(`/nurses/${id}`),
  getByCode:   (code)    => api.get(`/nurses/code/${code}`),
  getByDept:   (dept)    => api.get(`/nurses/department/${dept}`),
  search:      (q)       => api.get('/nurses/search', { params: { q } }),
  create:      (data)    => api.post('/nurses', data),
  update:      (id, data)=> api.put(`/nurses/${id}`, data),
  delete:      (id)      => api.delete(`/nurses/${id}`),
};

// ─── Employees ───────────────────────────────────────────────────────────────
export const employeeService = {
  getAll:      (params)  => api.get('/employees', { params: buildParams(params) }),
  getById:     (id)      => api.get(`/employees/${id}`),
  getByCode:   (code)    => api.get(`/employees/code/${code}`),
  getByDept:   (dept)    => api.get(`/employees/department/${dept}`),
  search:      (q)       => api.get('/employees/search', { params: { q } }),
  create:      (data)    => api.post('/employees', data),
  update:      (id, data)=> api.put(`/employees/${id}`, data),
  delete:      (id)      => api.delete(`/employees/${id}`),
};

// ─── In-Patients ─────────────────────────────────────────────────────────────
export const inPatientService = {
  getAll:      (params)  => api.get('/in-patients', { params: buildParams(params) }),
  getById:     (id)      => api.get(`/in-patients/${id}`),
  getByCode:   (code)    => api.get(`/in-patients/code/${code}`),
  getByStatus: (status)  => api.get(`/in-patients/status/${status}`),
  getByDoctor: (docId)   => api.get(`/in-patients/doctor/${docId}`),
  search:      (q)       => api.get('/in-patients/search', { params: { q } }),
  create:      (data)    => api.post('/in-patients', data),
  update:      (id, data)=> api.put(`/in-patients/${id}`, data),
  discharge:   (id)      => api.patch(`/in-patients/${id}/discharge`),
  delete:      (id)      => api.delete(`/in-patients/${id}`),
};

// ─── Out-Patients ─────────────────────────────────────────────────────────────
export const outPatientService = {
  getAll:      (params)  => api.get('/out-patients', { params: buildParams(params) }),
  getById:     (id)      => api.get(`/out-patients/${id}`),
  getByCode:   (code)    => api.get(`/out-patients/code/${code}`),
  getByStatus: (status)  => api.get(`/out-patients/status/${status}`),
  getByDoctor: (docId)   => api.get(`/out-patients/doctor/${docId}`),
  search:      (q)       => api.get('/out-patients/search', { params: { q } }),
  create:      (data)    => api.post('/out-patients', data),
  update:      (id, data)=> api.put(`/out-patients/${id}`, data),
  delete:      (id)      => api.delete(`/out-patients/${id}`),
};

export default api;
