import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Upload from './pages/Upload';
import Auction from './pages/Auction';

function App() {
  return (
    <BrowserRouter>
      <div className="navbar">
        <Link to="/" className="logo">♻️ ReLoop</Link>
        <div className="links">
          <Link to="/">Home</Link>
          <Link to="/upload">Sell Item</Link>
          <Link to="/login">Login</Link>
          <Link to="/register" className="btn-green">Register</Link>
        </div>
      </div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/auction/:id" element={<Auction />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;