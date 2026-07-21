# 🚀 DATEGRAM INDIA - Complete Deployment Guide
## From Zero to Production (Design Arena Style)

---

## 📋 TABLE OF CONTENTS
1. [Project Overview](#project-overview)
2. [Required Accounts & Credentials](#required-accounts)
3. [Step-by-Step Setup](#step-by-step-setup)
4. [Cloud Deployment](#cloud-deployment)
5. [Testing & Launch](#testing-launch)
6. [Troubleshooting](#troubleshooting)

---

## 🎯 PROJECT OVERVIEW

**Project Name:** Dategram India  
**Type:** Telegram Mini App Dating Platform  
**Target Market:** India (18+ age)  
**Tech Stack:**
- **Backend:** Node.js + TypeScript + Express
- **Frontend:** React + TypeScript (Telegram Mini App)
- **Database:** PostgreSQL (Supabase Cloud)
- **Bot Framework:** Telegraf
- **Hosting:** Render.com / Railway.app

### 🌟 KEY FEATURES
✅ 3D Video Verification (Mandatory)  
✅ Swipe-based Matching (Tinder-style)  
✅ Energy System (200 free swipes/day)  
✅ Diamond Currency (Premium features)  
✅ Spicy Mode (18+ content - ₹99/month)  
✅ Content Filtering (AI + Manual)  
✅ Report & Ban System  
✅ Admin Panel  
✅ Payment Integration (Razorpay)  
✅ Legal Compliance (IT Rules 2021, DPDP Act 2023)

---

## 🔑 REQUIRED ACCOUNTS & CREDENTIALS

### 1️⃣ TELEGRAM BOT (FREE)
**Website:** https://t.me/BotFather

**Steps:**
1. Open Telegram app
2. Search: `@BotFather`
3. Send: `/newbot`
4. Enter bot name: `Dategram India`
5. Enter username: `YourBotName_bot` (must end with 'bot')
6. Copy the **BOT_TOKEN** (format: `1234567890:ABCdefGHIjklMNOpqrsTUVwxyz`)

**What You'll Get:**
```
BOT_TOKEN=1234567890:ABCdefGHIjklMNOpqrsTUVwxyz
BOT_USERNAME=YourBotName_bot
```

**Configure Bot Settings (Important):**
- Send to BotFather: `/setdomain`
- Select your bot
- Enter: `your-domain.onrender.com` (you'll get this after hosting)

---

### 2️⃣ SUPABASE DATABASE (FREE - 500MB)
**Website:** https://supabase.com

**Steps:**
1. Sign up with GitHub/Email
2. Click **"New Project"**
3. **Organization:** Create new or select existing
4. **Project Name:** `dategram-india`
5. **Database Password:** (Generate strong password - SAVE THIS!)
6. **Region:** South Asia (Mumbai) - **IMPORTANT for India**
7. **Pricing Plan:** Free
8. Click **"Create new project"** (wait 2-3 minutes)

**After Creation:**
1. Go to **"Project Settings"** (gear icon)
2. Click **"Database"**
3. Scroll to **"Connection Pooling"** section
4. Copy **Connection string** in **Transaction mode**

**What You'll Get:**
```
DB_HOST=aws-1-ap-south-1.pooler.supabase.com
DB_PORT=6543
DB_USER=postgres
DB_PASSWORD=your_generated_password
DB_NAME=postgres
```

**⚠️ IMPORTANT:** Use **Pooler connection** (port 6543), NOT direct connection (port 5432) for cloud hosting!

---

### 3️⃣ RENDER.COM HOSTING (FREE - 750 hours/month)
**Website:** https://render.com

**Steps:**
1. Sign up with **GitHub account** (recommended)
2. No credit card required for free tier
3. We'll configure this later in deployment section

**What You'll Get:**
```
Production URL: https://your-app-name.onrender.com
```

---

### 4️⃣ GITHUB ACCOUNT (FREE)
**Website:** https://github.com

**Steps:**
1. Sign up if you don't have account
2. We'll push code here for deployment

---

### 5️⃣ CLOUDINARY (FREE - 25GB storage)
**Website:** https://cloudinary.com

**Purpose:** Store user profile images & verification videos

**Steps:**
1. Sign up with Email
2. Go to Dashboard
3. Copy these credentials:

**What You'll Get:**
```
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=123456789012345
CLOUDINARY_API_SECRET=abcdefghijklmnopqrstuvwxyz
```

**⚠️ Optional for initial testing** - You can add this later

---

### 6️⃣ RAZORPAY PAYMENT (Test Mode FREE)
**Website:** https://razorpay.com

**Purpose:** Accept payments for premium features

**Steps:**
1. Sign up as business
2. Complete KYC (for live mode)
3. Go to **Settings → API Keys**
4. Generate **Test Mode** keys

**What You'll Get:**
```
RAZORPAY_KEY_ID=rzp_test_1234567890
RAZORPAY_KEY_SECRET=abcdefghijklmnopqrstuvwxyz
```

**⚠️ Optional for initial testing** - You can add this later

---

## 🛠️ STEP-BY-STEP SETUP

### PHASE 1: LOCAL SETUP (Your Computer)

#### Step 1: Install Required Software

**A) Node.js (v18 or higher)**
- Download: https://nodejs.org
- Install: Click "Next" in installer
- Verify: Open CMD and type:
  ```bash
  node --version
  ```
  Should show: `v18.x.x` or higher

**B) Git**
- Download: https://git-scm.com/download/win
- Install with default settings
- Verify:
  ```bash
  git --version
  ```

**C) Code Editor (VS Code)**
- Download: https://code.visualstudio.com
- Install it

---

#### Step 2: Get The Project Code

**Option A: If you have the project folder already**
```bash
cd C:\xampp\htdocs\silenthugsbot
```

**Option B: If starting fresh**
```bash
cd C:\xampp\htdocs
mkdir dategram-india
cd dategram-india
```

---

#### Step 3: Install Dependencies

```bash
npm install
```

Wait for completion (1-2 minutes).

---

#### Step 4: Configure Environment Variables

Create `.env` file in project root:

```bash
type nul > .env
```

Open `.env` in notepad and paste:

```env
# Telegram Bot
BOT_TOKEN=YOUR_BOT_TOKEN_HERE
BOT_USERNAME=YourBotName_bot
ADMIN_TELEGRAM_ID=123456789

# Database (Supabase)
DB_HOST=aws-1-ap-south-1.pooler.supabase.com
DB_PORT=6543
DB_USER=postgres
DB_PASSWORD=YOUR_SUPABASE_PASSWORD
DB_NAME=postgres

# Server
PORT=3000
NODE_ENV=development

# Mini App URL (Update after deployment)
MINI_APP_URL=http://localhost:3000

# Optional (Add later)
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=

# Limits
FREE_REACTIONS_PER_DAY=20
INITIAL_ENERGY=200
```

**Replace:**
- `YOUR_BOT_TOKEN_HERE` → Your actual bot token from BotFather
- `YOUR_SUPABASE_PASSWORD` → Your Supabase database password
- `ADMIN_TELEGRAM_ID` → Your Telegram user ID (get from @userinfobot)

---

#### Step 5: Setup Database Tables

```bash
npm run db:setup
```

**Expected Output:**
```
✅ Database initialized successfully
✅ Database setup complete!
```

**If Error:** Check your database credentials in `.env`

---

#### Step 6: Test Locally

```bash
npm run dev
```

**Expected Output:**
```
✅ Database connected
✅ Main bot started
🚀 Server running on port 3000
```

**⚠️ Note:** Bot won't work on localhost (Telegram requires HTTPS). This is just to verify code runs without errors.

Press `Ctrl+C` to stop the server.

---

### PHASE 2: GITHUB REPOSITORY

#### Step 1: Initialize Git

```bash
git init
git add .
git commit -m "Initial commit - Dategram India"
```

---

#### Step 2: Create GitHub Repository

1. Go to: https://github.com/new
2. **Repository name:** `dategram-india`
3. **Visibility:** Private (recommended) or Public
4. **DO NOT** initialize with README
5. Click **"Create repository"**

---

#### Step 3: Push Code to GitHub

Copy the commands from GitHub page (it will look like this):

```bash
git remote add origin https://github.com/YOUR_USERNAME/dategram-india.git
git branch -M main
git push -u origin main
```

**Replace `YOUR_USERNAME`** with your GitHub username.

---

### PHASE 3: CLOUD DEPLOYMENT (RENDER.COM)

#### Step 1: Create New Web Service

1. Go to: https://dashboard.render.com
2. Click **"New +"** → **"Web Service"**
3. Click **"Connect GitHub"** (if first time)
4. Select your repository: `dategram-india`

---

#### Step 2: Configure Service

**Fill these details:**

| Field | Value |
|-------|-------|
| **Name** | `dategram-india` (or any unique name) |
| **Region** | Singapore (closest to India) |
| **Branch** | `main` |
| **Runtime** | Node |
| **Build Command** | `npm install && npm run build` |
| **Start Command** | `npm start` |
| **Instance Type** | Free |

---

#### Step 3: Add Environment Variables

Click **"Add Environment Variable"** and add these **one by one**:

```
BOT_TOKEN = YOUR_BOT_TOKEN_HERE
BOT_USERNAME = YourBotName_bot
ADMIN_TELEGRAM_ID = 123456789

DB_HOST = aws-1-ap-south-1.pooler.supabase.com
DB_PORT = 6543
DB_USER = postgres
DB_PASSWORD = YOUR_SUPABASE_PASSWORD
DB_NAME = postgres

NODE_ENV = production
PORT = 3000

CLOUDINARY_CLOUD_NAME = your_cloud_name
CLOUDINARY_API_KEY = your_api_key
CLOUDINARY_API_SECRET = your_api_secret

RAZORPAY_KEY_ID = rzp_test_your_key
RAZORPAY_KEY_SECRET = your_secret

FREE_REACTIONS_PER_DAY = 20
INITIAL_ENERGY = 200
```

**⚠️ Important:**
- **Type values manually** (no copy-paste from multi-line text)
- **No extra spaces** before or after values
- **No quotes** around values
- Leave Cloudinary & Razorpay empty if not ready

---

#### Step 4: Deploy!

1. Click **"Create Web Service"**
2. Wait 3-5 minutes (first deployment takes time)
3. Watch the logs - should see:
   ```
   ✅ Build successful 🎉
   ✅ Database connected
   ✅ Main bot started
   🚀 Server running on port 3000
   ```

---

#### Step 5: Get Your Production URL

1. Top of page shows: `https://dategram-india.onrender.com` (or your chosen name)
2. **Copy this URL**

---

#### Step 6: Add MINI_APP_URL

1. Click **"Environment"** in left sidebar
2. Click **"Add Environment Variable"**
3. Key: `MINI_APP_URL`
4. Value: `https://dategram-india.onrender.com` (your URL from Step 5)
5. Click **"Save Changes"**
6. Wait 1-2 minutes for redeploy

---

### PHASE 4: CONFIGURE BOT IN TELEGRAM

#### Step 1: Set Bot Menu Button

1. Open Telegram
2. Go to @BotFather
3. Send: `/setmenubutton`
4. Select your bot
5. Send: `💘 Open Dating App`
6. Send your production URL: `https://dategram-india.onrender.com`

---

#### Step 2: Set Bot Commands

Send to BotFather: `/setcommands`  
Select your bot  
Paste this:

```
start - Launch Dategram dating app
profile - View your profile
matches - See your matches
help - Get help and support
```

---

#### Step 3: Set Bot Description

Send to BotFather: `/setdescription`  
Select your bot  
Paste:

```
Find your perfect match in India! 🇮🇳

✨ 3D Video Verification
💘 Smart Matching
🔒 Safe & Secure
🎁 Free to start

Swipe, Match, Connect! 💕
```

---

#### Step 4: Set Bot About Text

Send to BotFather: `/setabouttext`  
Select your bot  
Paste:

```
India's most trusted dating platform with mandatory video verification. Find genuine connections! 💘
```

---

## ✅ TESTING & LAUNCH

### Step 1: Test Your Bot

1. Open Telegram app
2. Search: `@YourBotName_bot`
3. Click **"Start"** button
4. Send: `/start`
5. You should see: **"💘 Open Dating App"** button
6. Click the button
7. Mini App should open inside Telegram!

---

### Step 2: Complete Onboarding Flow

1. Enter your name
2. Select age (18+)
3. Select gender
4. Select interested in
5. Enter city
6. Write bio
7. Upload profile photos (3-6 photos)
8. **Record 3D verification video** (turn head left-right-up-down)

---

### Step 3: Test Features

- ✅ Swipe on profiles
- ✅ Check matches
- ✅ Edit profile
- ✅ Report user
- ✅ Check energy system

---

## 🔧 TROUBLESHOOTING

### Issue 1: Bot Not Responding

**Symptoms:** Bot doesn't reply to /start

**Solutions:**
1. Check Render logs for errors
2. Verify BOT_TOKEN is correct
3. Ensure MINI_APP_URL is set
4. Check database connection

**How to Check Render Logs:**
- Go to Render dashboard
- Click your service
- Click "Logs" tab
- Look for errors (red text)

---

### Issue 2: Database Connection Error

**Symptoms:** `ENOTFOUND` or `Connection refused`

**Solutions:**
1. Use **Pooler connection** (port 6543), not direct (5432)
2. DB_USER must be just `postgres` (no project ID)
3. Check Supabase project is active (not paused)
4. Verify password is correct

**Correct Format:**
```
DB_HOST=aws-1-ap-south-1.pooler.supabase.com
DB_PORT=6543
DB_USER=postgres
```

---

### Issue 3: "Invalid URL" Error

**Symptoms:** `Only HTTPS links are allowed`

**Solution:**
- Bot MUST be hosted on cloud (Render/Railway)
- Localhost won't work with Telegram
- Ensure MINI_APP_URL starts with `https://`

---

### Issue 4: Mini App Doesn't Open

**Symptoms:** Button click does nothing

**Solutions:**
1. Clear Telegram cache
2. Verify MINI_APP_URL is correct in environment variables
3. Check if Render service is "Live" (green dot)
4. Test URL in browser - should show basic page

---

### Issue 5: Deployment Failed on Render

**Symptoms:** Build fails or crashes

**Solutions:**
1. Check if `package.json` has correct scripts
2. Verify `tsconfig.json` exists
3. Ensure all environment variables are set
4. Check logs for specific error message
5. Try **"Manual Deploy"** → **"Clear build cache & deploy"**

---

## 📊 PRODUCTION CHECKLIST

Before going live to users:

### Security
- [ ] Change all default passwords
- [ ] Set strong ADMIN_TELEGRAM_ID
- [ ] Enable Cloudinary (for video storage)
- [ ] Set up Razorpay (for payments)
- [ ] Review privacy policy
- [ ] Review terms of service

### Features
- [ ] Test video verification flow
- [ ] Test matching algorithm
- [ ] Test report system
- [ ] Test payment flow (if enabled)
- [ ] Test admin panel (if you have admin bot)

### Legal
- [ ] Add privacy policy link in bot
- [ ] Add terms of service link in bot
- [ ] Set up data deletion process (DPDP Act compliance)
- [ ] Add age verification (18+ only)

### Monitoring
- [ ] Set up error tracking (e.g., Sentry)
- [ ] Monitor database usage (Supabase dashboard)
- [ ] Monitor server uptime (Render dashboard)
- [ ] Set up backup system for database

---

## 🎯 NEXT STEPS AFTER DEPLOYMENT

### 1. Marketing
- Create Instagram page
- Create promotional content
- Share in Telegram groups
- Create demo video

### 2. Improvements
- Add more matching filters
- Improve verification system
- Add chat feature
- Add voice notes
- Add video calls

### 3. Monetization
- Enable Spicy Mode subscription (₹99/month)
- Add energy packs (₹49 for 500 swipes)
- Add diamond packs
- Add profile boost feature

### 4. Scale Up
- Upgrade Render plan (if traffic increases)
- Upgrade Supabase plan (if database grows)
- Add CDN for faster image loading
- Set up Redis for caching

---

## 📞 SUPPORT & RESOURCES

### Documentation
- Telegram Bot API: https://core.telegram.org/bots
- Telegram Mini Apps: https://core.telegram.org/bots/webapps
- Supabase Docs: https://supabase.com/docs
- Render Docs: https://render.com/docs

### Getting Help
- Telegram: @YourSupportUsername
- GitHub Issues: https://github.com/YOUR_USERNAME/dategram-india/issues

---

## 🎉 CONGRATULATIONS!

You've successfully deployed a complete dating platform! 🚀

**Your bot is now live at:** `@YourBotName_bot`

Share it with friends and start building your user base! 💪

---

**Created by:** [Your Name]  
**Version:** 1.0.0  
**Last Updated:** 2026-07-21

---

## 📝 QUICK REFERENCE

### All Credentials You Need (Save This!)

```
=== TELEGRAM ===
BOT_TOKEN: [From BotFather]
BOT_USERNAME: [From BotFather]
ADMIN_TELEGRAM_ID: [From @userinfobot]

=== DATABASE (SUPABASE) ===
DB_HOST: aws-1-ap-south-1.pooler.supabase.com
DB_PORT: 6543
DB_USER: postgres
DB_PASSWORD: [Your Supabase password]
DB_NAME: postgres

=== HOSTING (RENDER) ===
Production URL: https://your-app.onrender.com
Dashboard: https://dashboard.render.com

=== OPTIONAL ===
CLOUDINARY_CLOUD_NAME: [From Cloudinary]
CLOUDINARY_API_KEY: [From Cloudinary]
CLOUDINARY_API_SECRET: [From Cloudinary]

RAZORPAY_KEY_ID: [From Razorpay]
RAZORPAY_KEY_SECRET: [From Razorpay]
```

**🔒 Keep this information secure! Never share publicly!**
