import { API_BASE_URL } from './apiConfig';

const ADMIN_TOKEN_KEY = 'arch_it_admin_token';
const ADMIN_USER_KEY = 'arch_it_admin_user';

export const getAdminToken = () => {
  try {
    return localStorage.getItem(ADMIN_TOKEN_KEY);
  } catch {
    return null;
  }
};

export const getStoredAdminUser = () => {
  try {
    const raw = localStorage.getItem(ADMIN_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const setAdminSession = (token, user) => {
  localStorage.setItem(ADMIN_TOKEN_KEY, token);
  localStorage.setItem(ADMIN_USER_KEY, JSON.stringify(user));
};

export const clearAdminSession = () => {
  localStorage.removeItem(ADMIN_TOKEN_KEY);
  localStorage.removeItem(ADMIN_USER_KEY);
};

const adminRequest = async (path, options = {}) => {
  const token = getAdminToken();
  const headers = {
    Accept: 'application/json',
    ...(options.isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {})
  };

  const response = await fetch(`${API_BASE_URL}/admin${path}`, {
    method: options.method || 'GET',
    headers,
    body: options.body
  });

  const data = await response.json().catch(() => ({}));

  if (response.status === 401) {
    clearAdminSession();
  }

  if (!response.ok) {
    throw new Error(data.message || `Request failed (${response.status})`);
  }

  return data;
};

export const adminApi = {
  login: async (email, password) => {
    const res = await adminRequest('/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    if (res.token && res.user) {
      setAdminSession(res.token, res.user);
    }
    return res;
  },

  me: () => adminRequest('/me'),

  logout: async () => {
    try {
      await adminRequest('/logout', { method: 'POST' });
    } finally {
      clearAdminSession();
    }
  },

  updateAccount: async (payload) => {
    const res = await adminRequest('/account', {
      method: 'PUT',
      body: JSON.stringify(payload)
    });
    if (res.user) {
      localStorage.setItem(ADMIN_USER_KEY, JSON.stringify(res.user));
    }
    return res;
  },

  getDashboard: () => adminRequest('/dashboard'),

  getSections: () => adminRequest('/sections'),

  updateSection: (sectionKey, content, title) =>
    adminRequest(`/sections/${sectionKey}`, {
      method: 'PUT',
      body: JSON.stringify({ content, ...(title ? { title } : {}) })
    }),

  getMedia: (type) => adminRequest(`/media${type && type !== 'all' ? `?type=${type}` : ''}`),

  uploadMediaFile: (file, title, altText) => {
    const formData = new FormData();
    formData.append('file', file);
    if (title) formData.append('title', title);
    if (altText) formData.append('alt_text', altText);
    return adminRequest('/media', {
      method: 'POST',
      body: formData,
      isFormData: true
    });
  },

  addMediaUrl: (payload) =>
    adminRequest('/media', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),

  deleteMedia: (id) =>
    adminRequest(`/media/${id}`, {
      method: 'DELETE'
    }),

  getInquiries: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return adminRequest(`/inquiries${query ? `?${query}` : ''}`);
  },

  updateInquiry: (id, payload) =>
    adminRequest(`/inquiries/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload)
    }),

  deleteInquiry: (id) =>
    adminRequest(`/inquiries/${id}`, {
      method: 'DELETE'
    }),

  getBusinessLeads: (params = {}) => {
    const query = new URLSearchParams({ all: '1', ...params }).toString();
    return adminRequest(`/business-leads?${query}`);
  },

  updateBusinessLead: (id, payload) =>
    adminRequest(`/business-leads/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload)
    }),

  deleteBusinessLead: (id) =>
    adminRequest(`/business-leads/${id}`, {
      method: 'DELETE'
    }),

  getResource: (resource) => adminRequest(`/resources/${resource}`),

  createResource: (resource, payload) =>
    adminRequest(`/resources/${resource}`, {
      method: 'POST',
      body: JSON.stringify(payload)
    }),

  updateResource: (resource, id, payload) =>
    adminRequest(`/resources/${resource}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload)
    }),

  deleteResource: (resource, id) =>
    adminRequest(`/resources/${resource}/${id}`, {
      method: 'DELETE'
    })
};
