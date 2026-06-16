const { Client } = require('pg');
require('dotenv').config();

async function createDatabase() {
  // Connect to postgres default database
  const client = new Client({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD,
    database: 'postgres', // Connect to default database first
  });

  try {
    await client.connect();
    console.log('📊 Creating database...');

    // Drop if exists and create new
    await client.query('DROP DATABASE IF EXISTS silenthugs_db');
    await client.query('CREATE DATABASE silenthugs_db');

    console.log('✅ Database "silenthugs_db" created successfully!');
  } catch (error) {
    console.error('❌ Failed to create database:', error.message);
    throw error;
  } finally {
    await client.end();
  }
}

createDatabase();
