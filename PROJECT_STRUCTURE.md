# 📁 Project Structure - Dategram India

## Overview

```
dategram-india/
├── src/                      # Backend (Node.js + TypeScript)
│   ├── bot/                  # Telegram Bot Logic
│   ├── config/               # Configuration & Database
│   ├── routes/               # API Routes
│   ├── services/             # Business Logic
│   └── types/                # TypeScript Definitions
├── public/                   # Frontend (React Mini App)
│   ├── src/
│   │   ├── components/       # React Components
│   │   ├── App.tsx           # Main App Component
│   │   └── main.tsx          # Entry Point
│   └── index.html
├── scripts/                  # Utility Scripts
├── dist/                     # Compiled Output (generated)
└── node_modules/             # Dependencies (generated)
```

## Backend Structure (`src/`)

### 🤖 `bot/`
- `index.ts` - Main bot (user-facing)
- `adminBot.ts` - Admin panel bot

**What it does:**
- Handles user commands (`/start`, `/balance`, etc.)
- Shows legal information
- Manages account deletion
- Admin verification approval queue

### ⚙️ `config/`
- `database.ts` - PostgreSQL connection & schema

**What it does:**
- Database connection pool
- Table creation & migrations
- Index optimization

### 🛣️ `routes/`
- `api.ts` - REST API endpoints

**Endpoints:**
- `GET /api/user/:telegramId` - Get user profile
- `POST /api/user/update` - Update profile
- `GET /api/discovery/:userId` - Get profiles to swipe
- `POST /api/swipe` - Record swipe (left/right)
- `GET /api/matches/:userId` - Get matched users
- `POST /api/report` - Report user
- `POST /api/verification/upload` - Upload verification video
- `POST /api/filter-message` - Check message for banned content

### 🧠 `services/`

#### `userService.ts`
- User CRUD operations
- Profile management
- Discovery algorithm (gender filtering)
- Report handling
- Data deletion (DPDP compliance)

#### `matchService.ts`
- Swipe recording
- Match detection (mutual right swipes)
- Match retrieval

#### `contentFilter.ts`
- Banned keyword detection
- Phone number blocking (first 3 messages)
- Safety compliance

### 📝 `types/`
- `index.ts` - TypeScript interfaces

**Interfaces:**
- `User` - Complete user profile
- `Match` - Match relationship
- `Swipe` - Swipe history
- `Report` - User report
- `Payment` - Transaction record

## Frontend Structure (`public/`)

### 🎨 `src/components/`

#### `VerificationScreen.tsx`
**The Core Feature!**
- Instagram-style oval overlay
- 5-step verification prompts:
  1. Turn Left 👈
  2. Turn Right 👉
  3. Look Up ☝️
  4. Look Down 👇
  5. Blink 👀
- MediaRecorder API for video capture
- Cloudinary upload integration
- IP & device info logging

#### `OnboardingFlow.tsx`
**3-Step Profile Setup:**
1. Basic Info (Name, Age, City)
2. Gender & Preferences
3. Gallery Upload (up to 9 photos) + Bio

#### `DiscoveryScreen.tsx`
**Swipe Interface:**
- Profile card with image carousel
- Bio & preferences display
- ✕ Dislike / 💘 Like buttons
- 🚩 Report button
- Match detection & notification

#### `MatchesScreen.tsx`
- Grid view of matched profiles
- Click to open chat (placeholder)
- Verified badge display

#### `ProfileScreen.tsx`
- User's own profile view
- Energy ⚡ & Diamonds 💎 display
- Edit profile button
- Buy currency buttons
- Delete account option
- Legal links footer

### 🎯 `App.tsx`
**Main App Logic:**
- User state management
- Screen routing
- Verification status checks
- Bottom navigation

**Flow:**
1. Load user from API
2. Check verification status:
   - Not started → `VerificationScreen`
   - Pending → "Under Review" message
   - Approved → `DiscoveryScreen`
   - Rejected → Retry verification
3. Navigate between Discovery / Matches / Profile

## Database Schema

### `users` Table
```sql
id                  SERIAL PRIMARY KEY
telegram_id         BIGINT UNIQUE
username            VARCHAR(255)
name                VARCHAR(255)
age                 INTEGER (CHECK >= 18)
gender              VARCHAR(20) (male/female/other)
interested_in       VARCHAR(20) (male/female/both)
city                VARCHAR(255)
bio                 TEXT
what_i_like         TEXT
what_i_looking_for  TEXT
profile_images      TEXT[] (up to 9)
verification_video_url  VARCHAR(500)
verification_status VARCHAR(20) (pending/approved/rejected)
verification_timestamp  TIMESTAMP
ip_address          VARCHAR(50)
device_info         TEXT
energy              INTEGER (default 200)
diamonds            INTEGER (default 0)
has_spicy_access    BOOLEAN
is_banned           BOOLEAN
report_count        INTEGER
created_at          TIMESTAMP
last_active         TIMESTAMP
```

