import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
function Auction() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [bids, setBids] = useState([]);
  const [amount, setAmount] = useState('');
  const load = () => {
    axios.get(`http://localhost:5000/api/items/${id}`).then(res => setItem(res.data));
    axios.get(`http://localhost:5000/api/bids/item/${id}`).then(res => setBids(res.data));
  };
  useEffect(() => { load(); }, []);
  const placeBid = async () => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) return alert('Login first');
    try {
      await axios.post('http://localhost:5000/api/bids/place', { itemId: id, bidderId: user.id, amount: Number(amount) });
      alert('Bid Placed!');
      load();
    } catch (err) { alert(err.response.data.error); }
  };
  if (!item) return <p style={{ padding: '20px' }}>Loading...</p>;
  return (
    <div style={{ maxWidth: '900px', margin: '30px auto', padding: '20px', background: 'white', borderRadius: '20px', display: 'flex', gap: '25px', flexWrap: 'wrap' }}>
      <img src={item.image} style={{ width: '350px', height: '280px', objectFit: 'cover', borderRadius: '15px' }} />
      <div style={{ flex: 1 }}>
        <span className="badge">{item.category} • {item.condition}</span>
        <h2 style={{ marginTop: '10px' }}>{item.title}</h2>
        <p style={{ marginTop: '10px' }}>AI Price: <b>Rs. {item.aiPrice}</b></p>
        <p style={{ fontSize: '22px', marginTop: '5px', color: '#16a34a' }}>Highest Bid: <b>Rs. {item.highestBid}</b></p>
        <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
          <input placeholder="Your Bid Amount" type="number" value={amount} onChange={e => setAmount(e.target.value)} style={{ padding: '12px', borderRadius: '10px', border: '1px solid #ddd', flex: 1 }} />
          <button onClick={placeBid} style={{ padding: '12px 20px', background: '#111827', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer' }}>Place Bid</button>
        </div>
        <h3 style={{ marginTop: '20px' }}>All Bids</h3>
        {bids.length === 0 ? <p>No bids yet</p> : bids.map(b => <p key={b._id} style={{ padding: '8px', background: '#f6f7fb', marginTop: '5px', borderRadius: '8px' }}>{b.bidder?.name} - Rs. {b.amount}</p>)}
      </div>
    </div>
  );
}
export default Auction;