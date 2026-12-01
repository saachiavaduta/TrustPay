# TRUSTPAY 2.0 — MASTER PROJECT CONTEXT

**Product:** TrustPay
**Tagline:** Create. Deliver. Get Paid.
**Product Type:** Payment-link, project-agreement and simulated escrow workflow platform
**Initial Market:** India (INR)
**Development Strategy:** Free-tier-first, Android-first, multi-platform

---

## 1. PRODUCT VISION

TrustPay helps freelancers and independent digital professionals manage projects, agreements, payments and deliverables through one secure platform.

**Target users:**
- Freelancers and independent professionals
- Content creators, influencers and UGC creators
- Designers, developers and digital service providers

**Core features:**
1. **Smart Payment Links** — Create payment links with project terms, deliverables, deadlines and payment conditions.
2. **Revision-Capped Contracts** — Define revision limits, track revision history and support paid additional revisions.
3. **Pay-to-Unlock Deliverable Vault** — Share watermarked previews while keeping original files private until release conditions are met.
4. **Payment and Release Workflow** — Track simulated payments, project completion and automatic release conditions.
5. **Client Portal** — Allow clients to review agreements, track progress and access deliverables.

**MVP limitation:** Payments and escrow are simulated. TrustPay will not claim to hold real customer funds. Real payment processing or escrow requires appropriate provider approval and legal and regulatory review.

---

## 2. PLATFORM STRATEGY

All three platforms are required, in this development priority:

1. **Native Android application** — First priority.
2. **Mobile web application** — Second priority.
3. **Desktop web application** — Third priority.

### Platform requirements

- Android must provide a proper native app experience.
- Mobile web must be designed specifically for mobile browsers, not simply a compressed desktop layout.
- Desktop web must be fully functional and polished.
- Public payment links must work in mobile and desktop browsers.
- All platforms must use the same backend, database, authentication, authorization and business rules.

Development and testing should generally follow Android → mobile web → desktop web.

---

## 3. TECHNICAL ARCHITECTURE

TrustPay uses two frontend applications connected to one shared backend.

### Android
- React Native
- Expo and Expo Router
- React Native StyleSheet
- Expo SecureStore, Notifications, Document Picker and FileSystem
- Deep linking

### Web
- React
- Vite
- React Router
- Plain CSS initially
- Responsive mobile-first design

### Backend
- Node.js
- Express.js
- REST APIs
- Authentication and authorization middleware
- Validation and centralized error handling
- Business services, logging and background workers

### Database and storage
- Supabase PostgreSQL
- Supabase Auth
- Supabase Storage
- Row Level Security (RLS)
- Database migrations

### Development and deployment
- VS Code
- Git and GitHub
- Android Studio and Expo EAS
- Vercel for web
- Render for backend

---

## 4. NON-NEGOTIABLE ENGINEERING RULES

1. Design for multiple currencies from the beginning.
2. Store monetary amounts as integer minor units, never floating-point values.
3. Store an explicit ISO currency code with every monetary amount.
4. Keep original deliverables in private storage. Use separate watermarked previews.
5. Generate short-lived signed download URLs only after backend authorization.
6. Enforce payment status, revision limits and release conditions on the backend.
7. Never trust frontend payment-success messages.
8. Never expose private keys, service-role keys or backend secrets in frontend code.
9. Maintain audit records for sensitive actions and state changes.
10. Prevent duplicate payment and release events.
11. Use reusable components and keep business logic separate from UI code.
12. Validate inputs and test important backend workflows.

**Currency examples:**
- ₹15,000 = 1,500,000 paise
- $200 = 20,000 cents

Currency precision must be handled according to the currency rather than assumed to be identical everywhere.

---

## 5. DEVELOPMENT STRUCTURE

Current repository structure:

```text
TrustPay/
│
├── client/              # React + Vite web application
├── mobile/              # React Native + Expo Android app
├── server/              # Node.js + Express backend
├── docs/                # Shared documentation
│
├── PROJECT_CONTEXT.md   # Master project context
├── README.md            # Project overview
└── .gitignore
```

