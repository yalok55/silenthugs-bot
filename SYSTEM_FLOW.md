# 🔄 System Flow Diagrams - Dategram India

## 1. User Journey Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                     NEW USER ARRIVES                             │
└────────────────────┬────────────────────────────────────────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  Telegram Bot /start   │
        │  @SilentHugs_bot       │
        └────────────┬───────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  Click "Open Dategram" │
        │  (Mini App Opens)      │
        └────────────┬───────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  Onboarding Step 1     │
        │  Name, Age, City       │
        └────────────┬───────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  Onboarding Step 2     │
        │  Gender & Preferences  │
        └────────────┬───────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  Onboarding Step 3     │
        │  Photos & Bio          │
        └────────────┬───────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  🔒 VERIFICATION GATE  │
        │  (App Locked)          │
        └────────────┬───────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  3D Video Verification │
        │  • Oval Overlay        │
        │  • Turn Left           │
        │  • Turn Right          │
        │  • Look Up             │
        │  • Look Down           │
        │  • Blink               │
        └────────────┬───────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  Upload to Cloudinary  │
        │  + IP + Device Log     │
        └────────────┬───────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  Status: PENDING       │
        │  "Under Review"        │
        └────────────┬───────────┘
                     │
        ┌────────────┴───────────┐
        │                        │
        ▼                        ▼
┌──────────────┐        ┌──────────────┐
│ Admin Bot    │        │ Waiting...   │
│ Reviews      │        │              │
│ • ✅ Approve │        │              │
│ • ❌ Reject  │        │              │
└──────┬───────┘        └──────────────┘
       │
       │ (Approved)
       ▼
┌────────────────────────┐
│  🎉 ACCESS GRANTED     │
│  Discovery Unlocked    │
└────────┬───────────────┘
         │
         ▼
┌────────────────────────┐
│  Swipe Profiles        │
│  • Left = Nope         │
│  • Right = Like        │
│  • 🚩 = Report         │
└────────┬───────────────┘
         │
         │ (Right Swipe)
         ▼
    ┌─────────┐
    │ Mutual? │
    └────┬────┘
         │
    ┌────┴────┐
    │         │
    NO        YES
    │         │
    ▼         ▼
  Keep   💘 IT'S A MATCH! 💘
  Swiping     │
              ▼
         ┌──────────┐
         │  Chat    │
         │ (Future) │
         └──────────┘
```

## 2. Verification System Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    VERIFICATION PROCESS                      │
└─────────────────┬───────────────────────────────────────────┘
                  │
                  ▼
    ┌─────────────────────────┐
    │  User Clicks "Start     │
    │  Verification"          │
    └────────┬────────────────┘
             │
             ▼
    ┌─────────────────────────┐
    │  Request Camera Access  │
    └────────┬────────────────┘
             │
             ▼
    ┌─────────────────────────┐
    │  Show Oval Overlay      │
    │  (SVG Face Mask)        │
    └────────┬────────────────┘
             │
             ▼
    ┌─────────────────────────┐
    │  Start Recording        │
    │  (MediaRecorder API)    │
    └────────┬────────────────┘
             │
             ▼
    ┌─────────────────────────┐
    │  Prompt 1: Turn Left 👈 │
    │  (3 seconds)            │
    └────────┬────────────────┘
             │
             ▼
    ┌─────────────────────────┐
    │  Prompt 2: Turn Right 👉│
    │  (3 seconds)            │
    └────────┬────────────────┘
             │
             ▼
    ┌─────────────────────────┐
    │  Prompt 3: Look Up ☝️   │
    │  (3 seconds)            │
    └────────┬────────────────┘
             │
             ▼
    ┌─────────────────────────┐
    │  Prompt 4: Look Down 👇 │
    │  (3 seconds)            │
    └────────┬────────────────┘
             │
             ▼
    ┌─────────────────────────┐
    │  Prompt 5: Blink 👀     │
    │  (3 seconds)            │
    └────────┬────────────────┘
             │
             ▼
    ┌─────────────────────────┐
    │  Stop Recording         │
    │  (Total: 15 seconds)    │
    └────────┬────────────────┘
             │
             ▼
    ┌─────────────────────────┐
    │  Create Video Blob      │
    │  (WebM format)          │
    └────────┬────────────────┘
             │
             ▼
    ┌─────────────────────────┐
    │  Upload to Cloudinary   │
    │  • Get secure URL       │
    │  • Store in database    │
    └────────┬────────────────┘
             │
             ▼
    ┌─────────────────────────┐
    │  Log Metadata           │
    │  • IP Address           │
    │  • Device Info          │
    │  • Timestamp            │
    │  • User ID              │
    └────────┬────────────────┘
             │
             ▼
    ┌─────────────────────────┐
    │  Insert to Database     │
    │  verification_logs      │
    │  retention_until =      │
    │  NOW() + 180 days       │
    └────────┬────────────────┘
             │
             ▼
    ┌─────────────────────────┐
    │  Notify Admin Bot       │
    │  "New Verification"     │
    └────────┬────────────────┘
             │
             ▼
    ┌─────────────────────────┐
    │  Show "Pending" Screen  │
    │  to User                │
    └─────────────────────────┘
```

