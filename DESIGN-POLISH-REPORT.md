# EduNest design polish — 4 December 2026

Preview: http://127.0.0.1:3000 (Next.js development server).

The existing light EduNest system was polished in place. No route, component file, product flow, data model, or backend integration was removed or replaced. Hallmark and unslop were used as installed; neither was reinstalled. No application dependency was added. Puppeteer was installed only in `/private/tmp/edunest-hallmark-render` for the skill's browser renderer.

## Audit results

| Check | Before | After |
| --- | --- | --- |
| unslop Design Craft Score | 36/100, F | 40/100, F |
| unslop findings, including compatibility IDs | 887 | 795 |
| unslop errors / warnings / info | 235 / 646 / 6 | 222 / 572 / 1 |
| Hallmark FAIL | 230 | 19 |
| Hallmark REFLEX | 143 | 41 |
| Hallmark WARN | 37 | 12 |

The initial static-only Hallmark run was 143 FAIL. The comparable before/after above both include rendered landing, student, teacher, and admin dashboards at the same URLs. Hallmark now also reports 19 NOTE items because this is an explicitly stamped polish of an existing layout. That distinction is visible in the raw logs; the reduction is not entirely a claim that every layout concern was redesigned.

**The A-grade / 95-point acceptance target was not met.** `unslop audit . --fail-under 95` exits with findings. No rules were suppressed, scanner code changed, or fixture files edited to improve the score.

The root unslop scan includes 17 installed Hallmark fixture files and 175 findings inside `.agents/skills/hallmark/scripts/fixtures/`. Of the remaining 620 application findings, many are static-analysis limitations: the scanner does not resolve this project's shared CSS interaction states, wrapping form labels, inherited dark-surface colors, or heading tracking. They remain in the raw report. Actual focus and contrast defects found by the rendered audit were fixed on its four audited pages. This is not a claim of complete accessibility conformance across every route.

Full evidence: `artifacts/design-baseline-unslop.json`, `artifacts/design-final-unslop.json`, `artifacts/design-baseline-hallmark.txt`, `artifacts/design-final-hallmark.txt`, and `artifacts/design-final-threshold.txt`. The original generated transformation blueprint remains at `UNSLOP-REPORT.md`.

## Top 10 unslop issue groups

Counts are unmodified root-scan findings, grouped by canonical rule instead of counting legacy compatibility IDs twice. Tool-fixture findings remain included.

| Rule | Root count | App count | Finding |
| --- | ---: | ---: | --- |
| SLOP-UX-003 | 137 | 121 | Missing focus-visible treatment. |
| SLOP-UX-005 | 137 | 121 | Missing active state. |
| SLOP-UX-006 | 137 | 121 | Missing disabled state. |
| SLOP-UX-004 | 136 | 121 | Missing hover state. |
| SLOP-TYPE-004 | 32 | 0 | Unstable numeric glyphs: Numeric UI is missing tabular figures, causing unstable alignment. |
| SLOP-COLOR-005 | 30 | 28 | WCAG AA contrast failure: Text contrast is 2.64:1; WCAG 2.1 AA requires 4.5:1 for normal text. |
| SLOP-TYPE-009 | 25 | 21 | Missing display tracking: Display typography lacks negative optical letter spacing. |
| SLOP-UX-009 | 18 | 15 | Unlabelled input. |
| SLOP-TOKEN-004 | 10 | 1 | Missing dark token companion. |
| SLOP-UX-010 | 7 | 7 | Unlabelled select. |

## Changes by section

- **Hero:** academy-specific headline/supporting copy, one consistent headline treatment, readable charcoal on orange, clearer primary actions, third navigation action presented as a text link, smaller study-label tracking, and improved mobile stat-card placement. Original survey figures and free-seat offer remain.
- **Survey and study tools:** pausable ticker; toolkit links use icon-and-text rows instead of repeated boxed cards. Stats retain their real source/date and tabular figures.
- **Academy features and student journey:** features use aligned lists; student steps use numbered rows with stable number widths. Section headings explain the HSC/academy purpose.
- **Teacher section:** the lime container around the teal card was flattened into one teal surface; academy name and Demo label remain.
- **Courses and dashboard previews:** actual course cards, filters and links remain; dashboard previews use two readable columns without nested colored cards. Chemistry artwork has a readable light icon on teal.
- **Comparison, pricing and FAQ:** table headers and EduNest column have stronger hierarchy, Free-plan copy names the 50-seat offer, FAQ transitions use opacity/transform instead of animated height, and FAQ answers remain readable without JavaScript.
- **Dashboard shell:** lighter navigation treatment, orange active item, grouped operational metrics, consistent field edges and focus rings, tabular values, clearer learner heading and flatter nested panels. Mobile drawer behavior is retained.
- **Shared UI and public pages:** colors/fonts reference the existing root token system; stronger focus contrast, disabled/loading/error/success treatment, balanced headings, more legible small text, 8px spacing for ordinary padding/gaps, fewer competing shadows, and specific EduNest page titles. Middle-dot metadata strings were replaced while retaining their content and Demo labels.

