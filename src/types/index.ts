// Core Types for Dategram India

export interface User {
  id: number;
  telegram_id: number;
  username?: string;
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  interested_in: 'male' | 'female' | 'both';
  city: string;
  bio: string;
  what_i_like?: string;
  what_i_looking_for?: string;
  profile_images: string[]; // Up to 9 images
  verification_video_url?: string;
  verification_status: 'pending' | 'approved' | 'rejected';
  verification_timestamp?: Date;
  ip_address?: string;
  device_info?: string;
  energy: number;
  diamonds: number;
  has_spicy_access: boolean;
  is_banned: boolean;
  report_count: number;
  created_at: Date;
  last_active: Date;
}

export interface Match {
  id: number;
  user1_id: number;
  user2_id: number;
  created_at: Date;
}

export interface Swipe {
  id: number;
  swiper_id: number;
  swiped_id: number;
  direction: 'left' | 'right';
  created_at: Date;
}

export interface Report {
  id: number;
  reporter_id: number;
  reported_id: number;
  reason: string;
  created_at: Date;
}

export interface Payment {
  id: number;
  user_id: number;
  amount: number;
  currency: string;
  package_type: string;
  payment_id: string;
  status: 'pending' | 'success' | 'failed';
  created_at: Date;
}

export interface VerificationPrompt {
  instruction: string;
  expectedAction: 'left' | 'right' | 'up' | 'down' | 'blink';
}
