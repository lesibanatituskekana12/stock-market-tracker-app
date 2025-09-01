import { useState } from 'react';
import { api } from '../utils/api';
import StockChart from '../components/StockChart';

export default function ChartPage() {
  const [symbol, setSymbol] = useState('');
  const [stock, setStock] = useState(null);

  const fetchStock = async () => {
    const res = await api.get(`/stocks?symbol=${symbol}`);
    setStock(res.data);
  };

  return (
    <div>
      <h2>Stock Market Chart</h2>
      <input value={symbol} onChange={(e) => setSymbol(e.target.value)} placeholder="Enter stock symbol" />
      <button onClick={fetchStock}>Get Data</button>
      <StockChart stock={stock} />
    </div>
  );
}
