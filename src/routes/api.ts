import express from 'express';
import { UserService } from '../services/userService';
import { MatchService } from '../services/matchService';
import { ContentFilter } from '../services/contentFilter';

const router = express.Router();

// Get User Profile
router.get('/user/:telegramId', async (req, res) => {
  try {
    const user = await UserService.getUserByTelegramId(parseInt(req.params.telegramId));
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Update Profile
router.post('/user/update', async (req, res) => {
  try {
    const { userId, ...updates } = req.body;
    const success = await UserService.updateProfile(userId, updates);
    res.json({ success });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

// Get Discovery Profiles
router.get('/discovery/:userId', async (req, res) => {
  try {
    const profiles = await UserService.getDiscoveryProfiles(parseInt(req.params.userId));
    res.json(profiles);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch profiles' });
  }
});

// Record Swipe
router.post('/swipe', async (req, res) => {
  try {
    const { swiperId, swipedId, direction } = req.body;
    const isMatch = await MatchService.recordSwipe(swiperId, swipedId, direction);
    res.json({ success: true, isMatch });
  } catch (error) {
    res.status(500).json({ error: 'Failed to record swipe' });
  }
});

// Get Matches
router.get('/matches/:userId', async (req, res) => {
  try {
    const matches = await MatchService.getMatches(parseInt(req.params.userId));
    res.json(matches);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch matches' });
  }
});

// Report User
router.post('/report', async (req, res) => {
  try {
    const { reporterId, reportedId, reason } = req.body;
    await UserService.addReport(reporterId, reportedId, reason);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to submit report' });
  }
});

// Content Filter Check
router.post('/filter-message', async (req, res) => {
  try {
    const { text, messageCount } = req.body;
    const result = ContentFilter.filterMessage(text, messageCount);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Filter error' });
  }
});

// Upload Verification Video
router.post('/verification/upload', async (req, res) => {
  try {
    const { userId, videoUrl, ipAddress, deviceInfo } = req.body;
    
    await UserService.updateProfile(userId, {
      verification_video_url: videoUrl,
      ip_address: ipAddress,
      device_info: deviceInfo,
      verification_status: 'pending'
    });

    res.json({ success: true, message: 'Verification submitted for review' });
  } catch (error) {
    res.status(500).json({ error: 'Upload failed' });
  }
});

export default router;