Charcoal text on the locked orange primary background and teal/lime focus rings are deliberate accessibility repairs using existing palette colors: white/orange text and orange/cream focus failed measured contrast. Background/accent identity remains orange and warm off-white; no dark or indigo preset was applied.

## Explicit waivers and rejected recommendations

1. **Eyebrows (Hallmark 54):** retain the required section/role/Demo labels. All 18 remaining instances are listed below.
2. **White surfaces and Inter (Hallmark 7b / font preferences):** these are the locked EduNest brand system. The 39 white-surface REFLEX findings are retained, not recolored.
3. **Long landing page / screen budgets (58, 59, 77):** keep the specified content and section sequence instead of cutting real material to a generic screen-word budget. Compact operational dashboards are not marketing heroes.
4. **Existing quiz title (19):** preserve `Newton’s Laws — Quiz 1` exactly as existing demo content; it produces the one non-eyebrow FAIL.
5. **Equal course cards (REFLEX 3):** courses are comparable catalog items with equal priority and working filters; unequal card widths would imply an unsupported ranking.
6. **Label-to-heading proximity (REFLEX 71):** required eyebrow labels belong to their headings. Their close placement is intentional; the check treats them as unrelated preceding content.
7. **Demo success states (70):** preserve the explicitly labeled simulated checkout/result/certificate flows. No real payment or server success is asserted.
8. **Motion, soft shadows and compact app spacing:** retain the requested Lenis/parallax/count-ups, 12–16px cards, soft elevation and dense app navigation; do not replace them with a different visual archetype. Reduced motion is respected.

Rejected from unslop's plan: Linear Precision's dark background, indigo accent, alternate token scales and mandatory dark-theme companion. The project is explicitly single-theme light. No new Hallmark theme was dealt.

## Every remaining Hallmark FAIL

- `components/App.tsx` FAIL 19 :50 dash "—" in copy | fix: A comma, a colon, a full stop or parentheses; never a dash
- `components/App.tsx` FAIL 54 :35 eyebrow "FOR STUDENTS" before <h2> | fix: Cut it; the heading already says this (craft.md § 7 has twelve other openings)
- `components/App.tsx` FAIL 54 :36 eyebrow "FOR TEACHERS" before <h2>
- `components/App.tsx` FAIL 54 :41 eyebrow "GROW AT YOUR OWN PACE" before <h2>
- `components/App.tsx` FAIL 54 :41 eyebrow "THE FREE PLAN" before <h3>
- `components/App.tsx` FAIL 54 :44 eyebrow "Join EduNest" before <h1>
- `components/App.tsx` FAIL 54 :45 eyebrow "FREE PLAN" before <h2>
- `components/App.tsx` FAIL 54 :45 eyebrow "DEMO ARTICLE" before <h3>
- `components/App.tsx` FAIL 54 :50 eyebrow "DEMO ACTIVITY" before <h4>
- `components/App.tsx` FAIL 54 :54 eyebrow "/ DEMO" before <h1>
- `components/DemoFlows.tsx` FAIL 54 :79 eyebrow "INVOICE / DEMO" before <h1>
- `components/StudentCourseDetails.tsx` FAIL 54 :9 eyebrow "HSC / DEMO COURSE" before <h2>
- `components/StudentCourseDetails.tsx` FAIL 54 :9 eyebrow "INSTRUCTOR / DEMO" before <h3>
- `components/StudentProgress.tsx` FAIL 54 :10 eyebrow "ILLUSTRATIVE CLASSMATES / DEMO" before <h3>
- `components/StudentProgress.tsx` FAIL 54 :12 eyebrow "YOUR HSC LEARNING / DEMO" before <h2>
- `components/StudyTools.tsx` FAIL 54 :17 eyebrow "DEMO STUDY TOOL" before <h3>
- `components/StudyTools.tsx` FAIL 54 :18 eyebrow "HSC PHYSICS / DEMO DECK" before <h3>
- `components/StudyTools.tsx` FAIL 54 :21 eyebrow "DEMO DISCUSSION" before <h2>
- `components/StudyTools.tsx` FAIL 54 :22 eyebrow "YOUR STUDY TOOLKIT / DEMO" before <h2>

