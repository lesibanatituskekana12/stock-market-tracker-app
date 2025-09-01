const axios = require('axios');

exports.getStockData = async (req, res) => {
  try {
    const { symbol } = req.query;
    if (!symbol) return res.status(400).json({ message: 'Stock symbol is required' });

    // Example: Alpha Vantage API (replace with your key)
    // const apiKey = process.env.ALPHA_VANTAGE_KEY;
    // const response = await axios.get(`https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${symbol}&apikey=${apiKey}`);

    // Placeholder response
    res.json({
      symbol,
      prices: [
        { date: '2025-08-25', close: 150 },
        { date: '2025-08-26', close: 152 },
        { date: '2025-08-27', close: 148 }
      ]
    });
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
};
