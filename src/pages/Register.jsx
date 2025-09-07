import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();
  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    // Add API call here
    navigate('/login');
  };

  return (
    <form onSubmit={handleRegister}>
      <h2>Register</h2>
      <input name="name" placeholder="Name" value={form.name}
        onChange={handleChange} required />
      <input name="email" type="email" placeholder="Email" value={form.email}
        onChange={handleChange} required />
      <input name="password" type="password" placeholder="Password" value={form.password}
        onChange={handleChange} required />
      <button type="submit">Register</button>
    </form>
  );
}
