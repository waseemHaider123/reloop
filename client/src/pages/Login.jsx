import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const navigate = useNavigate();
  const handle = async (e) => {
    e.preventDefault();
    const res = await axios.post('http://localhost:5000/api/auth/login', form);
    localStorage.setItem('token', res.data.token);
    localStorage.setItem('user', JSON.stringify(res.data.user));
    alert('Login Success');
    navigate('/');
  };
  return (
    <div className="form-box">
      <h2>Welcome Back 👋</h2>
      <form onSubmit={handle}>
        <input placeholder="Email" type="email" onChange={e => setForm({ ...form, email: e.target.value })} required />
        <input placeholder="Password" type="password" onChange={e => setForm({ ...form, password: e.target.value })} required />
        <button>Login</button>
      </form>
    </div>
  );
}
export default Login;