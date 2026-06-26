import { pool } from '../config/database';

export class MatchService {
  static async recordSwipe(swiperId: number, swipedId: number, direction: 'left' | 'right'): Promise<boolean> {
    try {
      await pool.query(
        'INSERT INTO swipes (swiper_id, swiped_id, direction) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING',
        [swiperId, swipedId, direction]
      );

      if (direction === 'right') {
        const mutual = await pool.query(
          'SELECT * FROM swipes WHERE swiper_id = $1 AND swiped_id = $2 AND direction = $3',
          [swipedId, swiperId, 'right']
        );

        if (mutual.rows.length > 0) {
          await pool.query(
            'INSERT INTO matches (user1_id, user2_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
            [Math.min(swiperId, swipedId), Math.max(swiperId, swipedId)]
          );
          return true;
        }
      }

      return false;
    } catch (error) {
      console.error('Error recording swipe:', error);
      return false;
    }
  }

  static async getMatches(userId: number) {
    const result = await pool.query(
      `SELECT u.* FROM users u
       INNER JOIN matches m ON (m.user1_id = $1 AND m.user2_id = u.id) OR (m.user2_id = $1 AND m.user1_id = u.id)
       WHERE u.verification_status = 'approved' AND u.is_banned = FALSE
       ORDER BY m.created_at DESC`,
      [userId]
    );
    return result.rows;
  }
}