## Top 10 unslop issue groups

Counts below use canonical SLOP IDs, excluding duplicated compatibility IDs. Application column distinguishes project findings from tool fixtures.

| Rule | Root count | Finding | Application count |
| --- | ---: | --- | ---: |
| SLOP-UX-003 | 137 | Missing focus-visible treatment. | 121 |
| SLOP-UX-005 | 137 | Missing active state. | 121 |
| SLOP-UX-006 | 137 | Missing disabled state. | 121 |
| SLOP-UX-004 | 136 | Missing hover state. | 121 |
| SLOP-TYPE-004 | 32 | Unstable numeric glyphs: Numeric UI is missing tabular figures, causing unstable alignment. | 0 |
| SLOP-COLOR-005 | 30 | WCAG AA contrast failure: Text contrast is 2.64:1; WCAG 2.1 AA requires 4.5:1 for normal text. | 28 |
| SLOP-TYPE-009 | 25 | Missing display tracking: Display typography lacks negative optical letter spacing. | 21 |
| SLOP-UX-009 | 18 | Unlabelled input. | 15 |
| SLOP-TOKEN-004 | 10 | Missing dark token companion. | 1 |
| SLOP-UX-010 | 7 | Unlabelled select. | 7 |

All individual locations are retained in `artifacts/design-final-unslop.json`. Shared states are in `app/globals.css`; the rendered audit verifies the resulting browser styles rather than assuming class-name patterns prove compliance.

## Verification

- Production build: PASS. Final build log: `artifacts/design-build.log`.
- Lint: PASS, no ESLint warnings/errors. `artifacts/design-lint.log`.
- Unit tests: 8/8 PASS. `artifacts/design-tests.log`.
- Browser checks: 54 route/viewport combinations across 320, 390, 640, 768, 1024, 1025, 1280, 1440 and 1920px; no horizontal page overflow, cream page background and relative (non-sticky) headers.
- Click flows: catalog → course → bKash checkout → invoice → lesson/notes/flashcard → 5/5 quiz → certificate; academy setup → admin approval → course/lesson/quiz creation → publish → student approval; Nagad checkout; payout request; user suspend/restore and support-ticket resolution; failed payment → retry.
- Motion: wheel input confirms Lenis interpolation; landing scrolled through all reveals; ticker pause/resume; reduced motion disables Lenis and ticker animation. Lerp remains 0.07.
- No-JavaScript landing: no hidden reveal containers, visible mobile navigation, full FAQ answers and 390px page width. `artifacts/design-nojs.log`.
- Browser run recorded no JavaScript exceptions. `artifacts/design-browser-results.json` and `artifacts/design-browser.log`.
- Hallmark kept inventory: 132/132 links, 4/4 detected fields, 59/59 original handlers. Heading differences are copy refinements and metadata punctuation; the unmatched time value is a live countdown, not a removed fact.

Existing tests were not rewritten to make the design pass. `tests/browser/design-polish.mjs` adds a browser regression covering the requested flows and rendering contracts; it uses an isolated Chrome profile and local demo storage. Its early failures were test targeting/timing errors and are corrected in the new script. The last application changes after its successful run were an FAQ no-script fallback and restoring orange active navigation, verified in the final build/render pass.

No new survey metrics, testimonials, awards or customer claims were added. Existing demo data and Demo labels remain. No deployment, real authentication, Supabase connection or real payment was introduced. No regression was observed in the tested demo flows; a whole-site accessibility certification is not claimed.

## Review artifacts

- Before/after screenshot comparison: `.hallmark/compare.html`.
- Screenshot sets: `.hallmark/before/` and `.hallmark/shots/`.
- Copy change record: `artifacts/design-copy-changes.json`; complete component diff: `artifacts/design-component-diff.txt`.
- Original source snapshots: `artifacts/design-before/` (text files, not extra app sources).

In-thread finish review: the warm academy identity and real course catalog remain recognizable. The original heavy card framing made regions distinct but repetitive; flatter lists improve scanning without hiding actions. Remaining sameness is concentrated in required comparable course cards and persistent app primitives. Preserve the orange/cream identity, real survey source, and all Demo qualifiers in future work.
