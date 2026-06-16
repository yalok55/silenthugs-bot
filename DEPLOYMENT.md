# 🚀 Silent Hugs - Deployment Guide

## 📦 Deploy to Render.com (100% Free)

### Step 1: Prepare Code for GitHub

1. **Install Git** (if not installed):
   - Download: https://git-scm.com/download/win
   - Install with default settings

2. **Initialize Git Repository:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Silent Hugs Bot"
   ```

3. **Create GitHub Repository:**
   - Go to: https://github.com/new
   - Repository name: `silenthugs-bot`
   - Make it Private
   - Click "Create repository"

4. **Push Code to GitHub:**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/silenthugs-bot.git
   git branch -M main
   git push -u origin main
   ```

---

### Step 2: Deploy Database (Supabase - Free)

1. **Go to Supabase:**
   - Website: https://supabase.com
   - Click "Start your project"
   - Sign in with GitHub

2. **Create New Project:**
   - Organization: Create new (any name)
   - Project Name: `silenthugs-db`
   - Database Password: (generate strong password - save it!)
   - Region: Choose nearest
   - Click "Create new project"

3. **Wait 2-3 minutes** for database to initialize

4. **Get Connection String:**
   - Go to Project Settings → Database
   - Copy "Connection string" (URI format)
   - It looks like: `postgresql://postgres:[password]@[host]:5432/postgres`

5. **Run Database Setup:**
   - Go to SQL Editor in Supabase
   - Copy contents of `database-schema.sql`
   - Paste and run

---

### Step 3: Deploy Backend (Render.com - Free)

1. **Go to Render:**
   - Website: https://render.com
   - Click "Get Started"
   - Sign in with GitHub

2. **Create New Web Service:**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select `silenthugs-bot`

3. **Configure Service:**
   - Name: `silenthugs-backend`
   - Environment: `Node`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Instance Type: `Free`

4. **Add Environment Variables:**
   Click "Advanced" → "Add Environment Variable"
   
   ```
   BOT_TOKEN=8965057485:AAFEdtxEq-IqThkdnlB4XnmcRsxlujUYXQo
   BOT_USERNAME=SilentHugs_bot
   MINI_APP_URL=https://silenthugs-backend.onrender.com
   DB_HOST=(from Supabase connection string)
   DB_PORT=5432
   DB_USER=postgres
   DB_PASSWORD=(your Supabase password)
   DB_NAME=postgres
   PORT=3000
   NODE_ENV=production
   FREE_REACTIONS_PER_DAY=20
   INITIAL_COINS=50
   ```

5. **Deploy:**
   - Click "Create Web Service"
   - Wait 5-10 minutes for build

6. **Get Your URL:**
   - After deployment: `https://silenthugs-backend.onrender.com`
   - Copy this URL

---

### Step 4: Update Bot with Production URL

1. **Update MINI_APP_URL:**
   - In Render dashboard → Environment
   - Change `MINI_APP_URL` to your Render URL
   - Click "Save Changes"
   - Service will auto-redeploy

---

### Step 5: Test Your Bot! 🎉

1. Open Telegram
2. Search: `@SilentHugs_bot`
3. Send: `/start`
4. Click: **🚀 Open Silent Hugs**
5. **IT WORKS!** 🎊

---

## ✅ Success Checklist

- [ ] Code pushed to GitHub
- [ ] Supabase database created
- [ ] Database schema deployed
- [ ] Render backend deployed
- [ ] Environment variables set
- [ ] Bot tested in Telegram
- [ ] Mini App opens successfully

---

## 🐛 Troubleshooting

### Issue: Build fails on Render
**Solution:** Check build logs, ensure all dependencies in package.json

### Issue: Database connection fails
**Solution:** Verify DB credentials in environment variables

### Issue: Bot doesn't respond
**Solution:** Check Render logs, ensure BOT_TOKEN is correct

### Issue: Mini App blank screen
**Solution:** Check browser console, verify MINI_APP_URL is set correctly

---

## 📊 What's Deployed

- ✅ Backend API (Express)
- ✅ Telegram Bot (Telegraf)
- ✅ Database (PostgreSQL on Supabase)
- ✅ Mini App UI (served from /public)

---

## 💰 Cost: $0/month

- Render: Free tier (750 hours/month)
- Supabase: Free tier (500MB database)
- Total: **100% FREE!**

---

## 🔄 Auto Deploy

Any push to GitHub main branch will auto-deploy to Render!

```bash
git add .
git commit -m "Update feature"
git push origin main
```

Render automatically rebuilds and redeploys. 🚀

---

**Made with ❤️ for Silent Hugs**
