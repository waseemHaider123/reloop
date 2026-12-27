import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Home() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    axios.get('http://localhost:5000/api/items/live').then(res => setItems(res.data)).catch(()=>{});
  }, []);
  return (
    <div style={{ padding: '20px' }}>
      <h1>♻️ ReLoop - Sell Your Old Electronics</h1>
      <p>Upload old phone / laptop, get AI price, shops will bid live.</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {items.length === 0 ? <p>No live items yet. Be the first to upload!</p> : items.map(item => (
          <div key={item._id} style={{ border: '1px solid #ddd', padding: '15px', width: '280px', borderRadius: '10px' }}>
            <img src={item.image} alt={item.title} style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '8px' }} />
            <h3>{item.title}</h3>
            <p>Category: {item.category} | Condition: {item.condition}</p>
            <p><b>AI Price: Rs. {item.aiPrice}</b></p>
            <p style={{ color: 'green' }}><b>Highest Bid: Rs. {item.highestBid}</b></p>
            <Link to={`/auction/${item._id}`}><button style={{ padding: '10px', width: '100%', background: '#111', color: 'white', border: 'none', cursor: 'pointer' }}>View Live Auction</button></Link>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Home;