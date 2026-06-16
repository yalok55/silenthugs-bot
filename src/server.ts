import { config } from './config';
import { app } from './api';
import { launchBot } from './bot';
import { pool } from './database';

async function start() {
  try {
    // Test database connection
    await pool.query('SELECT NOW()');
    console.log('✅ Database connected');

    // Start Express server
    app.listen(config.server.port, () => {
      console.log(`✅ Server running on port ${config.server.port}`);
      console.log(`🌐 Mini App URL: ${config.miniApp.url}`);
    });

    // Launch Telegram bot (optional - continues if fails)
    try {
      await launchBot();
    } catch (botError) {
      console.log('⚠️  Bot failed to launch (Telegram API may be blocked)');
      console.log('💡 Server is still running! Use VPN to enable bot.');
    }

    console.log('\n🚀 Silent Hugs Server is running!\n');
    console.log('📱 Open in browser: http://localhost:3000');
    console.log('🤖 Bot: @SilentHugs_bot (needs VPN if blocked)\n');
  } catch (error) {
    console.error('❌ Failed to start:', error);
    process.exit(1);
  }
}

start();
