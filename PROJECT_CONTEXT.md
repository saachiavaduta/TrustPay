# TRUSTPAY 2.0 — PROJECT CONTEXT
## Official Product, Architecture, Engineering Rules & Development Progress

**Product:** TrustPay
**Tagline:** Create. Deliver. Get Paid.
**Product Type:** Full-stack payment-link, project-agreement and escrow-style workflow platform.
**Primary Audience:** Freelancers, creators, influencers, UGC creators, designers, developers and independent digital professionals.
**Initial Market:** India (INR).
**Future Market:** International (USD, EUR, GBP and other currencies).
**Development Approach:** Android-first, web-inclusive, API-driven architecture.
**Development Budget:** ₹0 wherever realistically possible.

---

# 1. PRODUCT VISION

TrustPay is a secure platform that helps freelancers and creators protect their work, establish clear client agreements, control revisions and receive payment according to predefined project conditions.

The platform combines three signature features:

1. Smart Payment Links.
2. Revision-Capped Contracts.
3. Pay-to-Unlock Deliverable Vault.

These operate alongside a simulated escrow and automated release workflow.

### The problem TrustPay solves

Freelancers frequently experience:

- Clients refusing to pay after receiving completed work.
- Unclear project agreements.
- Unlimited revision requests.
- Clients disappearing after delivery.
- Payment disagreements.
- Unprotected delivery of original files.

TrustPay creates a structured workflow in which both parties understand the project terms, payment conditions, revision allowance and delivery process.

### Core product promise

- Creators establish clear agreements before starting work.
- Clients understand exactly what they are purchasing.
- Revision limits are transparent and enforced.
- Original deliverables remain protected.
- Payment and release conditions are traceable.
- Both parties can track project progress.

**Important:** The MVP uses simulated escrow. It does not hold real customer money. Actual payment-provider integration and any real-money escrow arrangement require appropriate provider approval, legal review and regulatory compliance.

---

# 2. CONFIRMED PRODUCT DECISIONS

| Decision | Confirmed choice |
|---|---|
| Product | TrustPay |
| Tagline | Create. Deliver. Get Paid. |
| Target market | India + International |
| Initial market | India |
| Initial currency | INR |
| Future currencies | USD, EUR, GBP, etc. |
| Mobile platform | Android |
| Mobile priority | Android first |
| Web platform | Fully developed web application |
| Backend | Node.js + Express |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth |
| File storage | Supabase Storage |
| Mobile framework | React Native + Expo |
| Web framework | React + Vite |
| Web styling | Plain CSS initially |
| Mobile styling | React Native StyleSheet |
| Version control | Git + GitHub |
| Web deployment | Vercel |
| Backend deployment | Render |
| Android builds | Expo EAS / local Android builds |
| Payment system | Simulated initially |
| Development budget | Free-tier-first |

### Product architecture

TrustPay has two frontends and one shared backend.

**A. Android application**

- Creator dashboard.
- Project creation.
- Payment-link generation.
- Revision tracking.
- Deliverable vault.
- Notifications.
- Project and payment history.
- Client project tracking.

**B. Web application**

- Professional landing page.
- Creator registration and login.
- Creator dashboard.
- Payment-link creation.
- Public client-facing payment pages.
- Client agreement portal.
- Revision management.
- Deliverable access.
- Admin dashboard.

**C. Shared backend**

Both frontends communicate with the same Express API and use the same database and business rules.

The web platform must be fully functional and polished. It must not be treated as a temporary or disposable companion to Android.

---

# 3. TECHNICAL STACK

## Frontend: Android

- React Native.
- Expo.
- Expo Router where appropriate.
- React Native StyleSheet.
- Expo SecureStore for suitable local session storage.
- Expo Notifications for push notifications.
- Expo Document Picker and FileSystem for file workflows.
- Deep linking for project and payment invitations.

## Frontend: Web

- React.
- Vite.
- React Router.
- Plain CSS initially.
- Responsive design.
- Reusable components.
- Public client-facing pages.
- Creator and admin interfaces.

**Existing development note:** Tailwind-related packages were installed in the existing web project during initial setup. Do not remove or replace the existing configuration without inspecting it and discussing the change first.

## Backend

