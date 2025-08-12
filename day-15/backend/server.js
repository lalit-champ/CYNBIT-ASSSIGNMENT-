const express = require('express');
const app = express();
require('dotenv').config();
const studentRoutes = require('./routes/studentRoutes');
const cors = require('cors');

app.use(cors()); // Enable CORS so frontend can call backend
app.use(express.json()); // For JSON request body
app.use('/api', studentRoutes); // Base route

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
