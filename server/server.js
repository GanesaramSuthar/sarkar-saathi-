import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import apiRoutes from './routes/api.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const DEFAULT_PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 5001;

// Middleware
app.use(cors());
app.use(express.json({ limit: '25mb' }));
app.use(express.urlencoded({ extended: true, limit: '25mb' }));

// MongoDB Connection (gracefully optional)
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/sarkar_saathi';

mongoose.connect(MONGODB_URI, {
  serverSelectionTimeoutMS: 2000
}).then(() => {
  console.log('✅ Connected to MongoDB Database');
}).catch((err) => {
  console.log('ℹ️ MongoDB connection optional / operating in verified in-memory data mode:', err.message);
});

// API Routes
app.use('/api', apiRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'Sarkar Saathi AI API',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// Serve frontend static build in production
const distPath = path.join(__dirname, '../dist');
app.use(express.static(distPath));

app.get('*', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

// Determine Host: '0.0.0.0' for Cloud Deployment (Render/Railway/Docker), '127.0.0.1' for local dev
const HOST = process.env.HOST || (process.env.PORT ? '0.0.0.0' : '127.0.0.1');

function startServer(port) {
  const server = app.listen(port, HOST, () => {
    console.log(`🚀 Sarkar Saathi AI Server running on http://${HOST}:${port}/`);
    console.log(`🌐 API Endpoint: http://${HOST}:${port}/api/schemes`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE' && port === 5000) {
      console.warn(`⚠️ Port 5000 occupied, falling back to port 5001...`);
      startServer(5001);
    } else {
      console.error('Server error:', err);
    }
  });
}

if (!process.env.VERCEL) {
  startServer(DEFAULT_PORT);
}

export default app;