- Node.js.
- Express.js.
- REST API architecture.
- Middleware-based authentication and authorization.
- Input validation.
- Centralized error handling.
- Business logic services.
- Background worker/scheduler.
- API logging and audit events.

## Database, authentication and storage

Supabase:

- PostgreSQL database.
- Supabase Auth.
- Supabase Storage.
- Row Level Security.
- Database relationships.
- Database migrations.
- Private file buckets.

## Development and deployment

- VS Code.
- Git.
- GitHub.
- Vercel for web hosting.
- Render for backend hosting.
- Expo EAS for Android cloud builds.
- Android Studio for emulator and native Android tooling when needed.

---

# 4. NON-NEGOTIABLE ENGINEERING RULES

These rules must be followed throughout development.

### Currency and money

1. Support multiple currencies from database design onward.
2. Never store money as floating-point values.
3. Store amounts as integer minor units.
4. Always store an explicit ISO currency code.
5. INR ₹15,000 = 1,500,000 paise.
6. USD $200 = 20,000 cents.
7. Currency-specific minor-unit precision must be handled correctly.

### Security

1. Never expose original deliverable files through public URLs.
2. Store original files in private Supabase Storage buckets.
3. Use authenticated, short-lived signed URLs only after backend authorization.
4. Watermarked previews are separate from original deliverables.
5. Revision counts must be enforced by the backend.
6. Payment and escrow state changes must be enforced by the backend.
7. Never trust frontend-submitted payment success.
8. Never expose Supabase service-role keys or private API secrets in either frontend.
9. Enforce authorization on every protected API operation.
10. Maintain audit records for sensitive state changes.

### Payment architecture

- MVP payments are simulated.
- Simulated balances are not real funds.
- No real-money escrow claims.
- Payment state transitions must be validated.
- Duplicate payment and release events must be prevented.
- Real payment providers will be integrated only after suitable legal and technical review.

### Development quality

- Use reusable components.
- Keep business logic separate from UI.
- Keep API communication separate from page components.
- Use meaningful naming.
- Avoid unnecessary dependencies.
- Validate all user inputs.
- Write tests for important backend rules.
- Use Git commits after meaningful milestones.
- Never blindly accept AI-generated code.

---

# 5. COMPLETE 15-PHASE DEVELOPMENT ROADMAP

The following roadmap is the official development roadmap. All phases, parts and completion criteria must be preserved.

## PHASE 01 — FOUNDATION & DEVELOPMENT ENVIRONMENT

**Status: CURRENT PHASE**

### Part 1 — Environment verification

- Verify Node.js.
- Verify npm.
- Verify Git.
- Verify project directory.
- Inspect existing files.
- Inspect package.json files.
- Inspect README and .gitignore.
- Verify Git repository initialization.
- Understand the existing project before changing it.

### Part 2 — Existing web frontend

- Create React + Vite application.
- Install required dependencies.
- Install React Router.
- Configure Vite.
- Configure CSS.
- Understand App.jsx and main.jsx.
- Run the Vite development server.
- Verify the application in a browser.

### Part 3 — Project architecture

- Organize client/src.
- Create assets, components, layouts, pages, routes, services, hooks and utils.
- Establish naming conventions.
- Prepare reusable component architecture.

### Part 4 — Android application foundation

- Create mobile/ separately from client/.
- Initialize React Native + Expo.
- Configure Expo Router where appropriate.
- Establish mobile app structure.
- Configure app name, package identifier and Android settings.
- Run the application using Expo Go.
- Verify it on an Android device or emulator.
- Establish mobile development workflow.

### Part 5 — Backend foundation

- Create server/.
- Initialize Node.js project.
- Install Express.
- Create server entry point.
- Configure environment variables.
- Add dotenv.
- Configure CORS.
- Add basic health-check endpoint.
- Add centralized error handling.
- Run backend locally.

### Part 6 — Shared development architecture

- Establish API URL configuration for web and mobile.
- Define API response conventions.
- Establish environment separation.
- Prepare shared documentation.
- Define Git workflow.

### Part 7 — Git and GitHub

- Verify Git repository.
- Configure .gitignore.
- Protect .env files.
- Create GitHub repository.
- Connect remote.
- Commit initial working architecture.
- Understand branches, commits and pushes.

