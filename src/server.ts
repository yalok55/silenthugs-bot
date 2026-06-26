import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { initDatabase } from './config/database';
import bot from './bot';
import adminBot from './bot/adminBot';
import apiRoutes from './routes/api';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// API Routes
app.use('/api', apiRoutes);

// Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'Dategram India' });
});

// Initialize
const startServer = async () => {
  try {
    await initDatabase();
    console.log('✅ Database connected');

    bot.launch();
    console.log('✅ Main bot started');

    if (process.env.ADMIN_BOT_TOKEN) {
      adminBot.launch();
      console.log('✅ Admin bot started');
    }

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📱 Mini App URL: ${process.env.MINI_APP_URL}`);
    });

    process.once('SIGINT', () => {
      bot.stop('SIGINT');
      adminBot.stop('SIGINT');
    });
    process.once('SIGTERM', () => {
      bot.stop('SIGTERM');
      adminBot.stop('SIGTERM');
    });

  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
