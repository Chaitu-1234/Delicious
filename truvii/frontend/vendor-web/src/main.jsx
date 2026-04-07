import React from 'react';
import { createRoot } from 'react-dom/client';
import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000/api/v1' });

function App() {
  const [products, setProducts] = React.useState([]);
  const vendorId = localStorage.getItem('vendorId');
  React.useEffect(() => { if (vendorId) api.get(`/vendors/${vendorId}/products`).then((r) => setProducts(r.data)); }, [vendorId]);
  return <div style={{fontFamily:'Inter',padding:20,background:'linear-gradient(135deg,#6f4bff22,#9f7aea22)',minHeight:'100vh'}}><h1>TruVii Vendor Panel</h1><p>Inventory + order operations.</p><ul>{products.map(p => <li key={p._id}>{p.name} - ₹{p.price} / {p.unit} (Stock: {p.stock})</li>)}</ul></div>;
}
createRoot(document.getElementById('root')).render(<App />);