### Part 8 — Free development tools

- Configure free-tier services.
- Understand usage limits.
- Avoid unnecessary paid subscriptions.
- Document possible future costs.

**Phase 01 completion criteria:**

- React + Vite web application runs.
- Expo Android application runs.
- Express backend runs.
- Project folders are properly organized.
- GitHub repository is connected.
- Environment variables are protected.
- All three applications can run independently.

---

## PHASE 02 — DATABASE ARCHITECTURE

### Part 1 — Supabase setup

- Create Supabase account and project.
- Understand project settings.
- Configure database connection.
- Configure environment variables.

### Part 2 — Database planning

Design an ER diagram and identify relationships before writing migrations.

### Part 3 — User tables

- profiles.
- user roles.
- creator information.
- client information.
- account status.

### Part 4 — Project tables

- projects.
- project participants.
- project status.
- project deadlines.
- project metadata.

### Part 5 — Payment-link and agreement tables

- payment_links.
- agreements.
- agreement terms.
- deliverables.
- release conditions.

### Part 6 — Revision tables

- revision_settings.
- revision_requests.
- revision_history.
- additional_revision_purchases.

### Part 7 — Payment and escrow records

- payments.
- payment_events.
- simulated_escrow_accounts or ledger records.
- release_events.
- refund records.
- transaction references.

### Part 8 — Vault and audit records

- deliverable_files.
- preview_files.
- file_access_logs.
- disputes.
- dispute_evidence.
- audit_logs.

### Part 9 — Security

- Configure primary and foreign keys.
- Configure indexes.
- Configure constraints.
- Configure RLS.
- Test unauthorized access.
- Test cross-user data isolation.

**Completion criteria:** Database relationships, migrations, currency handling and security policies are documented and tested.

---

## PHASE 03 — AUTHENTICATION & USER MANAGEMENT

### Part 1
Supabase Auth integration.

### Part 2
Creator signup and login.

### Part 3
Client signup and login.

### Part 4
Email verification and password recovery.

### Part 5
User profiles and onboarding.

### Part 6
Role-based authorization.

### Part 7
Protected web routes.

### Part 8
Android authentication screens and session handling.

### Part 9
Mobile deep links and authentication callbacks.

### Part 10
Backend token verification and authorization middleware.

**Completion criteria:** Users can securely register, authenticate and access only permitted resources on both platforms.

---

## PHASE 04 — CREATOR DASHBOARD

### Part 1
Create dashboard layouts and navigation.

### Part 2
Web dashboard interface.

### Part 3
Android dashboard interface.

### Part 4
Project overview cards.

### Part 5
Active and completed projects.

### Part 6
Payment and earnings overview.

### Part 7
Payment history.

### Part 8
Client management.

### Part 9
Project status tracking.

### Part 10
Responsive layouts and mobile navigation.

**Completion criteria:** Creators can view their projects and relevant financial and workflow information on web and Android.

---

## PHASE 05 — SMART PAYMENT-LINK GENERATOR

### Part 1
Create project form.

### Part 2
Project title and description.

### Part 3
Set amount and currency.

### Part 4
Add deliverables.

### Part 5
Set project deadlines.

### Part 6
Configure free revision allowance.

### Part 7
Configure payment and release conditions.

### Part 8
Create agreement summary.

### Part 9
Backend validation and project creation.

### Part 10
Generate secure, unique payment-link tokens.

### Part 11
Web payment-link page.

### Part 12
Android payment-link creation and sharing.

### Part 13
WhatsApp and other native sharing integration.

**Completion criteria:** Creators can generate and share valid project links with locked project terms.

---

## PHASE 06 — CLIENT PORTAL & AGREEMENTS

### Part 1
Public payment-link access without mandatory account creation.

### Part 2
Display project details.

### Part 3
Display amount and currency.

### Part 4
Display deliverables and deadlines.

### Part 5
Display revision allowance.

### Part 6
Display release conditions.

### Part 7
Agreement acceptance and rejection.

### Part 8
Record agreement versions and acceptance timestamps.

### Part 9
Optional client registration and login.

### Part 10
Client project progress portal.

### Part 11
Responsive mobile web experience.