The frontend applications must communicate with the shared backend through configured API URLs.

Local environment files must remain private and must never be committed. Only safe `.env.example` files should be tracked.

---

# 6. MASTER DEVELOPMENT ROADMAP

The following 15 phases form the official development roadmap. Complete each phase systematically before moving to the next. Post-MVP features must remain identified as such.

## PHASE 01 — FOUNDATION & DEVELOPMENT ENVIRONMENT

**Status: COMPLETE**

1. Environment verification.
2. Existing web frontend setup.
3. Project architecture.
4. Android application foundation.
5. Backend foundation.
6. Shared development architecture:
   - API URL configuration
   - API response conventions
   - Environment separation
   - Shared documentation
   - Git workflow
7. Git and GitHub setup.
8. Free development tools and Android environment.

## PHASE 02 — DATABASE ARCHITECTURE

1. Set up Supabase project.
2. Design the complete database ER diagram.
3. Create user and profile tables.
4. Create projects and project-agreement tables.
5. Create payment-link and deliverable tables.
6. Create revision-management tables.
7. Create payment and simulated escrow records.
8. Create vault and audit-log tables.
9. Add relationships, indexes, constraints and validation.
10. Configure Row Level Security policies.
11. Prepare database migrations and test the schema.

## PHASE 03 — AUTHENTICATION & USER MANAGEMENT

1. Supabase authentication integration.
2. Registration and login.
3. Session management.
4. User profiles.
5. Password recovery.
6. Role-based authorization.
7. Protected routes on Android and web.
8. Backend authentication middleware.

## PHASE 04 — CREATOR DASHBOARD

1. Dashboard layout and navigation.
2. Project overview.
3. Payment and earnings summary.
4. Active and completed projects.
5. Pending actions and notifications.
6. Android dashboard.
7. Mobile web dashboard.
8. Desktop web dashboard.

## PHASE 05 — SMART PAYMENT-LINK GENERATOR

1. Create payment links.
2. Add project descriptions and amounts.
3. Support multiple currencies.
4. Define deliverables and deadlines.
5. Configure revision allowances.
6. Define payment and release conditions.
7. Generate unique public links.
8. Build client-facing payment-link pages.
9. Test link creation, editing and access control.

## PHASE 06 — CLIENT PORTAL & AGREEMENTS

1. Public client payment-link access.
2. Project and agreement details.
3. Agreement review and acceptance.
4. Project status tracking.
5. Client and creator views.
6. Responsive mobile and desktop browser experience.
7. Backend validation and access control.

## PHASE 07 — PAYMENT & ESCROW ENGINE

1. Build simulated payment processing.
2. Create payment status tracking.
3. Implement simulated escrow states.
4. Handle payment confirmation.
5. Implement payment and project state transitions.
6. Prevent duplicate transactions and events.
7. Maintain transaction history and audit logs.
8. Prepare architecture for future approved payment providers.

**Important:** No real-money escrow or fund custody in the MVP.

## PHASE 08 — REVISION MANAGEMENT

1. Define revision limits in agreements.
2. Track revision requests.
3. Enforce revision counts on the backend.
4. Maintain revision history.
5. Notify both parties of revision updates.
6. Support paid additional revision rounds.
7. Test revision-limit enforcement.

## PHASE 09 — SECURE DELIVERABLE VAULT

1. Configure private Supabase Storage.
2. Upload original deliverables securely.
3. Generate separate watermarked previews.
4. Restrict access to original files.
5. Implement backend authorization.
6. Generate short-lived signed URLs.
7. Unlock deliverables according to payment and release conditions.
8. Test unauthorized access prevention.

## PHASE 10 — AUTOMATED RELEASE ENGINE

1. Define release conditions.
2. Create background worker or scheduler.
3. Implement automatic release rules.
4. Handle project deadlines.
5. Prevent duplicate releases.
6. Record release events.
7. Notify relevant users.
8. Test failure recovery and edge cases.

## PHASE 11 — DISPUTE RESOLUTION

