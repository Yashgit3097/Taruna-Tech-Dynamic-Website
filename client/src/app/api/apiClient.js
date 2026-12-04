const TOKEN_KEY = 'taruna_admin_token';

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

async function request(path, options = {}) {
  const token = getToken();
  const headers = { ...(options.headers || {}) };
  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(path, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401 && token) {
      clearToken();
    }
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  // Public
  getContent: () => request('/api/content'),
  submitConsultation: (payload) =>
    request('/api/consultations', { method: 'POST', body: JSON.stringify(payload) }),
  submitDemoRequest: (payload) =>
    request('/api/demo-requests', { method: 'POST', body: JSON.stringify(payload) }),

  // Auth
  login: (username, password) =>
    request('/api/auth/login', { method: 'POST', body: JSON.stringify({ username, password }) }),
  me: () => request('/api/auth/me'),
  changePassword: (currentPassword, newPassword) =>
    request('/api/auth/change-password', {
      method: 'POST',
      body: JSON.stringify({ currentPassword, newPassword }),
    }),

  // Admin
  uploadFile: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return request('/api/admin/upload', { method: 'POST', body: formData });
  },
  updateSettings: (payload) =>
    request('/api/admin/settings', { method: 'PUT', body: JSON.stringify(payload) }),
  createItem: (resource, payload) =>
    request(`/api/admin/${resource}`, { method: 'POST', body: JSON.stringify(payload) }),
  updateItem: (resource, id, payload) =>
    request(`/api/admin/${resource}/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteItem: (resource, id) =>
    request(`/api/admin/${resource}/${id}`, { method: 'DELETE' }),
  getConsultations: () => request('/api/admin/consultations'),
  updateConsultationStatus: (id, status) =>
    request(`/api/admin/consultations/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  deleteConsultation: (id) =>
    request(`/api/admin/consultations/${id}`, { method: 'DELETE' }),
  getDemoRequests: () => request('/api/admin/demo-requests'),
  updateDemoRequestStatus: (id, status) =>
    request(`/api/admin/demo-requests/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  deleteDemoRequest: (id) =>
    request(`/api/admin/demo-requests/${id}`, { method: 'DELETE' }),
};