### Part 12
Android deep-link support.

**Completion criteria:** Clients can understand and accept project terms through shared links and track their projects.

---

## PHASE 07 — PAYMENT & ESCROW ENGINE

### Part 1
Define payment lifecycle.

### Part 2
Define payment state machine.

### Part 3
Simulate client payments.

### Part 4
Record payment events.

### Part 5
Server-side payment verification.

### Part 6
Simulated escrow ledger.

### Part 7
Prevent duplicate funding events.

### Part 8
Define release eligibility.

### Part 9
Refund simulation.

### Part 10
Payment history and transaction records.

### Part 11
Web payment status interface.

### Part 12
Android payment status interface.

### Part 13
Test invalid state transitions and authorization.

**Completion criteria:** Simulated payment and release transitions work entirely through secure backend logic.

---

## PHASE 08 — REVISION MANAGEMENT

### Part 1
Configure free revision allowance.

### Part 2
Create revision request workflow.

### Part 3
Validate remaining revisions.

### Part 4
Record revision history.

### Part 5
Creator revision response.

### Part 6
Revision status tracking.

### Part 7
Additional paid revision rounds (simulated initially).

### Part 8
Update agreement records when terms change.

### Part 9
Prevent unauthorized revision counter modification.

### Part 10
Web and Android revision interfaces.

**Completion criteria:** Revision limits and histories are accurately enforced by the backend.

---

## PHASE 09 — SECURE DELIVERABLE VAULT

### Part 1
Configure Supabase Storage.

### Part 2
Create private storage buckets.

### Part 3
Implement authenticated uploads.

### Part 4
File validation and size restrictions.

### Part 5
Generate watermarked previews.

### Part 6
Store original and preview files separately.

### Part 7
Backend access-control checks.

### Part 8
Pay-to-unlock eligibility.

### Part 9
Generate short-lived signed download URLs after authorization.

### Part 10
Implement secure downloads.

### Part 11
Android file picker and upload integration.

### Part 12
Android download and file access handling.

### Part 13
Test direct URL access and unauthorized downloads.

**Completion criteria:** Original files cannot be accessed by unauthorized users.

---

## PHASE 10 — AUTOMATED RELEASE ENGINE

### Part 1
Define release eligibility rules.

### Part 2
Define delivery confirmation workflow.

### Part 3
Define client inactivity periods.

### Part 4
Configure auto-release timers.

### Part 5
Implement Node.js worker/scheduler.

### Part 6
Handle disputes and release freezes.

### Part 7
Prevent duplicate releases.

### Part 8
Use database transactions and idempotency.

### Part 9
Record release events.

### Part 10
Web and Android release status.

### Part 11
Push notification integration.

**Completion criteria:** Automated simulated releases follow predefined rules and cannot bypass disputes or security conditions.

---

## PHASE 11 — DISPUTE RESOLUTION

### Part 1
Create dispute workflow.

### Part 2
Allow eligible parties to raise disputes.

### Part 3
Collect dispute reasons.

### Part 4
Upload evidence securely.

### Part 5
Notify relevant parties.

### Part 6
Create admin dispute dashboard.

### Part 7
Review project and payment history.

### Part 8
Resolve, refund or release simulated funds.

### Part 9
Record all decisions in audit logs.

### Part 10
Web and Android dispute interfaces.

**Completion criteria:** Disputes freeze relevant release actions until an authorized resolution is recorded.

---

## PHASE 12 — SOCIAL MEDIA VERIFICATION (POST-MVP)

### Part 1
Accept Instagram and YouTube URLs.

### Part 2
Validate URL formats.

### Part 3
Research official platform APIs.

### Part 4
Implement approved integrations.

### Part 5
Verify eligible content.

### Part 6
Check campaign tags and hashtags where supported.

### Part 7
Track agreed content duration where platform capabilities permit.

### Part 8
Record verification history.

### Part 9
Connect verification outcomes to release eligibility.

**Important:** Do not rely on unauthorized scraping or assume that every platform exposes all required data.

---

## PHASE 13 — INVOICES & FINANCIAL TOOLS (POST-MVP)

### Part 1
Invoice data architecture.

### Part 2
Invoice generation.

