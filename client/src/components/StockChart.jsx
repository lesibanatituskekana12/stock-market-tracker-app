import { Line } from 'react-chartjs-2';
import { Chart as ChartJS } from 'chart.js/auto';

export default function StockChart({ stock }) {
  if (!stock || !stock.prices) return <p>No data</p>;

  const data = {
    labels: stock.prices.map(p => p.date),
    datasets: [
      {
        label: `${stock.symbol} Closing Prices`,
        data: stock.prices.map(p => p.close),
        borderColor: 'blue',
        backgroundColor: 'rgba(0,0,255,0.1)'
      }
    ]
  };

  return <Line data={data} />;
}
