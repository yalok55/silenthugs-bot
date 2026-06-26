# 🛡️ Legal Compliance Guide - Dategram India

## IT Rules 2021 Compliance

### 1. Grievance Redressal Mechanism ✅

**Requirement:** Appoint a Grievance Officer and publish contact details

**Implementation:**
- Email: support@dategram.in
- Response time: 24 hours
- Published in: Bot's `/start` command, Terms page, Privacy page

**Code Location:** `src/bot/index.ts` (Legal section)

### 2. Content Moderation ✅

**Requirement:** Proactive monitoring and user complaint mechanism

**Implementation:**
- Report button on every profile
- Auto-ban after 3 reports
- Keyword filtering (escort, paid, money)
- Manual admin review queue

**Code Location:** 
- `src/services/contentFilter.ts`
- `src/bot/adminBot.ts`

### 3. User Verification ✅

**Requirement:** Reasonable efforts to verify user identity

**Implementation:**
- Mandatory 3D video verification
- Face detection with movement prompts
- IP logging during verification
- Device info capture

**Code Location:** `public/src/components/VerificationScreen.tsx`

## DPDP Act 2023 Compliance

### 1. Data Minimization ✅

**Principle:** Collect only necessary data

**Implementation:**
- Profile pictures are OPTIONAL
- Only essential fields required
- No excessive personal data

### 2. Purpose Limitation ✅

**Principle:** Use data only for stated purpose

**Implementation:**
- Verification video used ONLY for identity proof
- No sharing with third parties
- No commercial use of user data

### 3. Right to Delete ✅

**Principle:** Users can delete their data

**Implementation:**
- `/delete_account` command
- One-click deletion from profile
- 180-day retention (legal requirement)
- Auto-purge after 180 days

**Code Location:** `src/services/userService.ts` → `deleteUserData()`

### 4. Data Security ✅

**Principle:** Protect user data

**Implementation:**
- Encrypted storage
- Secure HTTPS connections
- Access controls
- Audit logs

### 5. Transparency ✅

**Principle:** Inform users about data usage

**Implementation:**
- Clear Privacy Policy
- Consent during onboarding
- Notification before verification

## Section 67 IT Act (Obscenity) Compliance

### Prevention Measures ✅

1. **Keyword Filter:**
   - Blocks: porn, nude, sex for cash, escort
   - Auto-flags suspicious messages
   
2. **User Agreement:**
   - Clearly states no pornography policy
   - Warning during Spicy Mode access

3. **Reporting System:**
   - Easy report button
   - Admin review within 24 hours

4. **Intermediary Defense:**
   - We don't monitor private chats
   - Action taken on reports
   - User-generated content disclaimer

**Code Location:** `src/services/contentFilter.ts`

## Evidence Management (Police Requests)

### What We Store ✅

For each user:
1. Video verification (Cloudinary URL)
2. IP address during verification
3. Device information
4. Timestamp of all actions
5. Report history

### Retention Policy ✅

- **Active users:** Data retained
- **Deleted accounts:** 180 days
- **After 180 days:** Permanent deletion

### Legal Export ✅

Admin can export user data for law enforcement:
- User profile
- Verification video
- IP logs
- Activity timeline

**Code Location:** `src/bot/adminBot.ts` (User Lookup feature)

## Anti-Money Laundering (Payments)

### Compliance ✅

1. **Payment Gateway:** Razorpay/Cashfree (RBI compliant)
2. **Transaction Records:** All payments logged
3. **GST Ready:** Invoice generation support
4. **Refund Policy:** Clearly stated

## Consumer Protection

### Transparent Pricing ✅

- Clear package descriptions
- No hidden charges
- Refund policy published

### Fair Terms ✅

- User-friendly language
- No unfair clauses
- Right to terminate anytime

## Age Verification

### 18+ Gate ✅

1. Self-declaration during onboarding
2. Video verification (visual age check)
3. Ban on detection of minors

**Liability:** Users declare they are 18+. Platform is intermediary.

## Privacy by Design

### Technical Measures ✅

1. **Encryption:** At rest and in transit
2. **Access Control:** Role-based permissions
3. **Audit Logs:** All admin actions logged
4. **Data Isolation:** User data segregated

## Incident Response Plan

### Data Breach Protocol

1. Notify affected users within 72 hours
2. Report to authorities if required
3. Assess damage and fix vulnerability
4. Update security measures

### Harassment Complaint

1. User reports via Report button
2. Admin reviews within 24 hours
3. Suspend reported user if valid
4. Notify reporter of action taken

## Regular Audits

### Quarterly Checklist

- [ ] Review reported users
- [ ] Check verification approval rate
- [ ] Audit content filter logs
- [ ] Update legal documents if needed
- [ ] Test data deletion flow
- [ ] Verify backup integrity

## Contact Information

**Grievance Officer:** support@dategram.in
**Privacy Officer:** privacy@dategram.in
**Legal Notices:** legal@dategram.in

---

**Last Updated:** December 2024
**Next Review:** March 2025
