const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const stockRoutes = require('./routes/stockRoutes');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/stocks', stockRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log('📈 Stock Market Tracker backend running on port', PORT));