1. Allow dispute creation.
2. Store dispute details and evidence.
3. Track dispute status.
4. Implement dispute workflows.
5. Add creator and client communication.
6. Restrict automatic release during eligible disputes.
7. Maintain dispute audit history.

## PHASE 12 — SOCIAL MEDIA VERIFICATION (POST-MVP)

1. Research official platform APIs.
2. Design creator social-account linking.
3. Implement supported account verification.
4. Store verification status securely.
5. Respect platform policies and permissions.

No unauthorized scraping.

## PHASE 13 — INVOICES & FINANCIAL TOOLS (POST-MVP)

1. Invoice generation.
2. Payment summaries.
3. Earnings and transaction reports.
4. Multi-currency financial records.
5. Downloadable invoice documents.
6. Tax-related features after professional legal and tax validation.

## PHASE 14 — ADMIN & ANALYTICS

1. Admin dashboard.
2. User and project management.
3. Transaction monitoring.
4. Dispute monitoring.
5. Platform activity analytics.
6. Audit-log review.
7. Administrative role permissions.
8. Security and abuse monitoring.

## PHASE 15 — TESTING, SECURITY & DEPLOYMENT

1. Unit and integration testing.
2. Backend API testing.
3. Android device and emulator testing.
4. Mobile browser testing.
5. Desktop browser testing.
6. End-to-end workflow testing.
7. Authentication and authorization testing.
8. Storage and file-access security testing.
9. Performance and error-handling checks.
10. Production environment configuration.
11. Deploy backend and web application.
12. Prepare Android release builds.
13. Final documentation and launch checklist.

---

## 7. CURRENT DEVELOPMENT STATUS

### Phase 01 — Foundation & Development Environment

<status>Complete</status>

| Part | Description | Status |
|---|---|---|
| 1 | Environment verification | Complete |
| 2 | Web frontend | Complete |
| 3 | Project architecture | Complete |
| 4 | Android foundation | Complete |
| 5 | Backend foundation | Complete |
| 6 | Shared development architecture | Complete |
| 7 | Git and GitHub | Complete |
| 8 | Free development tools | Complete |

### Verified setup

- React + Vite web application runs.
- Expo Android application runs on a physical device through Expo Go and on an Android emulator.
- Express backend runs on port 5000.
- Web-to-backend connection tested successfully.
- Android-to-backend connection tested successfully.
- Android Studio and required SDK tools installed.
- Android 16 emulator created and launched.
- ADB and Java verified.
- GitHub remote configured and changes pushed.
- Environment variables and `.gitignore` rules verified.
- API conventions and Git workflow documentation created.

**Deferred optional check:** Physical Android USB debugging is pending a suitable data-transfer cable. This does not block development because emulator testing is working.

---

## 8. DEVELOPMENT WORKFLOW

### Running development services

Keep these three terminals running when working:

1. **Backend:** `server/` — `npm start`
2. **Web:** `client/` — `npm run dev`
3. **Android:** `mobile/` — `npx expo start`

Use a separate terminal for Git commands and other project tasks when necessary.

### Git workflow

- Make small, meaningful changes.
- Test before committing.
- Review changes using `git status` and `git diff`.
- Use descriptive commit messages.
- Push completed milestones to GitHub.
- Never commit `.env` files, credentials or private keys.

---

## 9. PROJECT CONTINUATION RULES

1. Follow the official roadmap in order.
2. Work one part or clearly defined task at a time.
3. Explain what each task does and why it is needed.
4. Give exact file paths, commands and complete code where required.
5. Do not mark a task complete without verification.
6. Preserve working functionality when making changes.
7. Avoid unnecessary tools, paid services and terminal processes.
8. Keep Android, mobile web and desktop web requirements in view.
9. Do not skip security, database design or backend validation.
10. Update this document when a phase or important architectural decision changes.

---

## 10. NEXT DEVELOPMENT TARGET

**PHASE 02 — DATABASE ARCHITECTURE**

The next step is to set up Supabase and design the database before implementing application features. Database structure must support multi-currency payments, agreements, revisions, secure deliverables, simulated escrow, disputes and audit history from the beginning.

**TrustPay — Create. Deliver. Get Paid.**