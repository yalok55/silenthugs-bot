import { pool } from '../config/database';
import { User } from '../types';

export class UserService {
  static async createUser(telegramId: number, username?: string): Promise<User | null> {
    try {
      const result = await pool.query(
        `INSERT INTO users (telegram_id, username, name, age, gender, interested_in, city, bio)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         ON CONFLICT (telegram_id) DO UPDATE SET username = $2, last_active = CURRENT_TIMESTAMP
         RETURNING *`,
        [telegramId, username, 'New User', 18, 'male', 'female', 'India', 'Tell us about yourself...']
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error creating user:', error);
      return null;
    }
  }

  static async getUserByTelegramId(telegramId: number): Promise<User | null> {
    const result = await pool.query('SELECT * FROM users WHERE telegram_id = $1', [telegramId]);
    return result.rows[0] || null;
  }

  static async updateProfile(userId: number, updates: Partial<User>): Promise<boolean> {
    const fields: string[] = [];
    const values: any[] = [];
    let paramCount = 1;

    Object.entries(updates).forEach(([key, value]) => {
      fields.push(`${key} = $${paramCount}`);
      values.push(value);
      paramCount++;
    });

    if (fields.length === 0) return false;

    values.push(userId);
    const query = `UPDATE users SET ${fields.join(', ')}, last_active = CURRENT_TIMESTAMP WHERE id = $${paramCount}`;
    
    try {
      await pool.query(query, values);
      return true;
    } catch (error) {
      console.error('Error updating profile:', error);
      return false;
    }
  }

  static async getDiscoveryProfiles(userId: number, limit: number = 20): Promise<User[]> {
    const user = await pool.query('SELECT gender, interested_in FROM users WHERE id = $1', [userId]);
    if (!user.rows[0]) return [];

    const { interested_in } = user.rows[0];

    let genderFilter = '';
    if (interested_in === 'male') genderFilter = "gender = 'male'";
    else if (interested_in === 'female') genderFilter = "gender = 'female'";
    else genderFilter = "gender IN ('male', 'female', 'other')";

    const result = await pool.query(
      `SELECT * FROM users 
       WHERE id != $1 
       AND verification_status = 'approved'
       AND is_banned = FALSE
       AND ${genderFilter}
       AND id NOT IN (
         SELECT swiped_id FROM swipes WHERE swiper_id = $1
       )
       ORDER BY RANDOM()
       LIMIT $2`,
      [userId, limit]
    );

    return result.rows;
  }

  static async addReport(reporterId: number, reportedId: number, reason: string): Promise<void> {
    await pool.query(
      'INSERT INTO reports (reporter_id, reported_id, reason) VALUES ($1, $2, $3)',
      [reporterId, reportedId, reason]
    );

    await pool.query(
      'UPDATE users SET report_count = report_count + 1 WHERE id = $1',
      [reportedId]
    );

    const reported = await pool.query('SELECT report_count FROM users WHERE id = $1', [reportedId]);
    if (reported.rows[0]?.report_count >= 3) {
      await pool.query('UPDATE users SET is_banned = TRUE WHERE id = $1', [reportedId]);
    }
  }

  static async deleteUserData(userId: number): Promise<void> {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      
      await client.query(
        `INSERT INTO verification_logs (user_id, video_url, retention_until)
         SELECT id, verification_video_url, CURRENT_TIMESTAMP + INTERVAL '180 days'
         FROM users WHERE id = $1`,
        [userId]
      );

      await client.query('DELETE FROM users WHERE id = $1', [userId]);
      await client.query('COMMIT');
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }
}
