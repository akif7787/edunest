# Product Requirements Document — EduNest

## Product Overview

**Product:** EduNest
**One-line description:** A subscription-based multi-tenant Learning Management System (LMS) for teachers and coaching centres in Bangladesh.
**Tagline:** "Your Academy, Online — In Minutes."
**Vision:** Any teacher in Bangladesh can open a branded online academy in minutes — no coding, no website building — and any student can find a course, learn, and earn a certificate.

## Problem

Coaching centres in Bangladesh teach on Facebook groups or Google Classroom, but there is no simple package for them — no branded academy where courses, students, and subscriptions all live in one place. A teacher manages students in one app, takes payments in another app, and runs classes in a third app.

## Goal

One platform where a teacher can open an academy, publish courses, manage students, run MCQ quizzes with auto-grading, and earn through subscriptions — and a student can browse, enrol, pay, learn, and get a certificate.

## Target Users

- **Teacher / Academy Owner** — runs a coaching centre or teaches online; creates the academy, courses, quizzes; tracks earnings.
- **Student / Learner** — HSC-level learners in Bangladesh; browses courses, enrols, watches lessons, takes quizzes, earns certificates.
- **Platform Admin** — manages academies, users, subscription plans, platform finance, support tickets, content moderation.

## Core Features (MVP)

- Auth + role-based access (Admin / Teacher / Student), including separate Teacher and Student login flows.
- Multi-tenant academies (each academy: own courses, students, payments).
- Courses: modules, lessons, video lessons, digital downloads.
- Enrolment + checkout (bKash / Nagad demo flow; real payment gateway is NOT in the MVP).
- MCQ quizzes with auto-grading (1 mark per question, 15 minutes, pass mark 60%, 1 attempt).
- Progress tracking, assignments, live classes, discussion / Q&A.
- Certificates (demo scenario: earned after passing a course quiz).
- Subscription management (Free plan: 50 seats, no card) + admin dashboard.

## User Flows

1. **Student:** Browse courses → open Course Details → enrol → pay (bKash/Nagad demo) → watch lessons → take quiz → pass 60%+ → certificate.
2. **Teacher:** Sign up → create academy → add courses and students → build quizzes → teach → track earnings → payout.
3. **Admin:** Approve academies → manage users and plans → view finance and analytics → handle support tickets.

## Requirements

- **Functional:** all flows above work end-to-end with real navigation; no dead buttons.
- **UX:** warm, colorful, fun for students, clean and useful for teachers; fully responsive (desktop first, mobile works).
- **Performance:** smooth animations, no janky motion; pages load fast.
- **Platform:** web app (Next.js). No mobile app in this phase.

## Success Metrics (research evidence — not targets)

- Teacher/student survey, October 2026, n=9: 80% of teachers and 100% of students interested in a platform like this. Most wanted a freemium plan. These are the ONLY survey numbers that may be shown. Never invent other stats, testimonials, or awards.

## Out of Scope (do NOT build yet)

- AI features.
- Real online payment gateway integration (bKash/Nagad stay demo-only for now).
- Real certificate verification.
- Mobile app.
