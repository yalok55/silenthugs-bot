import { Telegraf, Markup } from 'telegraf';
import { pool } from '../config/database';
import dotenv from 'dotenv';

dotenv.config();

const ADMIN_TELEGRAM_ID = 123456789; // Replace with your Telegram ID

const adminBot = new Telegraf(process.env.ADMIN_BOT_TOKEN || process.env.BOT_TOKEN!);

// Admin Authentication Middleware
const isAdmin = (ctx: any) => ctx.from.id === ADMIN_TELEGRAM_ID;

adminBot.start((ctx) => {
  if (!isAdmin(ctx)) {
    return ctx.reply('⛔ Unauthorized access');
  }

  ctx.reply(
    '🔐 *Dategram India Admin Panel*\n\nSelect an option:',
    {
      parse_mode: 'Markdown',
      ...Markup.keyboard([
        ['📋 Pending Verifications', '📊 Dashboard'],
        ['👤 User Lookup', '🚫 Ban User'],
        ['📢 Broadcast', '💰 Revenue']
      ]).resize()
    }
  );
});

// Pending Verifications Queue
adminBot.hears('📋 Pending Verifications', async (ctx) => {
  if (!isAdmin(ctx)) return;

  const result = await pool.query(
    `SELECT id, telegram_id, name, age, city, verification_video_url 
     FROM users 
     WHERE verification_status = 'pending' 
     ORDER BY created_at ASC 
     LIMIT 10`
  );

  if (result.rows.length === 0) {
    return ctx.reply('✅ No pending verifications!');
  }

  for (const user of result.rows) {
    const info = `
👤 *User: ${user.name}*
📍 ${user.city} | Age: ${user.age}
🆔 Telegram ID: ${user.telegram_id}
    `.trim();

    await ctx.reply(info, {
      parse_mode: 'Markdown',
      ...Markup.inlineKeyboard([
        [
          Markup.button.callback('✅ Approve', `approve_${user.id}`),
          Markup.button.callback('❌ Reject', `reject_${user.id}`)
        ],
        [Markup.button.url('🎥 Watch Video', user.verification_video_url || '#')]
      ])
    });
  }
});

// Approve Verification
adminBot.action(/approve_(\d+)/, async (ctx) => {
  if (!isAdmin(ctx)) return;

  const userId = parseInt(ctx.match[1]);
  
  await pool.query(
    `UPDATE users 
     SET verification_status = 'approved', verification_timestamp = CURRENT_TIMESTAMP 
     WHERE id = $1`,
    [userId]
  );

  const user = await pool.query('SELECT telegram_id FROM users WHERE id = $1', [userId]);
  
  await ctx.answerCbQuery('✅ User approved!');
  await ctx.editMessageReplyMarkup({ inline_keyboard: [] });
  
  // Notify user
  try {
    await ctx.telegram.sendMessage(
      user.rows[0].telegram_id,
      '🎉 *Verification Approved!*\n\nYou can now access all features of Dategram India. Happy swiping! 💘',
      { parse_mode: 'Markdown' }
    );
  } catch (e) {
    console.error('Failed to notify user:', e);
  }
});

// Reject Verification
adminBot.action(/reject_(\d+)/, async (ctx) => {
  if (!isAdmin(ctx)) return;

  const userId = parseInt(ctx.match[1]);
  
  await pool.query(
    'UPDATE users SET verification_status = $1 WHERE id = $2',
    ['rejected', userId]
  );

  const user = await pool.query('SELECT telegram_id FROM users WHERE id = $1', [userId]);
  
  await ctx.answerCbQuery('❌ User rejected');
  await ctx.editMessageReplyMarkup({ inline_keyboard: [] });

  try {
    await ctx.telegram.sendMessage(
      user.rows[0].telegram_id,
      '❌ *Verification Failed*\n\nYour video verification could not be approved. Please try again with a clear video.',
      { parse_mode: 'Markdown' }
    );
  } catch (e) {
    console.error('Failed to notify user:', e);
  }
});

// Dashboard Stats
adminBot.hears('📊 Dashboard', async (ctx) => {
  if (!isAdmin(ctx)) return;

  const stats = await pool.query(`
    SELECT 
      (SELECT COUNT(*) FROM users) as total_users,
      (SELECT COUNT(*) FROM users WHERE verification_status = 'approved') as verified_users,
      (SELECT COUNT(*) FROM users WHERE verification_status = 'pending') as pending_verifications,
      (SELECT COUNT(*) FROM matches) as total_matches,
      (SELECT COUNT(*) FROM users WHERE created_at > CURRENT_DATE) as today_signups
  `);

  const s = stats.rows[0];

  await ctx.reply(
    `📊 *Dashboard Stats*\n\n` +
    `👥 Total Users: ${s.total_users}\n` +
    `✅ Verified: ${s.verified_users}\n` +
    `⏳ Pending: ${s.pending_verifications}\n` +
    `💘 Matches: ${s.total_matches}\n` +
    `🆕 Today's Signups: ${s.today_signups}`,
    { parse_mode: 'Markdown' }
  );
});

// User Lookup
adminBot.hears('👤 User Lookup', async (ctx) => {
  if (!isAdmin(ctx)) return;
  ctx.reply('Send the Telegram ID of the user:');
});

// Broadcast
adminBot.hears('📢 Broadcast', async (ctx) => {
  if (!isAdmin(ctx)) return;
  ctx.reply('Send the message to broadcast to all users:');
});

// Revenue Stats
adminBot.hears('💰 Revenue', async (ctx) => {
  if (!isAdmin(ctx)) return;

  const revenue = await pool.query(`
    SELECT 
      SUM(amount) as total,
      COUNT(*) as transactions,
      SUM(CASE WHEN created_at > CURRENT_DATE THEN amount ELSE 0 END) as today
    FROM payments 
    WHERE status = 'success'
  `);

  const r = revenue.rows[0];

  await ctx.reply(
    `💰 *Revenue Stats*\n\n` +
    `Total: ₹${r.total || 0}\n` +
    `Transactions: ${r.transactions || 0}\n` +
    `Today: ₹${r.today || 0}`,
    { parse_mode: 'Markdown' }
  );
});

export default adminBot;
