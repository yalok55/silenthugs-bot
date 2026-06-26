# 🚀 Deployment Guide - Dategram India

## Free Hosting Setup (Zero Cost)

### 1. Database: Supabase (Free)

1. Go to [supabase.com](https://supabase.com)
2. Create new project
3. Get connection details from Settings → Database
4. Update `.env`:
   ```
   DB_HOST=db.xxx.supabase.co
   DB_PORT=5432
   DB_USER=postgres
   DB_PASSWORD=your_password
   DB_NAME=postgres
   ```

### 2. Media Storage: Cloudinary (Free)

1. Sign up at [cloudinary.com](https://cloudinary.com)
2. Get API credentials from Dashboard
3. Update `.env`:
   ```
   CLOUDINARY_CLOUD_NAME=xxx
   CLOUDINARY_API_KEY=xxx
   CLOUDINARY_API_SECRET=xxx
   ```

### 3. Backend: Railway.app (Free)

1. Install Railway CLI: `npm i -g @railway/cli`
2. Login: `railway login`
3. Initialize: `railway init`
4. Add environment variables:
   ```bash
   railway variables set BOT_TOKEN=xxx
   railway variables set MINI_APP_URL=https://yourapp.up.railway.app
   # Add all other variables
   ```
5. Deploy: `railway up`

### 4. Frontend: Vercel (Free)

1. Install Vercel CLI: `npm i -g vercel`
2. Build frontend: `npm run build`
3. Deploy: `cd dist/public && vercel`
4. Set custom domain (optional)

### 5. Configure Telegram Bot

1. Open @BotFather
2. Send `/setmenubutton`
3. Choose your bot
4. Set button text: "Open Dategram"
5. Set Web App URL: Your Vercel URL

## Alternative: Single Server Deployment

### Railway.app (All-in-One)

```bash
# Clone repo
git clone your-repo
cd dategram-india

# Install
npm install

# Build
npm run build

# Deploy to Railway
railway up
```

Railway will:
- Detect Node.js
- Run `npm install`
- Run `npm start`
- Assign public URL

## Environment Variables Checklist

Required for production:
- [x] `BOT_TOKEN` - From @BotFather
- [x] `MINI_APP_URL` - Your deployed URL
- [x] `DB_HOST` - Supabase host
- [x] `DB_PASSWORD` - Database password
- [x] `CLOUDINARY_*` - Media upload credentials
- [x] `RAZORPAY_*` - Payment gateway keys
- [x] `ADMIN_TELEGRAM_ID` - Your Telegram ID

## Post-Deployment Steps

1. **Test Video Upload:**
   - Start bot with `/start`
   - Complete verification
   - Check Cloudinary dashboard for video

2. **Configure Webhooks:**
   ```bash
   curl -X POST https://api.telegram.org/bot<TOKEN>/setWebhook \
     -H "Content-Type: application/json" \
     -d '{"url": "https://yourapp.railway.app/webhook"}'
   ```

3. **Test Admin Bot:**
   - Start admin bot
   - Check verification queue
   - Approve a test profile

4. **Payment Testing:**
   - Use Razorpay test mode
   - Test UPI payment flow
   - Verify webhook integration

## Monitoring

### Railway Dashboard
- View logs: `railway logs`
- Check metrics: Memory, CPU usage
- Monitor deployments

### Database
- Supabase dashboard for queries
- Table editor for manual edits
- SQL editor for analytics

## Scaling (When You Grow)

**Free Tier Limits:**
- Railway: 500 hours/month, 512MB RAM
- Supabase: 500MB database
- Cloudinary: 25 credits/month

**When to Upgrade:**
- 1000+ users → Railway Pro ($5/month)
- 10,000+ users → Dedicated database
- High video uploads → Cloudinary paid plan

## Troubleshooting

### Bot Not Responding
```bash
railway logs --tail 100
# Check for errors
```

### Database Connection Issues
```bash
# Test connection
psql -h db.xxx.supabase.co -U postgres -d postgres
```

### Video Upload Fails
- Check Cloudinary credentials
- Verify file size limits
- Test upload manually

## Security Checklist

- [x] HTTPS enabled (automatic with Railway/Vercel)
- [x] Environment variables secured (not in code)
- [x] Database credentials rotated
- [x] Admin bot token separate
- [x] CORS configured properly
- [x] Rate limiting enabled

## Backup Strategy

**Database:**
```bash
# Manual backup
pg_dump -h db.xxx.supabase.co -U postgres > backup.sql
```

**Automated:** Supabase has daily backups

**Verification Videos:** Cloudinary has built-in backup

---

**Need Help?** Open an issue or contact support@dategram.in
