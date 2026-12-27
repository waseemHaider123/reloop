import { useState, useRef } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Upload() {
  const [form, setForm] = useState({ title: '', purchasePrice: '', age: '0', condition: 'Good Condition', startingPrice: '', image: '', description: '' });
  const [preview, setPreview] = useState('');
  const [report, setReport] = useState(null);
  const fileRef = useRef(null);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => { setForm((old) => ({ ...old, image: reader.result })); setPreview(reader.result); };
    reader.readAsDataURL(file);
  };

  const getReport = () => {
    if (!form.title) return alert('Please enter phone name!');
    if (!form.purchasePrice) return alert('Please enter purchase price!');
    if (!form.image) return alert('Please upload photo first!');

    const bought = Number(form.purchasePrice);
    const ageText = form.age === '0' ? '6 Months' : form.age === '1' ? '1 Year' : form.age === '2' ? '2 Years' : '3+ Years';

    let marketFactor = 1;
    if (form.age === '0') marketFactor = 0.88;
    if (form.age === '1') marketFactor = 0.78;
    if (form.age === '2') marketFactor = 0.65;
    if (form.age === '3') marketFactor = 0.52;

    let condFactor = 1;
    if (form.condition === 'New') condFactor = 1.0;
    if (form.condition === 'Good Condition') condFactor = 0.95;
    if (form.condition === 'Average Condition') condFactor = 0.85;
    if (form.condition === 'Rough Condition') condFactor = 0.70;

    const fairPrice = Math.round((bought * marketFactor * condFactor) / 100) * 100;
    const demandPrice = Math.round((fairPrice * 1.10) / 100) * 100;
    const shopkeeperPrice = Math.round((fairPrice * 0.85) / 100) * 100;
    const minPrice = Math.round((fairPrice * 0.92) / 100) * 100;

    setReport({ fairPrice, demandPrice, shopkeeperPrice, minPrice, ageText, bought });
    setForm((old) => ({ ...old, startingPrice: demandPrice }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    if (!token) return alert('Please Login First!');
    try {
      await axios.post('http://localhost:5000/api/items', {
        title: form.title, description: form.description || form.title, category: 'Mobile',
        condition: form.condition, startingPrice: Number(form.startingPrice), image: form.image,
        endTime: new Date(Date.now() + 24 * 60 * 60 * 1000)
      }, { headers: { Authorization: `Bearer ${token}` } });
      alert('Done! Item Posted!');
      navigate('/');
    } catch (err) { alert('Upload Failed'); }
  };

  return (
    <div style={{ maxWidth: 520, margin: '20px auto', padding: 20 }}>
      <h2>Check Your Phone Real Price ♻️</h2>
      <p>Check price here before going to shopkeeper, so he cannot cheat you.</p>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <input type="file" accept="image/*" ref={fileRef} onChange={handleImage} style={{ display: 'none' }} />
        <button type="button" onClick={() => fileRef.current.click()} style={{ background: '#eee', padding: 14, border: '1px dashed black', borderRadius: 8, fontWeight: 'bold' }}>📷 Upload Phone Photo</button>
        {preview && <img src={preview} alt="phone" style={{ width: '100%', height: 220, objectFit: 'cover', borderRadius: 8 }} />}

        <input name="title" placeholder="Phone Name? e.g. Vivo Y21" value={form.title} onChange={handleChange} required style={{ padding: 10 }} />
        <input name="purchasePrice" placeholder="Purchase Price? e.g. 41500" type="number" value={form.purchasePrice} onChange={handleChange} required style={{ padding: 10 }} />

        <label>How Much Used?</label>
        <select name="age" value={form.age} onChange={handleChange} style={{ padding: 10 }}>
          <option value="0">0 - 6 Months</option><option value="1">1 Year</option><option value="2">2 Years</option><option value="3">3+ Years</option>
        </select>

        <label>Condition?</label>
        <select name="condition" value={form.condition} onChange={handleChange} style={{ padding: 10 }}>
          <option>New</option><option>Good Condition</option><option>Average Condition</option><option>Rough Condition</option>
        </select>

        <input name="description" placeholder="Any Issue? e.g. All Ok, PTA Approved" value={form.description} onChange={handleChange} style={{ padding: 10 }} />

        <button type="button" onClick={getReport} style={{ background: '#7c3aed', color: 'white', padding: 12, border: 'none', borderRadius: 8, fontWeight: 'bold' }}>Get Real Price From AI</button>

        {report && (
          <div style={{ background: '#fff', border: '2px solid #7c3aed', padding: 15, borderRadius: 10 }}>
            <h3 style={{ margin: 0 }}>📋 AI Price Report - {form.title}</h3>
            <p style={{ fontSize: 13, color: '#666' }}>You Bought For: Rs {report.bought} | Used: {report.ageText} | Condition: {form.condition}</p>
            <div style={{ background: '#e9fbe9', padding: 10, borderRadius: 8, marginBottom: 8 }}>
              <b>🟢 Tell Shopkeeper: Rs {report.demandPrice}</b><br />
              <small>Ask this first, he will negotiate down</small>
            </div>
            <div style={{ background: '#fff3cd', padding: 10, borderRadius: 8, marginBottom: 8 }}>
              <b>🟡 Fair Price Is: Rs {report.fairPrice}</b><br />
              <small>This is real market price</small>
            </div>
            <div style={{ background: '#f8d7da', padding: 10, borderRadius: 8 }}>
              <b>🔴 Do Not Sell Below: Rs {report.minPrice}</b><br />
              <small>Shopkeeper will say {report.shopkeeperPrice}, do not accept</small>
            </div>
            <p style={{ fontSize: 12, marginTop: 10 }}>👉 Go to shopkeeper and say: <b>"I will sell for {report.demandPrice}, not less."</b></p>
          </div>
        )}

        <button type="submit" style={{ background: 'green', color: 'white', padding: 12, border: 'none', borderRadius: 8 }}>Post For Sale At This Price</button>
      </form>
    </div>
  );
}