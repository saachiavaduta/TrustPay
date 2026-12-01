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

All three platforms are required, in this exact development priority:

1. **Native Android application** — First priority.
2. **Mobile web application** — Second priority.
3. **Desktop web application** — Third priority.

### Platform requirements

- Android must provide a proper native app experience.
- Mobile web must be independently designed for mobile browsers, not merely a compressed desktop layout.
- Desktop web must be fully functional and polished.
- Public payment links and client portals must work in mobile and desktop browsers without requiring the Android app.
- All platforms must use the same backend, database, authentication, authorization and business rules.
- User accounts, projects, agreements, payment statuses and revisions must remain synchronized across devices.
- Platform-specific interfaces are allowed; separate business logic and payment rules are not.

**Development and testing priority:** Android → mobile web → desktop web.

---

## 3. TECHNICAL ARCHITECTURE

TrustPay uses two frontend applications connected to one shared backend.

### Android
- React Native
- Expo and Expo Router
- React Native StyleSheet
- Expo SecureStore, Notifications, Document Picker and FileSystem
- Deep linking
- Native navigation and device capabilities

### Web
- React
- Vite
- React Router
- Plain CSS initially
- Reusable responsive components
- Mobile-first layouts, followed by desktop layouts
- Browser-based authentication and secure session handling

### Shared backend
- Node.js
- Express.js
- REST APIs
- Authentication and authorization middleware
- Input validation and centralized error handling
- Shared business services and state-transition rules
- Logging, audit records and background workers

### Database and storage
- Supabase PostgreSQL
- Supabase Auth
- Supabase Storage
- Row Level Security (RLS)
- Database migrations
- Private file storage

### Development and deployment
- VS Code
- Git and GitHub
- Android Studio and Expo EAS
- Vercel for web
- Render for backend

### Architecture principle

The Android app and web application may have different interfaces, but they must consume the same backend APIs and follow the same business rules. Avoid duplicating payment, revision, authorization or release logic in frontend applications.

---

## 4. NON-NEGOTIABLE ENGINEERING RULES

1. Design for multiple currencies from the beginning.
2. Store monetary amounts as integer minor units, never floating-point values.
3. Store an explicit ISO currency code with every monetary amount.
4. Handle currency-specific precision correctly.
5. Keep original deliverables in private storage. Use separate watermarked previews.
6. Generate short-lived signed download URLs only after backend authorization.
7. Enforce payment status, revision limits and release conditions on the backend.
8. Never trust frontend payment-success messages.
9. Never expose private keys, service-role keys or backend secrets in frontend code.
10. Maintain audit records for sensitive actions and state changes.
11. Prevent duplicate payment, webhook and release events.
12. Use reusable components and keep business logic separate from UI code.
13. Validate inputs and test important backend workflows.
14. Apply consistent authorization and ownership checks across all platforms.
15. Keep development, testing and production environments separate.
16. Protect user data, files, sessions and sensitive operations.

**Currency examples:**
- ₹15,000 = 1,500,000 paise
- $200 = 20,000 cents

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

The frontend applications communicate with the shared backend through configured API URLs.

Local environment files must remain private and must never be committed. Only safe `.env.example` files should be tracked.

Shared API contracts, validation rules, authentication requirements and business logic must remain consistent across platforms.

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
   - API URL configuration.
   - API response conventions.
   - Environment separation.
   - Shared documentation.
   - Git workflow.
7. Git and GitHub setup.
8. Free development tools and Android environment.

**Completion verification:**
- Android development environment and emulator verified.
- Web development environment verified.
- Backend started and health endpoint tested.
- Android-to-backend and web-to-backend connections tested.
- Environment variables and Git ignore rules checked.
- Shared API conventions and Git workflow documented.
- Three-platform development priority and shared architecture established.

**Note:** Phase 01 establishes the development foundations. It does not mean all three platform experiences have already been built. Physical USB debugging remains an optional deferred check; emulator testing works.

## PHASE 02 — DATABASE ARCHITECTURE

