const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');
const academyRoutes = require('./routes/academyRoutes');

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

app.use('/api/academy', academyRoutes);

app.get('/', (req, res) => {
    res.send('PrepMaster Academy Backend is Running!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://127.0.0.1:${PORT}`);
});
