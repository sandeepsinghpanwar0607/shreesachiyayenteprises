import axios from 'axios';
const api = axios.create({
  baseURL: 'https://sse-backend1.onrender.com/api'
});
api.interceptors.request.use(c => { const t = localStorage.getItem('sse_token'); if (t) c.headers.Authorization = 'Bearer ' + t; return c; });
api.interceptors.response.use(r => r, e => {
  if (e.response?.status === 401 && e.config.url.startsWith('/admin')) { localStorage.removeItem('sse_token'); window.location.href = '/admin/login'; }
  return Promise.reject(e);
});
export const errMsg = e => e.response?.data?.message || (e.response?.status === 409 ? 'Conflict' : 'Something went wrong. Please try again.');
export default api;
