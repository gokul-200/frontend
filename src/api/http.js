import axios from 'axios'
import { getToken, clearAuth } from '../context/AuthContext'

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || 'http://localhost:8080/api',
  timeout: 10000,
})

API.interceptors.request.use(config => {
  const token = getToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
}, err => Promise.reject(err))

API.interceptors.response.use(res => res, err => {
  if (err.response && err.response.status === 401) {
    // token invalid/expired -> clear auth and redirect to login
    clearAuth()
    window.location.href = '/login'
  }
  return Promise.reject(err)
})

export default API


// // src/api/http.js
// import axios from 'axios';

// const API = axios.create({
//   baseURL: '/api',          // matches @RequestMapping("/api/...") in your controllers
//   withCredentials: false,   // keep false for JWT in Authorization header
// });

// // Attach JWT token if present
// API.interceptors.request.use((config) => {
//   const token = localStorage.getItem('token');
//   if (token) config.headers.Authorization = `Bearer ${token}`;
//   return config;
// });

// // Global 401 handling (optional)
// API.interceptors.response.use(
//   (res) => res,
//   (error) => {
//     if (error?.response?.status === 401) {
//       localStorage.removeItem('token');
//       localStorage.removeItem('user');
//       // you can also redirect to /login here if you have a history object
//     }
//     return Promise.reject(error);
//   }
// );

// export default API;