## 3. Admin Verification Approval Flow

```
┌──────────────────────────────────────────────────────┐
│              ADMIN VERIFICATION QUEUE                 │
└────────────────────┬─────────────────────────────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  Admin Opens Admin Bot │
        │  /start                │
        └────────────┬───────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  Click "Pending        │
        │  Verifications"        │
        └────────────┬───────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  Load from Database    │
        │  WHERE status='pending'│
        └────────────┬───────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  Show User Card        │
        │  • Name, Age, City     │
        │  • Video Link          │
        │  • ✅ Approve          │
        │  • ❌ Reject           │
        └────────────┬───────────┘
                     │
        ┌────────────┴───────────┐
        │                        │
        ▼                        ▼
┌──────────────┐        ┌──────────────┐
│  ✅ APPROVE  │        │  ❌ REJECT   │
└──────┬───────┘        └──────┬───────┘
       │                       │
       ▼                       ▼
┌──────────────┐        ┌──────────────┐
│ UPDATE users │        │ UPDATE users │
│ SET          │        │ SET          │
│ status=      │        │ status=      │
│ 'approved'   │        │ 'rejected'   │
└──────┬───────┘        └──────┬───────┘
       │                       │
       ▼                       ▼
┌──────────────┐        ┌──────────────┐
│ Notify User  │        │ Notify User  │
│ "Approved!   │        │ "Rejected,   │
│  Start       │        │  Try Again"  │
│  Swiping"    │        │              │
└──────────────┘        └──────────────┘
```

## 4. Match Algorithm Flow

```
┌──────────────────────────────────────────────────────┐
│                  MATCH DETECTION                      │
└────────────────────┬─────────────────────────────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  User A Swipes Right   │
        │  on User B             │
        └────────────┬───────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  INSERT INTO swipes    │
        │  swiper_id = A         │
        │  swiped_id = B         │
        │  direction = 'right'   │
        └────────────┬───────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  Check: Did User B     │
        │  also swipe right      │
        │  on User A?            │
        └────────────┬───────────┘
                     │
        ┌────────────┴───────────┐
        │                        │
        ▼                        ▼
    ┌────────┐             ┌────────┐
    │   NO   │             │  YES   │
    └───┬────┘             └───┬────┘
        │                      │
        ▼                      ▼
┌───────────────┐    ┌────────────────┐
│ Do Nothing    │    │ Create Match!  │
│ Keep Swiping  │    │ INSERT INTO    │
│               │    │ matches        │
└───────────────┘    │ user1_id = A   │
                     │ user2_id = B   │
                     └────────┬───────┘
                              │
                              ▼
                     ┌────────────────┐
                     │ Return Match   │
                     │ Result to API  │
                     └────────┬───────┘
                              │
                              ▼
                     ┌────────────────┐
                     │ Show Popup:    │
                     │ "It's a Match!"│
                     └────────────────┘
```

## 5. Report & Ban System Flow

```
┌──────────────────────────────────────────────────────┐
│                  REPORT SYSTEM                        │
└────────────────────┬─────────────────────────────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  User Clicks 🚩        │
        │  on Profile            │
        └────────────┬───────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  Enter Reason          │
        │  (prompt dialog)       │
        └────────────┬───────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  POST /api/report      │
        │  reporter_id           │
        │  reported_id           │
        │  reason                │
        └────────────┬───────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  INSERT INTO reports   │
        └────────────┬───────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  UPDATE users SET      │
        │  report_count += 1     │
        └────────────┬───────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  Check: report_count   │
        │  >= 3?                 │
        └────────────┬───────────┘
                     │
        ┌────────────┴───────────┐
        │                        │
        ▼                        ▼
    ┌────────┐             ┌────────┐
    │   NO   │             │  YES   │
    └───┬────┘             └───┬────┘
        │                      │
        ▼                      ▼
┌───────────────┐    ┌────────────────┐
│ Store Report  │    │ AUTO-BAN USER  │
│ for Review    │    │ UPDATE users   │
│               │    │ SET            │
└───────────────┘    │ is_banned=TRUE │
                     └────────┬───────┘
                              │
                              ▼
                     ┌────────────────┐
                     │ Notify Admin   │
                     │ "User Banned   │
                     │  after 3       │
                     │  reports"      │
                     └────────────────┘
```

