# 🇮🇳 Dategram India - Telegram Mini App

**India's First 100% Video-Verified Dating Platform**

## 🌟 Key Features

- ✅ **Mandatory 3D Video Verification** - Instagram-style oval face scan with prompts
- 🔒 **Optional Profile Pictures** - Privacy-first approach
- 💘 **Smart Matching** - Gender & preference-based discovery
- 🚫 **Auto-Moderation** - Content filtering & 3-report ban system
- 📱 **Mini App** - Runs entirely within Telegram
- ⚡ **Energy System** - Free daily swipes with optional purchases
- 💎 **Diamond Currency** - Premium features (Spicy Mode)
- 🛡️ **Legal Compliance** - IT Rules 2021 & DPDP Act 2023

## 📋 Tech Stack

### Backend
- **Node.js + TypeScript** - Server runtime
- **Express** - API framework
- **Telegraf** - Telegram Bot SDK
- **PostgreSQL** - Database (via Supabase)
- **Cloudinary** - Media storage

### Frontend
- **React + TypeScript** - UI framework
- **Telegram WebApp SDK** - Mini App integration
- **MediaRecorder API** - Video verification

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL database
- Telegram Bot Token (from @BotFather)

### Installation

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your credentials

# Initialize database
npm run db:setup

# Start development server
npm run dev
```

### Environment Variables

```env
BOT_TOKEN=your_bot_token
MINI_APP_URL=http://localhost:3000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=dategram_india
```

## 📱 Bot Commands

- `/start` - Initialize bot & open Mini App
- `/balance` - Check Energy & Diamonds
- `/report` - Report abuse
- `/delete_account` - Delete all data
- `/support` - Contact support

## 🔐 Admin Panel

Separate Admin Bot for:
- Approve/reject video verifications
- Ban users
- View statistics
- Broadcast messages
- Revenue tracking

Set `ADMIN_BOT_TOKEN` in `.env` and your Telegram ID in `src/bot/adminBot.ts`

## 📊 Database Schema

- **users** - Profile data & verification status
- **matches** - Mutual right swipes
- **swipes** - All swipe history
- **reports** - User reports
- **payments** - Transaction records
- **verification_logs** - 180-day retention logs

## 🛡️ Security Features

1. **Content Filter** - Auto-blocks keywords: escort, paid, money
2. **Phone Number Block** - Prevents sharing in first 3 messages
3. **3-Report Ban** - Auto-suspension after 3 reports
4. **IP Logging** - Verification tracking for legal compliance
5. **Data Retention** - 180-day post-deletion storage

## 💰 Monetization

### Pricing Model
- **Trial Pack:** ₹29 for 200⚡
- **Spicy Pack:** ₹99 for 5💎 + Mature Mode access
- **VIP Weekly:** ₹199 for Unlimited Swipes + Verified Badge

### Payment Integration
- Razorpay / Cashfree
- UPI support (GPay, PhonePe)
- Instant credit via webhook

## 📜 Legal Compliance

### IT Rules 2021
- ✅ Grievance Officer appointed
- ✅ 24-hour complaint response
- ✅ Content moderation system
- ✅ User reporting mechanism

### DPDP Act 2023
- ✅ Data deletion on request
- ✅ 180-day retention policy
- ✅ Encrypted storage
- ✅ Privacy Policy disclosure

## 🚫 Prohibited Content

- Pornography (IT Act Sec 67)
- Escort/prostitution services
- Harassment & hate speech
- Fake profiles
- Commercial spam

## 📞 Support

**Grievance Officer:** support@dategram.in
**Privacy Concerns:** privacy@dategram.in
**Response Time:** 24-48 hours

## 📈 Deployment

### Free Hosting Options
- **Backend:** Railway.app / Render.com
- **Frontend:** Vercel
- **Database:** Supabase (free tier)
- **Media:** Cloudinary (free tier)

### Production Checklist
- [ ] Set production environment variables
- [ ] Configure Cloudinary API keys
- [ ] Set up payment gateway
- [ ] Add your Telegram ID to admin bot
- [ ] Deploy database migrations
- [ ] Test video upload flow
- [ ] Configure webhook URLs

## 📄 License

MIT License - See LICENSE file

## 🤝 Contributing

This is a private project. Contact the owner for collaboration.

---

**Built for the Indian market with ❤️**
