# Architecture — EduNest

## System Overview

```
User (Admin / Teacher / Student)
  ↓
Next.js Frontend (App Router, TypeScript, Tailwind CSS)
  ↓
Server / API Layer (Next.js Server Actions + Route Handlers)
  ↓
Supabase — PostgreSQL + Auth + Storage
  ↓
External Services: bKash/Nagad (demo payments) · Vercel (deployment)
```

## Tech Stack

- **Frontend:** Next.js (App Router) + TypeScript + Tailwind CSS.
- **Animation:** Framer Motion + CSS transitions.
- **Backend / Database:** Supabase — PostgreSQL, Auth, Row Level Security (RLS), Storage.
- **Deployment:** Vercel (production). Local dev server for development.
- **Payments:** bKash / Nagad — demo flow only in this phase (no real gateway yet).
- **Fonts:** Inter + Noto Sans Bengali.

## Project Structure

- /app — routes and pages (landing, auth, teacher, student, admin, system pages).
- /components — reusable UI (buttons, cards, sidebar, modals, forms, quiz, player).
- /lib — utilities and configuration (Supabase client, helpers, constants).
- /services — API and external-service calls.
- /types — TypeScript types (User, Academy, Course, Lesson, Quiz, Enrolment, Payment).
- /public — static assets (images, icons, logo).
- /docs — project documentation (PRD.md, AGENTS.md, DESIGN_SYSTEM.md, ARCHITECTURE.md).

## Data Flow

1. User interacts with the UI.
2. Frontend sends a validated request.
3. Server verifies authentication and authorization (role + academy membership).
4. Database (or external service) processes the request under RLS rules.
5. Response returns to the UI.
6. UI handles success, loading, and error states.

## Database & Storage

- **Multi-tenant model:** every Academy owns its courses, students, enrolments, and payments. RLS policies isolate data per academy — a teacher only sees their own academy.
- **Core tables:** users (with role: admin / teacher / student), academies, courses, modules, lessons, enrolments, quizzes, quiz_attempts, assignments, subscriptions, payments, certificates, notifications.
- **Auth:** Supabase Auth (email + password). Separate Teacher and Student login flows lead to different dashboards.
- **Storage:** Supabase Storage for lesson files and digital downloads.
- **Demo data:** Rahman Coaching Centre, teacher Mahmud Rahman, student Ayesha, HSC courses. Labelled Demo.

## External Services

- **Supabase** → database, auth, storage.
- **bKash / Nagad** → demo checkout flow (Payment Success / Payment Failed pages, Invoice page).
- **Vercel** → deployment and hosting.

## Deployment

- Development: `npm run dev` (local URL).
- Production: Vercel. Do not deploy without the user's explicit approval.

## Scalability Notes

- RLS keeps tenant data isolated as academies grow.
- Cache course catalog and public pages where possible.
- Background jobs, queues, monitoring, and analytics are future work — not in this phase.
- Future: real payment gateway, AI features, certificate verification, mobile app.