### Part 3
PDF export.

### Part 4
Transaction summaries.

### Part 5
Configurable tax fields.

### Part 6
India-specific GST/TDS requirements research.

### Part 7
International currency formatting.

### Part 8
Financial reports.

### Part 9
Web invoice interface.

### Part 10
Android invoice viewing and sharing.

**Important:** Tax calculations and statutory documents require professional validation.

---

## PHASE 14 — ADMIN & ANALYTICS

### Part 1
Admin authentication and permissions.

### Part 2
User management.

### Part 3
Project monitoring.

### Part 4
Payment analytics.

### Part 5
Dispute statistics.

### Part 6
Fraud monitoring.

### Part 7
Audit logs.

### Part 8
System activity monitoring.

### Part 9
Admin web dashboard.

### Part 10
Optional Android admin monitoring.

**Completion criteria:** Authorized administrators can monitor the platform without gaining unnecessary access to private user data.

---

## PHASE 15 — TESTING, SECURITY & DEPLOYMENT

### Part 1 — Backend testing

- Unit tests.
- API integration tests.
- Authentication tests.
- Authorization tests.
- Payment state tests.
- Revision enforcement tests.
- Vault access tests.

### Part 2 — Web testing

- Component testing.
- Form validation.
- Route protection.
- Responsive design.
- Browser compatibility.

### Part 3 — Android testing

- Device testing.
- Emulator testing.
- Navigation testing.
- Deep-link testing.
- File upload/download testing.
- Notification testing.
- Session handling.

### Part 4 — Security review

- RLS policies.
- API security.
- Rate limiting.
- Secret management.
- File access.
- Authorization bypass testing.
- Payment manipulation testing.
- Dependency vulnerability checks.

### Part 5 — Performance and reliability

- Database query optimization.
- Background job reliability.
- Duplicate-event prevention.
- Error handling.
- Logging and monitoring.

### Part 6 — Web deployment

- Production environment.
- Vercel configuration.
- Domain configuration when affordable.
- Production API connection.

### Part 7 — Backend deployment

- Render configuration.
- Environment variables.
- Database connectivity.
- Worker/scheduler deployment.
- Health checks.

### Part 8 — Android release

- Expo production configuration.
- Android package identifier.
- App icon and splash screen.
- App signing.
- APK/AAB generation.
- Internal testing.
- Google Play developer registration when ready.
- Play Store submission requirements.

### Part 9 — Final integration

- End-to-end project workflow.
- Creator-to-client testing.
- Payment simulation.
- Revision lifecycle.
- Vault unlock lifecycle.
- Dispute and auto-release testing.

**Completion criteria:** TrustPay works across Android and web, with tested backend security and documented deployment procedures.

---

# 6. DATABASE AND BUSINESS LOGIC RULES

The database must be designed to support both India and international markets.

### Currency

- Store integer minor units.
- Store explicit currency code.
- Never assume all currencies have two decimal places.
- Never use floating-point arithmetic for financial values.

### Project lifecycle

Suggested initial states:

draft → awaiting_client_acceptance → awaiting_payment → funded_simulated → in_progress → delivered → awaiting_approval → released_simulated

Additional states:

- disputed.
- refunded_simulated.
- cancelled.
- expired.

The final state machine must be formally designed before implementation.

### Revision lifecycle

Each revision must include:

- Project reference.
- Requesting user.
- Description.
- Timestamp.
- Revision number.
- Status.
- Creator response.

### Vault lifecycle

- Original file: private.
- Preview: watermarked.
- Access: backend-authorized.
- Download: short-lived signed URL.
- Access attempts: logged where appropriate.

### Payment lifecycle

Every simulated payment must have a traceable event history.

The backend must validate every state transition and prevent duplicate operations.

---

# 7. ZERO-BUDGET DEVELOPMENT STRATEGY

Our goal is to build and test the MVP using free services wherever possible.

Preferred tools:

- VS Code.
- Git and GitHub Free.
- Node.js.
- React.
- React Native.
- Expo.
- Express.
- Supabase Free.
- Vercel Hobby where eligible.
- Render Free for development/testing where available.
- Android Studio.
- Expo Go.
- Free AI usage tiers where available.

### Cost rules

