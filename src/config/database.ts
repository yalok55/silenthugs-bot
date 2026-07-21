import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

// Supabase pooler configuration with proper options
const poolConfig: any = {
  host: (process.env.DB_HOST || 'localhost').trim(),
  port: parseInt(process.env.DB_PORT || '5432'),
  user: (process.env.DB_USER || 'postgres').trim(),
  password: process.env.DB_PASSWORD?.trim(),
  database: (process.env.DB_NAME || 'dategram_india').trim(),
  ssl: {
    rejectUnauthorized: false
  },
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
};

// Add options for Supabase pooler connection
if (process.env.DB_HOST?.includes('pooler.supabase.com')) {
  poolConfig.options = `-c search_path=public`;
}

export const pool = new Pool(poolConfig);

export const initDatabase = async () => {
  const client = await pool.connect();
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        telegram_id BIGINT UNIQUE NOT NULL,
        username VARCHAR(255),
        name VARCHAR(255) NOT NULL,
        age INTEGER NOT NULL CHECK (age >= 18),
        gender VARCHAR(20) NOT NULL CHECK (gender IN ('male', 'female', 'other')),
        interested_in VARCHAR(20) NOT NULL CHECK (interested_in IN ('male', 'female', 'both')),
        city VARCHAR(255) NOT NULL,
        bio TEXT,
        what_i_like TEXT,
        what_i_looking_for TEXT,
        profile_images TEXT[] DEFAULT '{}',
        verification_video_url VARCHAR(500),
        verification_status VARCHAR(20) DEFAULT 'pending' CHECK (verification_status IN ('pending', 'approved', 'rejected')),
        verification_timestamp TIMESTAMP,
        ip_address VARCHAR(50),
        device_info TEXT,
        energy INTEGER DEFAULT 200,
        diamonds INTEGER DEFAULT 0,
        has_spicy_access BOOLEAN DEFAULT FALSE,
        is_banned BOOLEAN DEFAULT FALSE,
        report_count INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        last_active TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS matches (
        id SERIAL PRIMARY KEY,
        user1_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        user2_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(user1_id, user2_id)
      );

      CREATE TABLE IF NOT EXISTS swipes (
        id SERIAL PRIMARY KEY,
        swiper_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        swiped_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        direction VARCHAR(10) NOT NULL CHECK (direction IN ('left', 'right')),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(swiper_id, swiped_id)
      );

      CREATE TABLE IF NOT EXISTS reports (
        id SERIAL PRIMARY KEY,
        reporter_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        reported_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        reason TEXT NOT NULL,
        status VARCHAR(20) DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS payments (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        amount DECIMAL(10, 2) NOT NULL,
        currency VARCHAR(10) DEFAULT 'INR',
        package_type VARCHAR(50) NOT NULL,
        payment_id VARCHAR(255) UNIQUE,
        status VARCHAR(20) DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS verification_logs (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        video_url VARCHAR(500),
        verified_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        ip_address VARCHAR(50),
        device_info TEXT,
        retention_until TIMESTAMP
      );

      CREATE INDEX IF NOT EXISTS idx_users_telegram_id ON users(telegram_id);
      CREATE INDEX IF NOT EXISTS idx_users_verification_status ON users(verification_status);
      CREATE INDEX IF NOT EXISTS idx_matches_users ON matches(user1_id, user2_id);
      CREATE INDEX IF NOT EXISTS idx_swipes_users ON swipes(swiper_id, swiped_id);
    `);
    console.log('✅ Database initialized successfully');
  } catch (error) {
    console.error('❌ Database initialization error:', error);
    throw error;
  } finally {
    client.release();
  }
};