## 6. Data Flow Architecture

```
┌────────────────────────────────────────────────────────────────┐
│                        CLIENT (Telegram)                        │
│  ┌──────────────┐              ┌──────────────┐                │
│  │ Telegram Bot │              │  Mini App    │                │
│  │  (Telegraf)  │◄────────────►│  (React)     │                │
│  └──────┬───────┘              └──────┬───────┘                │
└─────────┼──────────────────────────────┼────────────────────────┘
          │                              │
          │ Bot Commands                 │ HTTP/HTTPS
          │ (/start, /balance)           │ REST API Calls
          │                              │
┌─────────▼──────────────────────────────▼────────────────────────┐
│                       SERVER (Node.js)                           │
│  ┌──────────────┐              ┌──────────────┐                 │
│  │   Bot        │              │  API Routes  │                 │
│  │   Handler    │              │  (Express)   │                 │
│  └──────┬───────┘              └──────┬───────┘                 │
│         │                             │                         │
│         └─────────┬───────────────────┘                         │
│                   │                                             │
│         ┌─────────▼─────────┐                                   │
│         │  Business Logic   │                                   │
│         │  (Services)       │                                   │
│         │  • UserService    │                                   │
│         │  • MatchService   │                                   │
│         │  • ContentFilter  │                                   │
│         └─────────┬─────────┘                                   │
└───────────────────┼─────────────────────────────────────────────┘
                    │
                    │ SQL Queries
                    │
┌───────────────────▼─────────────────────────────────────────────┐
│                   DATABASE (PostgreSQL)                          │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐           │
│  │  users  │  │ matches │  │ swipes  │  │ reports │           │
│  └─────────┘  └─────────┘  └─────────┘  └─────────┘           │
│  ┌─────────┐  ┌─────────────────────┐                          │
│  │payments │  │ verification_logs   │                          │
│  └─────────┘  └─────────────────────┘                          │
└──────────────────────────────────────────────────────────────────┘
                    │
                    │ (Reference Only)
                    │
┌───────────────────▼─────────────────────────────────────────────┐
│                   CLOUDINARY (Media Storage)                     │
│  ┌──────────────────────────────────────────┐                   │
│  │  Verification Videos (Encrypted)         │                   │
│  │  • video_user123_timestamp.webm          │                   │
│  │  • video_user456_timestamp.webm          │                   │
│  └──────────────────────────────────────────┘                   │
└──────────────────────────────────────────────────────────────────┘
```

## 7. Payment Flow (When Configured)

```
┌────────────────────────────────────────────────────────┐
│                  PAYMENT SYSTEM                         │
└────────────────────┬───────────────────────────────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  User Clicks           │
        │  "Buy Energy ⚡"        │
        └────────────┬───────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  Select Package        │
        │  • ₹29 - 200⚡         │
        │  • ₹99 - 5💎          │
        │  • ₹199 - VIP          │
        └────────────┬───────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  POST /api/payment     │
        │  Create Razorpay Order │
        └────────────┬───────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  Open Webview          │
        │  Razorpay Checkout     │
        └────────────┬───────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  User Pays via UPI     │
        │  (GPay/PhonePe)        │
        └────────────┬───────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  Razorpay Webhook      │
        │  POST /api/webhook     │
        └────────────┬───────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  Verify Signature      │
        │  (Security Check)      │
        └────────────┬───────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  UPDATE users SET      │
        │  energy += 200         │
        │  (or diamonds)         │
        └────────────┬───────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  INSERT INTO payments  │
        │  status = 'success'    │
        └────────────┬───────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  Notify User           │
        │  "Purchase Successful! │
        │   +200⚡"              │
        └────────────────────────┘
```

---

## Key Takeaways

1. **Verification is Central** - Everything locks until video is approved
2. **Admin Has Control** - Manual review of all verifications
3. **Safety First** - Multiple layers of moderation
4. **Compliance Built-in** - Legal requirements in every flow
5. **Simple UX** - Complex backend, simple user experience

These flows guide the entire application architecture and ensure compliance, safety, and user experience are maintained throughout.
