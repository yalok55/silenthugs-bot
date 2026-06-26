# ⚡ Quick Start Guide - Dategram India

Get your dating bot running in 5 minutes!

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Set Up Database

### Option A: Local PostgreSQL

```bash
# Make sure PostgreSQL is running
# Database credentials are already in .env
npm run db:setup
```

### Option B: Supabase (Recommended)

1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Copy connection details to `.env`:
   ```
   DB_HOST=db.xxx.supabase.co
   DB_PASSWORD=your_supabase_password
   DB_NAME=postgres
   ```
4. Run: `npm run db:setup`

## Step 3: Configure Telegram Bot

Already done! Your bot token is in `.env`:
```
BOT_TOKEN=8965057485:AAFEdtxEq-IqThkdnlB4XnmcRsxlujUYXQo
BOT_USERNAME=SilentHugs_bot
```

## Step 4: Start Development Server

```bash
npm run dev
```

Server will start on `http://localhost:3000`

## Step 5: Test the Bot

1. Open Telegram
2. Search for `@SilentHugs_bot`
3. Send `/start`
4. Click "Open Dategram"

## Step 6: Set Up Admin Bot (Optional)

1. Get your Telegram ID:
   - Message `@userinfobot` on Telegram
   - Copy your ID
2. Update `.env`:
   ```
   ADMIN_TELEGRAM_ID=your_telegram_id
   ```
3. Restart server
4. Send `/start` to your main bot to access admin features

## What Works Out of the Box

✅ User registration
✅ Profile setup (basic)
✅ Database storage
✅ Bot commands
✅ Mini App interface

## What Needs Configuration

### 1. Video Upload (Cloudinary)

```bash
# Sign up at cloudinary.com
# Add to .env:
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Then implement in `public/src/components/VerificationScreen.tsx`:

```typescript
const uploadToCloudinary = async (blob: Blob): Promise<string> => {
  const formData = new FormData();
  formData.append('file', blob);
  formData.append('upload_preset', 'your_preset');
  
  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${process.env.CLOUDINARY_CLOUD_NAME}/video/upload`,
    { method: 'POST', body: formData }
  );
  
  const data = await res.json();
  return data.secure_url;
};
```

### 2. Payment Integration (Razorpay)

```bash
# Sign up at razorpay.com
# Add to .env:
RAZORPAY_KEY_ID=your_key_id
RAZORPAY_KEY_SECRET=your_secret
```

Create `src/routes/payment.ts`:

```typescript
import Razorpay from 'razorpay';

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!
});

router.post('/create-order', async (req, res) => {
  const { amount } = req.body;
  const order = await razorpay.orders.create({
    amount: amount * 100, // Convert to paise
    currency: 'INR'
  });
  res.json(order);
});
```

## Testing Verification Flow

Since Cloudinary isn't configured yet, the app will use a mock URL. To test:

1. Complete profile setup
2. Click "Start Verification"
3. Allow camera access
4. Follow the prompts (Left, Right, Up, Down, Blink)
5. Video will be "uploaded" (mock)
6. Status: Pending verification

## Admin Approval

If you set `ADMIN_TELEGRAM_ID`:

1. New verifications appear in admin bot
2. Click ✅ to approve or ❌ to reject
3. User gets notified instantly

## Common Issues

### "Database connection failed"
- Check PostgreSQL is running: `psql -U postgres`
- Verify credentials in `.env`
- Try: `npm run db:setup` again

### "Bot not responding"
- Verify `BOT_TOKEN` is correct
- Check bot is not already running elsewhere
- Restart: Stop server (Ctrl+C) and `npm run dev`

### "Mini App won't open"
- Ensure server is running on port 3000
- Check `MINI_APP_URL` in `.env`
- For production, use your deployed URL

## Next Steps

1. **Deploy:** See `DEPLOYMENT.md` for free hosting
2. **Customize:** Edit UI in `public/src/components/`
3. **Add Features:** Extend `src/services/` modules
4. **Legal:** Update contact emails in legal docs
5. **Go Live:** Configure payments & video upload

## Development Workflow

```bash
# Start backend + bot
npm run dev

# In another terminal, start frontend dev server
cd public
npx vite

# Access at http://localhost:3000
```

## Production Build

```bash
npm run build
npm start
```

## Need Help?

- Check `README.md` for full documentation
- Review `DEPLOYMENT.md` for hosting guide
- See `LEGAL_COMPLIANCE.md` for compliance

---

**You're all set! Start building India's most trusted dating platform 🇮🇳**
