import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

// Import routers explicitly
import authRoutes from './routes/authRoutes.js';
import blogRoutes from './routes/blogRoutes.js';

dotenv.config();

const app = express();

// Standard body parsers
app.use(cors());
app.use(express.json());

// Mount routers to explicit paths
app.use('/api/auth', authRoutes);
app.use('/api/blogs', blogRoutes);

// Health check endpoint
app.get('/api/test', (req, res) => {
  return res.json({ success: true, message: "Server is fully operational!" });

  
  });

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/blogDB';

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('🔄 MongoDB Connected Successfully.');
    app.listen(PORT, () => {
      console.log(`🚀 Server listening intently on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ Database connection failure:', err.message);
  });