1. Do not introduce paid subscriptions without discussing them first.
2. Check current free-tier limits before selecting services.
3. Monitor storage, bandwidth, database and build usage.
4. Do not assume free-tier services are suitable for production.
5. Avoid unexpected paid upgrades.
6. Keep local development possible wherever practical.
7. Document unavoidable costs before deployment.

Potential future costs include:

- Google Play developer registration.
- Commercial hosting.
- Domain registration.
- Production backups and monitoring.
- Payment provider fees.
- Legal and compliance expenses.

Our development target is ₹0 initially, not a promise that operating a production fintech platform will remain free forever.

---

# 8. AI-ASSISTED ENGINEERING WORKFLOW

We use three main tools.

### ChatGPT — Architecture and engineering guidance

Responsibilities:

- Explain technical concepts.
- Plan architecture.
- Break phases into smaller tasks.
- Review code.
- Diagnose errors.
- Design database schemas.
- Create API specifications.
- Prepare test cases.
- Maintain project context.

### Claude — Implementation and code review

Responsibilities:

- Implement scoped features.
- Generate multi-file changes.
- Refactor code.
- Review implementation.
- Identify potential bugs.
- Explain code changes.

### VS Code — Actual development environment

Responsibilities:

- Store project files.
- Run applications.
- Execute commands.
- Debug code.
- Review changes.
- Test functionality.

### GitHub — Project history

Responsibilities:

- Store source code.
- Track changes.
- Manage branches.
- Preserve milestones.
- Document development.

### Mandatory AI coding workflow

For every significant feature:

1. Understand the requirement.
2. Discuss architecture.
3. Define expected behavior.
4. Identify files to modify.
5. Ask AI to implement a scoped task.
6. Inspect every changed file.
7. Understand the generated code.
8. Run the application.
9. Test expected and edge-case behavior.
10. Fix errors.
11. Commit working changes.

Never accept large, unexplained code dumps.

Never allow AI to silently change the technology stack or overwrite existing project files.

---

# 9. DEVELOPMENT TEACHING RULES

The user is learning full-stack development while building TrustPay.

Therefore:

- Teach concepts alongside implementation.
- Explain what commands do.
- Explain why dependencies are installed.
- Explain folder architecture.
- Explain frontend/backend communication.
- Explain APIs, database relationships and security.
- Explain errors instead of merely providing fixes.
- Encourage independent debugging.
- Introduce Git gradually.
- Explain how to test features.
- Never assume a command succeeded without evidence.

### Command execution rules

Use one logical step at a time.

For important changes:

1. Explain the action.
2. Provide the exact command or code.
3. Explain expected output.
4. Wait for the user to report the result.
5. Continue after verification.

Do not overwhelm the user with dozens of commands.

---

# 10. PROJECT STATUS AND CONTINUITY

### Project location

The existing project is located at:

`~/Documents/TrustPay`

### Current project structure

- `client/` — React + Vite web application.
- `mobile/` — React Native + Expo Android application.
- `server/` — Node.js + Express backend.
- `docs/` — Shared technical documentation.
- `README.md` — Project overview.
- `PROJECT_CONTEXT.md` — Project context and development continuity.

### Current verified technology setup

**Web:**
- React + Vite.
- React Router installed.
- Tailwind-related packages installed during setup.
- Development server at `http://localhost:5173/`.
- Web-to-backend API connection verified.

**Android:**
- React Native + Expo.
- Expo Go workflow established.
- API URL configured using `EXPO_PUBLIC_API_BASE_URL`.
- Mobile-to-backend connection successfully tested on a physical Android device.

**Backend:**
- Node.js + Express.
- Server running on port `5000`.
- Bound to `0.0.0.0`.
- Health endpoint: `/api/health`.
- Root endpoint: `/`.
- Centralized error handling implemented.
- Backend health check verified.

### Current development terminals

Four Git Bash terminals are being used:

| Terminal | Purpose |
|---|---|
| Terminal 1 | Backend server |
| Terminal 2 | Web Vite development server |
| Terminal 3 | Mobile Expo development server |
| Terminal 4 | Commands, inspections and development tasks |

Keep Terminals 1, 2 and 3 running while testing. Use Terminal 4 for additional commands.

