import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import axios from 'axios'

// Direct all outbound Axios requests to your local backend engine port
axios.defaults.baseURL = 'http://localhost:5000';

// Optional: Automatically forward your JWT Token from localStorage if it exists
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem('token'); // or whatever key your AuthContext uses
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)