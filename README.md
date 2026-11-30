
# TrustPay

**Create. Deliver. Get Paid.**

TrustPay is a full-stack payment-link and escrow-style workflow platform for freelancers, creators, and digital professionals.

It aims to help buyers and sellers manage payments, deliverables, transaction status, and disputes through a structured workflow.

## Project Status

Currently in development.

The initial release is focused on India (INR), with a longer-term target of supporting global users.

## Core MVP Features

- Smart payment links
- Transaction and payment status tracking
- Delivery confirmation
- Dispute management
- Buyer and seller workflows

## Technology Stack

### Web
- React
- Vite
- React Router
- Tailwind CSS

### Mobile
- React Native
- Expo
- Expo Router

### Backend
- Node.js
- Express

### Database and Authentication
- Supabase (planned)

### Version Control
- Git
- GitHub

## Project Structure

- `client/` — Web application
- `mobile/` — Mobile application
- `server/` — Backend API
- `docs/` — Shared technical documentation

## Development Setup

The web, mobile, and backend applications run independently during development.

- Backend: `http://localhost:5000`
- Backend health check: `http://localhost:5000/api/health`
- Web: `http://localhost:5173`

Mobile development uses Expo Go and the computer's local network IP address.

See the environment example files in each application directory for configuration.

## Important Development Principles

- Understand code before accepting it.
- Build incrementally.
- Test every feature.
- Never expose secrets.
- Keep development and production configuration separate.
- Document important technical decisions.

## Payment Safety

Initial payment functionality will use simulated payments.

TrustPay does not currently claim to hold or transfer real customer funds or provide regulated escrow services.

## Documentation

See `PROJECT_CONTEXT.md` for project architecture, current development phase, and implementation decisions.

See `docs/API_CONVENTIONS.md` for shared API response conventions.