### API configuration

Web environment variable:

`VITE_API_BASE_URL`

Mobile environment variable:

`EXPO_PUBLIC_API_BASE_URL`

Backend environment variable:

`PORT`

The mobile application uses the computer's local network IPv4 address when testing through Expo Go on a physical device. The last recorded address was `172.16.1.64`. Verify it again if the network changes.

### Environment files

The following files have been created or configured:

- `client/.env.development.local`
- `client/.env.example`
- `mobile/.env.development.local`
- `mobile/.env.example`
- `server/.env`
- `server/.env.example`

Never expose actual `.env` contents or commit secret-bearing files.

### API response conventions

Shared documentation:

`docs/API_CONVENTIONS.md`

New endpoints should follow the documented response convention:

Successful responses:

- `success`
- `message`
- `data`
- `timestamp`

Error responses:

- `success`
- `message`
- `error.code`
- `timestamp`

Existing health and error responses remain compatible for now.

---

# 11. CURRENT DEVELOPMENT PROGRESS

## PHASE 01 — FOUNDATION & DEVELOPMENT ENVIRONMENT

**Current phase: Phase 01**

### Part 1 — Environment verification

Previously completed during initial setup. Preserve existing verified configuration and recheck only when necessary.

### Part 2 — Existing web frontend

React + Vite application created and running. React Router installed. Browser verification completed.

### Part 3 — Project architecture

Initial project structure established. Any remaining folder organization must be checked before marking the entire part complete.

### Part 4 — Android application foundation

Separate Expo mobile project established. Expo Go successfully tested on a physical Android device.

### Part 5 — Backend foundation

Express server created and running. Health endpoint and centralized error handling implemented and tested.

### Part 6 — Shared development architecture

**Current working part.**

| Task | Progress |
|---|---|
| Web API URL configuration | Completed |
| Mobile API URL configuration | Completed |
| API response conventions | Documentation created |
| Environment separation | Configuration files created |
| Shared documentation | In progress |
| Git workflow | Remaining |
| Final verification | Remaining |

### Part 6 documentation

Created:

`docs/API_CONVENTIONS.md`

Project documentation updates:

- README.md update requires final confirmation.
- PROJECT_CONTEXT.md is being maintained using this document.
- Git workflow documentation remains to be completed.

### Git and GitHub status

The Git repository, `main` branch and remote were previously inspected. The remote was reported as configured and the branch was reported as up to date with `origin/main`.

However, `client/`, `mobile/` and `server/` were reported as untracked at that inspection.

Do not stage or commit these folders blindly.

Inspect Git status, `.gitignore`, tracked files and remote configuration before making changes.

### Remaining Phase 01 work

1. Finish Part 06.
2. Complete Part 07 — Git and GitHub.
3. Complete Part 08 — Free development tools.
4. Verify all Phase 01 completion criteria.

Do not start Phase 02 until Phase 01 is properly verified complete.

---

# 12. HOW TO CONTINUE DEVELOPMENT

When continuing this project:

1. Follow the official TrustPay 2.0 Master Engineering Context.
2. Preserve the complete 15-phase roadmap.
3. Continue from the latest verified development task.
4. Do not restart working applications unnecessarily.
5. Do not overwrite existing working code without inspecting it.
6. Ask for terminal output or screenshots only when needed.
7. Verify every important change before marking it complete.
8. Maintain the Android-first and fully capable web architecture.
9. Preserve the ₹0-first development approach.
10. Follow the engineering and security rules throughout the project.

The original master blueprint is the authority for product requirements and architecture. This PROJECT_CONTEXT.md records the current implementation and continuity status.

---

# FINAL PRODUCT GOAL

Build a polished Android application and equally capable web platform, powered by one secure backend.

The initial MVP must demonstrate:

1. Creator registration.
2. Project creation.
3. Smart payment-link generation.
4. Client agreement acceptance.
5. Simulated payment funding.
6. Revision-capped contracts.
7. Secure deliverable previews.
8. Pay-to-unlock original files.
9. Automated simulated release.
10. Dispute handling.

India is the initial launch market, but the architecture must support international expansion.

**TRUSTPAY — CREATE. DELIVER. GET PAID.**