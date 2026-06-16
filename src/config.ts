import dotenv from 'dotenv';
dotenv.config();

export const config = {
  bot: {
    token: process.env.BOT_TOKEN!,
    username: process.env.BOT_USERNAME!,
  },
  miniApp: {
    url: process.env.MINI_APP_URL || 'http://localhost:3000',
  },
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD!,
    database: process.env.DB_NAME || 'silenthugs_db',
  },
  server: {
    port: parseInt(process.env.PORT || '3000'),
  },
  limits: {
    freeReactionsPerDay: parseInt(process.env.FREE_REACTIONS_PER_DAY || '20'),
    initialCoins: parseInt(process.env.INITIAL_COINS || '50'),
  },
};
