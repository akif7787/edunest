# Responsive and student-feature verification

Date: 2026-12-03. Browser: isolated Chromium with touch emulation, using the production build on port 3001. Browser state was separate from the user’s local demo.

## Responsive matrix

34 pages per viewport, including every page named in A8 plus My Notes and Leaderboard. Actual document scrollWidth was compared with clientWidth (including scrollbar width).

| Viewport | Pages | Page overflow | Touch targets |
|---|---:|---|---|
| 320 × 740 | 34 | PASS | PASS |
| 360 × 800 | 34 | PASS | PASS |
| 390 × 844 | 34 | PASS | PASS |
| 768 × 1024 | 34 | PASS | PASS |
| 1024 × 768 | 34 | PASS | PASS |
| 1280 × 800 | 34 | PASS | Desktop mouse layout |
| 1440 × 900 | 34 | PASS | Desktop mouse layout |
| 1920 × 1080 | 34 | PASS | Desktop mouse layout |
| 844 × 390 | 34 | PASS | PASS |
| 740 × 320 | 34 | PASS | PASS |
| 800 × 360 | 34 | PASS | PASS |

No runtime exceptions in the matrix. All observed headers used relative positioning. Body overflow-x stayed visible: no hidden or clip workaround.

## Student features

| Feature | Verification |
|---|---|
| Study streak | First lesson filled the current-day dot; pure tests covered consecutive days, gaps and month boundaries. |
| Demo XP and levels | Lesson +10, passing quiz +50, goal +20; durable IDs prevent duplicate awards. Level thresholds implemented at 100 and 250. |
| Four badges | First Steps, Quiz Star and Bookworm unlocked in the browser. On Fire tested with three dated activities in the reducer. |
| Daily goal | Selector persisted; progress moved; lowering/raising the goal did not duplicate the daily reward. |
| Continue Learning | Syllabus lesson 3 opened the player; dashboard Resume returned to that exact lesson. |
| Focus timer | Ran for 10 seconds; pause, resume and reset passed. Timestamp-based completion and once-only XP covered by unit test. A full 25-minute real-time session was not waited out. |
| Flashcards | Flipped all six, marked two known; mastery survived reload. Physics definitions checked against NASA Glenn and linked in the deck. |
| My Notes | Lesson note survived reload, appeared on My Notes, and could be edited and deleted. |
| Demo live class | Countdown ticked; Join opened the existing honest demo join screen. |
| Demo leaderboard | Ayesha moved above fixed demo classmates as real browser-local XP increased. |
| Discussion replies | Posted a reply, displayed as You, and retained it after reload. |
| Browse filters and sorting | Mathematics filter, free/paid filtering, both price sorts, and published teacher course filtering verified. Popularity uses local successful demo checkouts with stable tie order. |
| Desktop quick preview | Hover opened the first three lessons and learning outcomes; screenshot inspected. |
| Syllabus accordion | Expand/open lesson verified; enrolled navigation preserved course and lesson IDs. |
| Instructor card | Uses the existing teacher names and courses only; no bio, rating or review count added. |
| Quiz and certificate celebration | Score, green correct answers, +50 XP toast and badge verified. Reduced-motion certificate produced no confetti; certificate reload did not replay celebration. |
| Study toolkit and icons | Working links to flashcards, focus timer, notes and streaks; low-opacity Lucide decorations and reduced-motion CSS. |
| Course progress rings | One of five playable Physics demo lessons showed 20%; two of two authored lessons showed 100%. |
| Empty states | Shared SVG illustration and next action; empty notes after deletion verified. |

## Regression and quality checks

Student checkout → lessons → quiz → certificate passed at 390px using touch events. Teacher academy creation → admin approval → lesson/quiz authoring → publish → student checkout → payout request passed. Admin suspend/restore and ticket resolution passed. Drawer close button, outside tap and Escape passed; search expansion and submission passed.

`npm test`: 8/8 passed. `npm run lint`: no warnings/errors. `npm run build`: 87 static pages generated.

These are Chromium checks, not physical iOS/Safari or Android-device certification. The static unslop audit still reports design issues (see UNSLOP-REPORT.md); passing flow and layout tests is not a claim that all contrast/design-audit findings are resolved.

No new application dependencies, backend authentication, server persistence, real payments, or deployment were introduced. The requested demo classmates, badges, XP, durations and scheduled class are visibly labelled Demo; no survey figures or real-world proof claims were invented.

Detailed evidence: `responsive-results.json`; feature and boundary scripts in `tests/browser/`.

## Additional boundary verification

54 sampled widths from 320 to 1920, including 639/640/641 and 1024/1025, passed on landing, student dashboard, catalogue and teacher dashboard (216 checks). The 1025px floating-card overflow was fixed by moving the card inward. No body overflow clipping was added. Drawer Tab/Shift+Tab focus containment and the certificate print layout passed. Sample screenshots at 320, 768, 1280 and 1440 were visually inspected.
