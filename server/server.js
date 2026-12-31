import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import donations from './routes/donations.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/donations', donations);

// One place for all errors (Express 5 forwards async errors here)
app.use((err, req, res, next) => {
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map((e) => e.message).join(', ');
    return res.status(400).json({ message });
  }
  if (err.name === 'CastError') return res.status(400).json({ message: 'Invalid ID' });
  if (err.status === 400) return res.status(400).json({ message: 'Invalid JSON' });
  console.error(err);
  res.status(500).json({ message: 'Something went wrong' });
});

const PORT = process.env.PORT || 5000;

try {
  await mongoose.connect(process.env.MONGO_URI);
  app.listen(PORT, (error) => {
    if (error) {
      console.error('Server failed to start:', error.message);
      process.exit(1);
    }
    console.log(`API running on http://localhost:${PORT}`);
  });
} catch (error) {
  console.error('MongoDB connection failed:', error.message);
  process.exit(1);
}