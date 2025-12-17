import React, { useState } from 'react';
import './App.css';

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8080";

function App() {
  const [userId, setUserId] = useState('');
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  const fetchData = async () => {
    try {
      setError('');
      setData(null);
      const response = await fetch(`${API_BASE_URL}/users/${userId}`);
      if (!response.ok) throw new Error('User not found or Server Error');
      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Microservices Dashboard</h1>
      <div style={{ marginBottom: '20px' }}>
        <input 
          type="number" 
          placeholder="Enter User ID (1 or 2)" 
          value={userId} 
          onChange={(e) => setUserId(e.target.value)}
          style={{ padding: '10px', marginRight: '10px' }}
        />
        <button onClick={fetchData} style={{ padding: '10px 20px' }}>Get User Details</button>
      </div>

      {error && <h3 style={{ color: 'red' }}>{error}</h3>}

      {data && (
        <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px' }}>
          <h2>User: {data.user.name}</h2>
          <p>Email: {data.user.email}</p>
          
          <h3>Orders</h3>
          {data.orders.length === 0 ? <p>No orders found.</p> : (
            <ul>
              {data.orders.map((order, index) => (
                <li key={index}>
                  {order.product} - ${order.price}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