### `matches` Table
```sql
id          SERIAL PRIMARY KEY
user1_id    INTEGER (FK → users)
user2_id    INTEGER (FK → users)
created_at  TIMESTAMP
UNIQUE(user1_id, user2_id)
```

### `swipes` Table
```sql
id          SERIAL PRIMARY KEY
swiper_id   INTEGER (FK → users)
swiped_id   INTEGER (FK → users)
direction   VARCHAR(10) (left/right)
created_at  TIMESTAMP
UNIQUE(swiper_id, swiped_id)
```

### `reports` Table
```sql
id          SERIAL PRIMARY KEY
reporter_id INTEGER (FK → users)
reported_id INTEGER (FK → users)
reason      TEXT
status      VARCHAR(20) (pending/resolved)
created_at  TIMESTAMP
```

### `payments` Table
```sql
id           SERIAL PRIMARY KEY
user_id      INTEGER (FK → users)
amount       DECIMAL(10,2)
currency     VARCHAR(10) (INR)
package_type VARCHAR(50)
payment_id   VARCHAR(255) UNIQUE
status       VARCHAR(20) (pending/success/failed)
created_at   TIMESTAMP
```

### `verification_logs` Table
**For Legal Compliance (180-day retention)**
```sql
id              SERIAL PRIMARY KEY
user_id         INTEGER (FK → users)
video_url       VARCHAR(500)
verified_at     TIMESTAMP
ip_address      VARCHAR(50)
device_info     TEXT
retention_until TIMESTAMP (verified_at + 180 days)
```

## Key Files

### Configuration
- `.env` - Environment variables
- `.env.example` - Template
- `tsconfig.json` - TypeScript config
- `vite.config.ts` - Frontend build config
- `package.json` - Dependencies

### Documentation
- `README.md` - Main documentation
- `QUICKSTART.md` - Get started in 5 minutes
- `DEPLOYMENT.md` - Free hosting guide
- `LEGAL_COMPLIANCE.md` - IT Rules & DPDP compliance
- `PROJECT_STRUCTURE.md` - This file

### Legal
- `public/legal/privacy.md` - Privacy Policy
- `public/legal/terms.md` - Terms of Service

## Data Flow

### New User Registration
1. User clicks `/start` in Telegram
2. Bot creates database entry
3. Mini App loads → Onboarding
4. User completes profile
5. Verification screen locks all features
6. User records 3D video
7. Video uploads to Cloudinary
8. Admin approves in Admin Bot
9. User gets access to Discovery

### Discovery & Matching
1. User opens Discovery
2. API filters profiles by gender preference
3. User swipes left/right
4. On right swipe: Check if mutual
5. If mutual → Create match
6. Show "It's a Match!" popup
7. Both users see each other in Matches

### Reporting System
1. User clicks 🚩 Report on profile
2. Reason submitted to API
3. `report_count` increments
4. If `report_count >= 3` → Auto-ban
5. Admin notified for review

## Security Features

### Content Filter
- Runs on every message
- Checks against banned keywords
- Blocks phone numbers in first 3 messages
- Returns `{ allowed: boolean, reason?: string }`

### Verification Security
- IP address logged
- Device fingerprint captured
- Video encrypted in transit
- Stored on Cloudinary (private)
- Admin-only access

### Data Protection
- Passwords not stored (Telegram auth)
- Encrypted database connections
- HTTPS only in production
- CORS configured
- Rate limiting (TODO)

## Extending the Project

### Add a New Feature

1. **Database:** Add table/column in `src/config/database.ts`
2. **Service:** Create logic in `src/services/yourFeature.ts`
3. **API:** Add route in `src/routes/api.ts`
4. **Frontend:** Create component in `public/src/components/`
5. **Type:** Add interface in `src/types/index.ts`

### Example: Add "Super Like" Feature

```typescript
// 1. Database
ALTER TABLE swipes ADD COLUMN is_super_like BOOLEAN DEFAULT FALSE;

// 2. Service (matchService.ts)
static async recordSuperLike(swiperId: number, swipedId: number) {
  await pool.query(
    'INSERT INTO swipes (swiper_id, swiped_id, direction, is_super_like) VALUES ($1, $2, $3, $4)',
    [swiperId, swipedId, 'right', true]
  );
}

// 3. API (api.ts)
router.post('/super-like', async (req, res) => {
  const { swiperId, swipedId } = req.body;
  await MatchService.recordSuperLike(swiperId, swipedId);
  res.json({ success: true });
});

// 4. Frontend (DiscoveryScreen.tsx)
<button className="action-btn super" onClick={handleSuperLike}>⭐</button>
```

---

**Questions?** Check the README or open an issue.
