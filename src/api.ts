import express from 'express';
import cors from 'cors';
import crypto from 'crypto';
import { config } from './config';
import { query } from './database';

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Validate Telegram WebApp initData
function validateTelegramWebAppData(initData: string): any {
  const urlParams = new URLSearchParams(initData);
  const hash = urlParams.get('hash');
  urlParams.delete('hash');

  const dataCheckString = Array.from(urlParams.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${key}=${value}`)
    .join('\n');

  const secretKey = crypto
    .createHmac('sha256', 'WebAppData')
    .update(config.bot.token)
    .digest();

  const calculatedHash = crypto
    .createHmac('sha256', secretKey)
    .update(dataCheckString)
    .digest('hex');

  if (calculatedHash !== hash) {
    throw new Error('Invalid hash');
  }

  return Object.fromEntries(urlParams);
}

// Auth middleware
app.use('/api', (req, res, next) => {
  try {
    const initData = req.headers['x-telegram-init-data'] as string;
    if (!initData) {
      return res.status(401).json({ error: 'Missing init data' });
    }

    const data = validateTelegramWebAppData(initData);
    const user = JSON.parse(data.user);
    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid authentication' });
  }
});

// Get current user profile
app.get('/api/me', async (req: any, res) => {
  try {
    const result = await query(
      'SELECT * FROM users WHERE telegram_id = $1',
      [req.user.id]
    );
    res.json(result.rows[0] || null);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

// Update profile
app.put('/api/profile', async (req: any, res) => {
  try {
    const { gender, target_gender, dob, bio, photos, interests, latitude, longitude, city } = req.body;

    const result = await query(
      `UPDATE users SET 
        gender = $2, target_gender = $3, dob = $4, bio = $5,
        photos = $6, interests = $7, latitude = $8, longitude = $9, city = $10
       WHERE telegram_id = $1
       RETURNING *`,
      [req.user.id, gender, target_gender, dob, bio, photos, interests, latitude, longitude, city]
    );

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

// Get feed (nearby users)
app.get('/api/feed', async (req: any, res) => {
  try {
    const result = await query(
      'SELECT * FROM find_nearby_users($1, $2, $3)',
      [req.user.id, 50, 20]
    );
    
    // Get full user details
    const userIds = result.rows.map(r => r.telegram_id);
    const users = await query(
      `SELECT telegram_id, first_name, photos, bio, interests, 
              EXTRACT(YEAR FROM AGE(dob)) as age
       FROM users WHERE telegram_id = ANY($1)`,
      [userIds]
    );

    res.json(users.rows);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch feed' });
  }
});

// Send reaction
app.post('/api/reactions', async (req: any, res) => {
  try {
    const { receiver_id, reaction_type } = req.body;

    // Check daily limit
    const userCheck = await query(
      'SELECT reactions_today, coins FROM users WHERE telegram_id = $1',
      [req.user.id]
    );

    const user = userCheck.rows[0];
    if (user.reactions_today >= config.limits.freeReactionsPerDay && user.coins <= 0) {
      return res.status(403).json({ error: 'No reactions left. Earn coins!' });
    }

    // Create reaction
    await query(
      `INSERT INTO reactions (sender_id, receiver_id, reaction_type)
       VALUES ($1, $2, $3)
       ON CONFLICT (sender_id, receiver_id, reaction_type) DO NOTHING`,
      [req.user.id, receiver_id, reaction_type]
    );

    // Update counter
    await query(
      'UPDATE users SET reactions_today = reactions_today + 1 WHERE telegram_id = $1',
      [req.user.id]
    );

    // Check for match
    const matchCheck = await query(
      `SELECT 1 FROM reactions 
       WHERE sender_id = $2 AND receiver_id = $1`,
      [req.user.id, receiver_id]
    );

    if (matchCheck.rows.length > 0) {
      // Create match!
      const user1 = Math.min(req.user.id, receiver_id);
      const user2 = Math.max(req.user.id, receiver_id);

      await query(
        `INSERT INTO matches (user_one, user_two)
         VALUES ($1, $2)
         ON CONFLICT DO NOTHING`,
        [user1, user2]
      );

      res.json({ success: true, matched: true });
    } else {
      res.json({ success: true, matched: false });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to send reaction' });
  }
});

// Get who liked me
app.get('/api/likes', async (req: any, res) => {
  try {
    const result = await query(
      `SELECT r.*, u.first_name, u.photos 
       FROM reactions r
       JOIN users u ON r.sender_id = u.telegram_id
       WHERE r.receiver_id = $1 AND r.is_seen = FALSE
       ORDER BY r.created_at DESC`,
      [req.user.id]
    );

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch likes' });
  }
});

// Get matches
app.get('/api/matches', async (req: any, res) => {
  try {
    const result = await query(
      `SELECT m.*, u.telegram_id, u.first_name, u.photos
       FROM matches m
       JOIN users u ON (
         CASE 
           WHEN m.user_one = $1 THEN u.telegram_id = m.user_two
           ELSE u.telegram_id = m.user_one
         END
       )
       WHERE m.user_one = $1 OR m.user_two = $1
       ORDER BY m.created_at DESC`,
      [req.user.id]
    );

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch matches' });
  }
});

// Daily check-in
app.post('/api/checkin', async (req: any, res) => {
  try {
    const result = await query(
      `INSERT INTO daily_checkins (telegram_id, last_checkin, streak, total_checkins)
       VALUES ($1, CURRENT_DATE, 1, 1)
       ON CONFLICT (telegram_id) DO UPDATE SET
         last_checkin = CURRENT_DATE,
         streak = CASE 
           WHEN daily_checkins.last_checkin = CURRENT_DATE - 1 THEN daily_checkins.streak + 1
           WHEN daily_checkins.last_checkin = CURRENT_DATE THEN daily_checkins.streak
           ELSE 1
         END,
         total_checkins = CASE
           WHEN daily_checkins.last_checkin = CURRENT_DATE THEN daily_checkins.total_checkins
           ELSE daily_checkins.total_checkins + 1
         END
       RETURNING streak, (last_checkin = CURRENT_DATE AND daily_checkins.last_checkin = CURRENT_DATE) as already_checked`,
      [req.user.id]
    );

    const streak = result.rows[0].streak;
    const alreadyChecked = result.rows[0].already_checked;
    
    if (alreadyChecked) {
      return res.json({ 
        error: 'Already checked in today',
        streak,
        coinsEarned: 0
      });
    }

    const coinsEarned = Math.min(streak * 5, 50);

    // Add coins
    const updateResult = await query(
      'UPDATE users SET coins = coins + $2 WHERE telegram_id = $1 RETURNING coins',
      [req.user.id, coinsEarned]
    );

    await query(
      `INSERT INTO coin_transactions (telegram_id, amount, transaction_type, description)
       VALUES ($1, $2, 'daily_checkin', 'Daily check-in reward')`,
      [req.user.id, coinsEarned]
    );

    res.json({ 
      streak, 
      coinsEarned,
      newBalance: updateResult.rows[0].coins
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to check in' });
  }
});

export { app };
