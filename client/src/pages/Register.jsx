import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'user' });
  const navigate = useNavigate();
  const handle = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/auth/register', form);
    alert('Registered Successfully! Now Login');
    navigate('/login');
  };
  return (
    <div className="form-box">
      <h2>Create Account ✨</h2>
      <form onSubmit={handle}>
        <input placeholder="Full Name" onChange={e => setForm({ ...form, name: e.target.value })} required />
        <input placeholder="Email" type="email" onChange={e => setForm({ ...form, email: e.target.value })} required />
        <input placeholder="Password" type="password" onChange={e => setForm({ ...form, password: e.target.value })} required />
        <select onChange={e => setForm({ ...form, role: e.target.value })}>
          <option value="user">Normal User - I want to sell</option>
          <option value="shop">Shopkeeper - I want to buy</option>
        </select>
        <button>Register</button>
      </form>
    </div>
  );
}
export default Register;