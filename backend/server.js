const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('❌ MongoDB Error:', err));

// Routes
app.use('/api/students', require('./routes/students'));
app.use('/api/batches', require('./routes/batches'));
app.use('/api/labs', require('./routes/labs'));
app.use('/api/attendance', require('./routes/attendance'));
app.use('/api/allocations', require('./routes/allocations'));
app.use('/api/dashboard', require('./routes/dashboard'));

// Serve the built React app from the same server
const buildDir = require('path').join(__dirname, '../frontend/build');
app.use(express.static(buildDir));
app.get(/^\/(?!api\/).*/, (req, res) => res.sendFile(require('path').join(buildDir, 'index.html')));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
