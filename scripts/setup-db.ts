import { initDatabase } from '../src/config/database';

async function setup() {
  try {
    console.log('🔄 Setting up database...');
    await initDatabase();
    console.log('✅ Database setup complete!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Database setup failed:', error);
    process.exit(1);
  }
}

setup();
