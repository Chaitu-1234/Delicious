import React from 'react';
import { createRoot } from 'react-dom/client';
import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000/api/v1' });

function App() {
  const [stats, setStats] = React.useState(null);
  React.useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) api.get('/admin/dashboard', { headers: { Authorization: `Bearer ${token}` } }).then((r) => setStats(r.data));
  }, []);
  return <div style={{fontFamily:'Inter',padding:20,background:'linear-gradient(135deg,#6f4bff22,#9f7aea22)',minHeight:'100vh'}}><h1>TruVii Admin</h1><p>Manage vendors, riders, refunds, commission.</p><pre>{JSON.stringify(stats,null,2)}</pre></div>;
}
createRoot(document.getElementById('root')).render(<App />);