1. Set up Supabase project and configure development access.
2. Design the complete database ER diagram before implementation.
3. Identify entities, relationships and ownership rules.
4. Create user and profile tables.
5. Create projects and project-agreement tables.
6. Create payment-link and deliverable tables.
7. Create revision-management tables.
8. Create payment and simulated escrow records.
9. Create vault, dispute and audit-log tables.
10. Design multi-currency data types and currency precision.
11. Add relationships, indexes, constraints and validation.
12. Configure Row Level Security policies.
13. Plan database migrations, backups and recovery.
14. Test schema integrity, permissions and important database operations.

**Requirement:** The database must support all three platforms through one shared source of truth.

## PHASE 03 — AUTHENTICATION & USER MANAGEMENT

1. Integrate Supabase authentication.
2. Implement registration and login.
3. Implement secure session management.
4. Create user profiles.
5. Implement password recovery.
6. Define creator, client and administrative roles.
7. Implement role-based authorization.
8. Create protected routes on Android and web.
9. Implement backend authentication middleware.
10. Configure secure Android token storage.
11. Configure appropriate browser session and cookie security.
12. Test login, logout, session expiry and account recovery across platforms.

## PHASE 04 — CREATOR DASHBOARD

1. Plan dashboard information architecture and navigation.
2. Build project overview.
3. Display payment and earnings summaries.
4. Display active and completed projects.
5. Display pending actions and notifications.
6. Build the Android dashboard first.
7. Build a dedicated mobile web dashboard.
8. Build the desktop web dashboard.
9. Create reusable interface components where appropriate.
10. Keep dashboard information and actions synchronized across platforms.

## PHASE 05 — SMART PAYMENT-LINK GENERATOR

1. Create and manage payment links.
2. Add project descriptions and amounts.
3. Support multiple currencies.
4. Define deliverables and deadlines.
5. Configure revision allowances.
6. Define payment and release conditions.
7. Generate secure, unique public links.
8. Build client-facing payment-link pages.
9. Ensure public links work without requiring app installation.
10. Support Android deep linking where appropriate.
11. Implement link creation, editing, expiry and access control.
12. Test the complete creator-to-client workflow.

## PHASE 06 — CLIENT PORTAL & AGREEMENTS

1. Implement public client payment-link access.
2. Display project and agreement details.
3. Implement agreement review and acceptance.
4. Track project status.
5. Build creator and client views.
6. Build a dedicated mobile browser experience.
7. Build the desktop browser experience.
8. Support Android access where appropriate.
9. Implement backend validation and access control.
10. Synchronize agreement status and project updates across platforms.
11. Test agreement acceptance and unauthorized access prevention.

## PHASE 07 — PAYMENT & ESCROW ENGINE

1. Build simulated payment processing.
2. Create payment status tracking.
3. Implement simulated escrow states.
4. Handle payment confirmation through trusted backend operations.
5. Implement payment and project state transitions.
6. Define valid transaction state changes.
7. Prevent duplicate transactions and events through idempotency.
8. Maintain transaction history and audit logs.
9. Synchronize payment status across platforms.
10. Prepare architecture for future approved payment providers.
11. Test successful, failed, repeated and invalid payment operations.

**Important:** No real-money escrow or fund custody in the MVP.

## PHASE 08 — REVISION MANAGEMENT

1. Define revision limits in agreements.
2. Track revision requests.
3. Enforce revision counts on the backend.
4. Maintain revision history.
5. Notify both parties of revision updates.
6. Support paid additional revision rounds.
7. Synchronize revision information across platforms.
8. Test revision-limit enforcement and unauthorized modifications.

## PHASE 09 — SECURE DELIVERABLE VAULT

1. Configure private Supabase Storage.
2. Implement secure uploads from Android and web.
3. Upload and store original deliverables privately.
4. Generate separate watermarked previews.
5. Restrict access to original files.
6. Implement backend authorization.
7. Generate short-lived signed URLs.
8. Unlock deliverables according to payment and release conditions.
9. Support secure viewing and downloads across platforms.
10. Test unauthorized access, file permissions and upload failures.

## PHASE 10 — AUTOMATED RELEASE ENGINE

1. Define release conditions.
2. Create background worker or scheduler.
3. Implement automatic release rules.
4. Handle project deadlines.
5. Prevent duplicate releases through idempotent operations.
6. Record release events.
7. Notify relevant users through supported channels.
8. Synchronize release status across platforms.
9. Implement failure recovery and retry handling.
10. Test release conditions and edge cases.

