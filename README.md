# EduNest demo

Start with `npm install` and `npm run dev`, then open the local URL printed by Next.js. `npm run build`, `npm run lint`, and `npm test` check the project.

Student and teacher course data, enrolments, orders, wishlist items, lessons, quiz attempts, and management forms are browser-local demo records. Teacher-created lessons and MCQs appear after demo approval and publication; the checkout and payout flows do not move money. The 15-minute quiz deadline, answers and one-attempt limit are browser-local and can be changed by the browser user. Use Reset demo in a workspace sidebar to clear the demo records.

Separate explicit App Router pages preserve the prototype URLs, while shared components render the workspaces. The original shared application component still contains some presentation and fallback screens; this is not yet a complete component-by-component architecture migration. Some management panels are illustrative lists and forms rather than full domain workflows. Live class and lesson media are not connected. Legal text is a demo draft.

There is no real authentication, authorization, Supabase, RLS, real payment integration or certificate verification. Do not deploy or use this prototype for real learners or financial transactions. Server-side validation, role and academy authorization, secure storage and tested RLS are required before launch. Auth/RBAC, RLS, payments and grading require human review.

## Design tools

Hallmark is installed at `.agents/skills/hallmark/SKILL.md` and should be read for future EduNest design work. Keep explicit EduNest product, palette, content, and responsive requirements when generic skill rules conflict. Installing these tools does not authorize an unrelated redesign.

Unslop is installed at `.agents/skills/unslop/SKILL.md`. Run `npx -y unslop-mcp audit .` for the requested root audit. It scans Hallmark's intentional test fixtures too; distinguish tool fixtures and static-analysis limitations from verified application defects. The generated Linear Precision dark/indigo preset differs from EduNest's preserved design. See `artifacts/UNSLOP-REPORT.md` and `artifacts/unslop-audit.json` for the baseline.

The initializer's `.mcp.json` and the project-only `.codex/config.toml` launch `npx -y unslop-mcp --mcp`. No global skill or MCP installation is required. MCP initialization and tool listing were verified; load a new trusted-project session to pick up the server configuration.
