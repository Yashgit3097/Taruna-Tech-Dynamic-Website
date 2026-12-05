const isLocalhost =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

const localBaseUrl = import.meta.env.VITE_LOCAL_API_BASE_URL || 'http://localhost:5000';
const prodBaseUrl =
  import.meta.env.VITE_API_BASE_URL ||
  (typeof window !== 'undefined' ? window.location.origin : '');

const rawBaseUrl = isLocalhost ? localBaseUrl : prodBaseUrl;

export const env = {
  isLocalhost,
  apiBaseUrl: rawBaseUrl.replace(/\/+$/, ''),
};
