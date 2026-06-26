import { Telegraf, Markup } from 'telegraf';
import { UserService } from '../services/userService';
import { MatchService } from '../services/matchService';
import { ContentFilter } from '../services/contentFilter';
import dotenv from 'dotenv';

dotenv.config();

const bot = new Telegraf(process.env.BOT_TOKEN!);

// Welcome Command
bot.start(async (ctx) => {
  const telegramId = ctx.from.id;
  const username = ctx.from.username;

  let user = await UserService.getUserByTelegramId(telegramId);
  
  if (!user) {
    user = await UserService.createUser(telegramId, username);
  }

  const welcomeMessage = `
🌟 *Welcome to Dategram India* 🇮🇳

India's First *100% Video-Verified* Dating Platform

✅ *Why We're Different:*
• Every user is verified through 3D face verification
• Zero fake profiles, 100% authentic connections
• Profile pictures are optional (privacy first!)
• Safe, secure & fully compliant with Indian laws

🔐 *Safety First:*
Video verification is mandatory to protect you from scammers and catfishing.

💎 *Get Started:*
Complete your profile → Video verification → Start swiping!

Tap "Open App" below to begin your journey!
  `.trim();

  await ctx.reply(welcomeMessage, {
    parse_mode: 'Markdown',
    ...Markup.inlineKeyboard([
      [Markup.button.webApp('🚀 Open Dategram', process.env.MINI_APP_URL!)],
      [Markup.button.callback('📋 Terms & Privacy', 'legal')],
      [Markup.button.callback('💬 Support', 'support')]
    ])
  });
});

// Legal Information
bot.action('legal', async (ctx) => {
  await ctx.answerCbQuery();
  const legalText = `
📋 *Terms of Service & Privacy Policy*

*Age Requirement:* You must be 18+ to use this service.

*Privacy Commitment:*
• Your video verification is encrypted and used only for identity proof
• Never shared with other users or third parties
• Data retention: 180 days after account deletion (as per IT Rules 2021)

*Community Guidelines:*
• No obscenity, harassment, or illegal activities
• Respect all users and their boundaries
• Report suspicious profiles immediately

*Grievance Officer:*
For complaints: support@dategram.in

*Your Rights (DPDP Act 2023):*
• Delete your data anytime
• Access your information
• Withdraw consent

By using Dategram India, you agree to these terms.
  `.trim();

  await ctx.editMessageText(legalText, {
    parse_mode: 'Markdown',
    ...Markup.inlineKeyboard([[Markup.button.callback('« Back', 'back_to_start')]])
  });
});

// Support System
bot.action('support', async (ctx) => {
  await ctx.answerCbQuery();
  await ctx.reply(
    '💬 *Support Center*\n\nDescribe your issue and our team will respond within 24 hours.',
    { parse_mode: 'Markdown' }
  );
});

bot.action('back_to_start', async (ctx) => {
  await ctx.answerCbQuery();
  await ctx.deleteMessage();
  await ctx.replyWithMarkdown(
    'Welcome back! Tap "Open App" to continue.',
    Markup.inlineKeyboard([[Markup.button.webApp('🚀 Open Dategram', process.env.MINI_APP_URL!)]])
  );
});

// Report Handler
bot.command('report', async (ctx) => {
  await ctx.reply(
    '🚨 Report a User\n\nUse the Report button within the app on any profile card.',
    { parse_mode: 'Markdown' }
  );
});

// Energy & Diamonds Info
bot.command('balance', async (ctx) => {
  const user = await UserService.getUserByTelegramId(ctx.from.id);
  if (!user) {
    await ctx.reply('Please start the bot first with /start');
    return;
  }

  await ctx.reply(
    `💰 *Your Balance*\n\n⚡ Energy: ${user.energy}\n💎 Diamonds: ${user.diamonds}\n\n` +
    `${user.has_spicy_access ? '🍓 Spicy Mode: Active' : '🍓 Spicy Mode: Locked'}`,
    { 
      parse_mode: 'Markdown',
      ...Markup.inlineKeyboard([[Markup.button.webApp('🛒 Buy More', `${process.env.MINI_APP_URL}/shop`)]])
    }
  );
});

// Delete Account
bot.command('delete_account', async (ctx) => {
  await ctx.reply(
    '⚠️ *Delete Account*\n\nAre you sure? This action cannot be undone.\n\n' +
    'Your data will be permanently removed after 180 days (legal requirement).',
    {
      parse_mode: 'Markdown',
      ...Markup.inlineKeyboard([
        [Markup.button.callback('✅ Yes, Delete My Account', 'confirm_delete')],
        [Markup.button.callback('❌ Cancel', 'cancel_delete')]
      ])
    }
  );
});

bot.action('confirm_delete', async (ctx) => {
  const user = await UserService.getUserByTelegramId(ctx.from!.id);
  if (user) {
    await UserService.deleteUserData(user.id);
    await ctx.answerCbQuery('Account deleted successfully');
    await ctx.editMessageText(
      '✅ Your account has been deleted.\n\nYour verification data will be purged after 180 days.\n\nThank you for using Dategram India.'
    );
  }
});

bot.action('cancel_delete', async (ctx) => {
  await ctx.answerCbQuery('Cancelled');
  await ctx.deleteMessage();
});

export default bot;
