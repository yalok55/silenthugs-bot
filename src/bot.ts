import { Telegraf } from 'telegraf';
import { config } from './config';
import { query } from './database';

const bot = new Telegraf(config.bot.token);

// Start command - Launch Mini App
bot.start(async (ctx) => {
  const telegramId = ctx.from.id;
  const firstName = ctx.from.first_name;
  const username = ctx.from.username;

  // Check if user exists, create if not
  await query(
    `INSERT INTO users (telegram_id, first_name, username) 
     VALUES ($1, $2, $3) 
     ON CONFLICT (telegram_id) DO UPDATE 
     SET last_active = CURRENT_TIMESTAMP`,
    [telegramId, firstName, username]
  );

  await ctx.reply(
    `💙 *Welcome to Silent Hugs!*\n\n` +
    `A place to meet amazing people nearby.\n\n` +
    `🔥 Fire - Show passion\n` +
    `❤️ Heart - Express affection\n` +
    `🤝 Handshake - Make friends\n` +
    `😂 Laugh - Share humor\n` +
    `👑 Crown - Deep admiration\n\n` +
    `Ready to connect?`,
    {
      parse_mode: 'Markdown',
      reply_markup: {
        inline_keyboard: [[
          {
            text: '🚀 Open Silent Hugs',
            web_app: { url: config.miniApp.url }
          }
        ]]
      }
    }
  );
});

// My Profile command
bot.command('myprofile', async (ctx) => {
  const telegramId = ctx.from.id;
  
  const result = await query(
    `SELECT first_name, coins, 
     (SELECT COUNT(*) FROM matches WHERE user_one = $1 OR user_two = $1) as match_count,
     (SELECT COUNT(*) FROM reactions WHERE receiver_id = $1 AND is_seen = FALSE) as new_likes
     FROM users WHERE telegram_id = $1`,
    [telegramId]
  );
  
  const user = result.rows[0];
  
  await ctx.reply(
    `*👤 Your Profile*\n\n` +
    `Name: ${user.first_name}\n` +
    `💰 Coins: ${user.coins}\n` +
    `🔥 Matches: ${user.match_count}\n` +
    `❤️ New Likes: ${user.new_likes}\n\n` +
    `Open the app to see more!`,
    {
      parse_mode: 'Markdown',
      reply_markup: {
        inline_keyboard: [[
          {
            text: '🚀 Open App',
            web_app: { url: config.miniApp.url }
          }
        ]]
      }
    }
  );
});

// Coins command
bot.command('coins', async (ctx) => {
  const telegramId = ctx.from.id;
  
  const result = await query(
    'SELECT coins, reactions_today FROM users WHERE telegram_id = $1',
    [telegramId]
  );
  
  const user = result.rows[0];
  const freeLeft = Math.max(0, config.limits.freeReactionsPerDay - user.reactions_today);
  
  await ctx.reply(
    `*💰 Coin Balance*\n\n` +
    `Current Balance: ${user.coins} coins\n` +
    `Free Reactions Left Today: ${freeLeft}/${config.limits.freeReactionsPerDay}\n\n` +
    `*Earn More Coins:*\n` +
    `• Daily Check-in (up to 50 coins)\n` +
    `• Watch Ads (10 coins)\n` +
    `• Invite Friends (20 coins each)`,
    {
      parse_mode: 'Markdown',
      reply_markup: {
        inline_keyboard: [[
          {
            text: '🎁 Earn Coins',
            web_app: { url: config.miniApp.url + '?tab=tasks' }
          }
        ]]
      }
    }
  );
});

// Help command
bot.help(async (ctx) => {
  await ctx.reply(
    `*Silent Hugs Help* 💙\n\n` +
    `*Commands:*\n` +
    `/start - Launch the app\n` +
    `/myprofile - View your profile\n` +
    `/coins - Check coin balance\n\n` +
    `🔥 *Reactions:*\n` +
    `• Fire - Passion & inspiration\n` +
    `• Heart - Affection\n` +
    `• Handshake - Friendship\n` +
    `• Laugh - Humor\n` +
    `• Crown - Deep respect (10 coins)\n\n` +
    `💰 *Coins:*\n` +
    `• 20 free reactions/day\n` +
    `• Earn by daily check-ins\n` +
    `• Invite friends\n\n` +
    `📍 *Discovery:*\n` +
    `• Find people nearby\n` +
    `• Filter by preferences\n` +
    `• Match & chat!`,
    { parse_mode: 'Markdown' }
  );
});

export async function launchBot() {
  try {
    await bot.launch();
    console.log('✅ Bot launched successfully');
  } catch (error) {
    console.error('❌ Bot launch failed:', error);
    throw error;
  }
}

export { bot };

// Graceful shutdown
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
