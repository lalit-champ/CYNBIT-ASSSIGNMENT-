require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const routes = require('./routes/authRoutes');

app.use(cors());
app.use(express.json());
app.use('/api', routes);

app.listen(3000, () => console.log('Server running on port 3000'));
