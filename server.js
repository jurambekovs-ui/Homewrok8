const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const bookRoutes = require('./routes/bookRoutes');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB muvaffaqiyatli ulandi'))
  .catch(err => console.log('MongoDB ulanish xatosi:', err));

app.get('/', (req, res) => {
  res.json({ message: 'Book CRUD API ishlamoqda! 🚀' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server ${PORT}-portda ishga tushdi`);
});