## PHASE 11 — DISPUTE RESOLUTION

1. Allow dispute creation.
2. Store dispute details and evidence.
3. Support evidence uploads from supported platforms.
4. Track dispute status.
5. Implement dispute workflows.
6. Add creator and client communication.
7. Restrict automatic release during eligible disputes.
8. Maintain dispute audit history.
9. Synchronize dispute status across platforms.
10. Test dispute permissions and resolution workflows.

## PHASE 12 — SOCIAL MEDIA VERIFICATION (POST-MVP)

1. Research official platform APIs.
2. Design creator social-account linking.
3. Implement supported account verification.
4. Store verification status securely.
5. Support account management across platforms.
6. Respect platform policies, permissions and API restrictions.

No unauthorized scraping.

## PHASE 13 — INVOICES & FINANCIAL TOOLS (POST-MVP)

1. Invoice generation through shared backend services.
2. Payment summaries.
3. Earnings and transaction reports.
4. Multi-currency financial records.
5. Downloadable invoice documents.
6. Invoice access on Android, mobile web and desktop web.
7. Tax-related features after professional legal and tax validation.

## PHASE 14 — ADMIN & ANALYTICS

1. Admin dashboard.
2. User and project management.
3. Transaction monitoring.
4. Dispute monitoring.
5. Platform activity analytics.
6. Audit-log review.
7. Administrative role permissions.
8. Security and abuse monitoring.
9. Cross-platform reporting from shared data.
10. Administrative action logging and access restrictions.

## PHASE 15 — TESTING, SECURITY & DEPLOYMENT

1. Unit and integration testing.
2. Backend API and database testing.
3. Android device and emulator testing.
4. Mobile browser testing.
5. Desktop browser testing.
6. End-to-end workflow testing.
7. Cross-platform synchronization testing.
8. Authentication and authorization testing.
9. Storage and file-access security testing.
10. Performance, accessibility and error-handling checks.
11. Production environment configuration.
12. Configure monitoring, logging, backups and recovery procedures.
13. Deploy backend and web application.
14. Prepare Android release builds.
15. Verify important feature parity across all three platforms.
16. Final documentation and launch checklist.

---

## 7. CURRENT DEVELOPMENT STATUS

### Phase 01 — Foundation & Development Environment

**Status: COMPLETE**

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
- Project context updated and pushed to GitHub.

**Deferred optional check:** Physical Android USB debugging is pending a suitable data-transfer cable. This does not block development because emulator testing is working.

---

## 8. DEVELOPMENT WORKFLOW

### Running development services

Keep these three terminals running when working:

1. **Backend:** `server/` — `npm start`
2. **Web:** `client/` — `npm run dev`
3. **Android:** `mobile/` — `npx expo start`

Use a separate terminal for Git commands and other project tasks when necessary.

### Development sequence

For features that affect multiple platforms:

1. Design and implement the shared backend logic.
2. Implement and test the Android experience.
3. Implement and test the mobile web experience.
4. Implement and test the desktop web experience.
5. Verify synchronized data and consistent behavior across platforms.

### Git workflow

- Make small, meaningful changes.
- Test before committing.
- Review changes using `git status` and `git diff`.
- Use descriptive commit messages.
- Push completed milestones to GitHub.
- Never commit `.env` files, credentials or private keys.
- Keep a working, recoverable milestone before major architectural changes.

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
9. Maintain one shared backend, database and set of business rules.
10. Do not skip security, database design, testing or backend validation.
11. Distinguish completed implementation from planned or deferred work.
12. Update this document when a phase or important architectural decision changes.

---

## 10. NEXT DEVELOPMENT TARGET

**PHASE 02 — DATABASE ARCHITECTURE**

The next step is to set up Supabase and plan the database before implementing application features.

We will first define the entities, relationships, data ownership, currency handling, security policies and ER diagram. Only after reviewing the design will we create tables and migrations.

The database must support multi-currency payments, agreements, revisions, secure deliverables, simulated escrow, disputes, audit history and synchronized access from all three platforms.

**TrustPay — Create. Deliver. Get Paid.**