const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function setupDatabase() {
  const pool = new Pool({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || 'silenthugs_db',
  });

  try {
    console.log('📊 Setting up database...');

    // Read schema file
    const schemaPath = path.join(__dirname, '..', 'database-schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');

    // Execute schema
    await pool.query(schema);

    console.log('✅ Database setup complete!');
    console.log('\nTables created:');
    console.log('- users');
    console.log('- reactions');
    console.log('- matches');
    console.log('- daily_checkins');
    console.log('- coin_transactions');
    console.log('- profile_boosts');
    console.log('- referrals');

  } catch (error) {
    console.error('❌ Database setup failed:', error);
    throw error;
  } finally {
    await pool.end();
  }
}

setupDatabase();
