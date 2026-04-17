# CIRQA: The Private, Elite Indian Network

CIRQA is a private, verified circle of India’s most exceptional individuals. It is built to facilitate meaningful connections while maintaining high trust and curation standards.

## USP & Philosophy
*   **Curated Curation**: Acceptance is intentionally limited.
*   **Trust First**: Every member is manually verified.
*   **Meaningful Connections**: No noise—just high-value, intent-driven introductions.
*   **Quiet Flex**: Designed for networking, not for loud public showcasing.

## Technical Stack & Features
- **Frontend**: React, TypeScript, Tailwind CSS, Framer Motion (for polished, lazy-loaded animations).
- **Backend/Database**: Firebase (Firestore, Authentication).
- **Security**: Client-side form validation, robust Firestore Security Rules.

## Folder Structure Guide
- `/src/components`: Reusable UI components (buttons, layout, background elements).
- `/src/pages`: Main application views (Landing, Dashboard, Login, Apply).
- `/src/lib`: Core services and configurations (`firebase.ts`).
- `/.env.example`: Template for required environment variables (Firebase, API keys).

## Rollout Roadmap

### 🧩 PHASE 1: MVP (0 → 50 Users)
**Goal**: Validate engagement among elite users.
- [x] Authentication (Google/Login)
- [x] Application System (Multi-step form)
- [x] Admin Dashboard (Approval/Waitlist)
- [x] Profile System (Minimalist, no follower counts)
- [x] Member Directory (Clean, curated cards)
- [x] "Request Introduction" core mechanic

### 🚀 PHASE 2: Early Product (50 → 300 Users)
**Goal**: Transition from manual to product-driven experience.
- [ ] Limited matching system (smart filtering).
- [ ] Controlled in-app messaging.
- [ ] Verification badges (LinkedIn/Founding member).
- [ ] Referral system (invite-only).

### 🚀 PHASE 3: Growth Engine (300 → 2000 Users)
**Goal**: Establish network effects and retention.
- [ ] AI-driven matching.
- [ ] Online & offline private events.
- [ ] Concierge services.
- [ ] Premium tiered membership.

### 🚀 PHASE 4: Scale (2000+ Users)
**Goal**: Status platform & ecosystem.
- [ ] Premium market place (luxury/services).
- [ ] Private equity/angel deal flow.
- [ ] Sub-communities (Founders, Investors, etc.).
- [ ] Next-gen / Kids network layer.

## Setup Instructions
1. Clone the repository.
2. Install dependencies: `npm install`
3. Configure environment variables in `.env`:
   - Create a `.env` file based on `.env.example`.
   - Populate with your Firebase project credentials.
4. Run the development server: `npm run dev`
