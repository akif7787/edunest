# Design System — EduNest

## Direction

Warm, colorful, and joyful — an education product students enjoy using, and clean and useful for teachers and admins. Inspired by modern edtech (CampusHub-style warmth). Solid colors only. Friendly, not corporate.

## Colors

| Token | Hex | Use |
|---|---|---|
| Primary orange | #F97316 | Main buttons, hero, most important actions |
| Deep orange | #EA580C | Hover states, emphasis |
| Charcoal | #1C1917 | Dark sections, footer, dark text |
| Deep teal | #0C4A42 | Trust sections, stats strip, important info |
| Lime | #D9F24F | Small highlights, badges, stat cards |
| Warm off-white | #FFF7ED | Page background |
| White | #FFFFFF | Cards, surfaces |
| Dark text | #1C1917 | Headings, body text |
| Muted text | #78716C | Secondary text, captions |

**Rules:** NO gradients anywhere — solid colors only. Orange = energy and action. Teal = trust. Lime = small highlights only, never large backgrounds. Warm off-white background so pages feel soft, not cold.

## Typography

- **Font:** Inter (Latin) + Noto Sans Bengali (Bangla text).
- H1: 64px / 72px / Bold — hero headlines.
- H2: 48px / 56px / Semibold — section titles.
- H3: 32px / 40px / Semibold.
- Body: 16px / 24px / Regular.
- Small / caption: 14px / 20px / Regular, muted text.

## Spacing

Use an 8px spacing system: 8, 16, 24, 32, 48, 64. Generous whitespace between sections.

## Radius & Shadows

- Cards: rounded corners (12–16px), soft shadow.
- Buttons: rounded (10–12px).
- Inputs: rounded (10px), light border, clear focus ring in primary orange.
- Soft shadows on all cards — never harsh or black shadows.

## Components

- **Primary button:** orange #F97316 background, white text. Hover: deep orange #EA580C.
- **Secondary / light button:** white or warm off-white background, dark text, light border.
- **Inputs:** label above, placeholder text, error message below in red, focus ring orange.
- **Cards:** white, rounded, soft shadow, hover lift.
- **Sidebar navigation:** charcoal or white with orange active state.
- **Badges:** lime for highlights, teal for info, orange for important.
- **Hero:** badge pill, big bold headline, two buttons, orange visual panel with graduation-cap icon and floating stat cards, study icons (book, pencil, chart, flame).
- Reuse existing components before creating new ones.

## States

- Hover: button darkens / card lifts slightly.
- Focus: visible orange focus ring on all interactive elements.
- Active: pressed button state, slightly darker.
- Disabled: muted, reduced opacity, not clickable.
- Loading: skeleton screens (never blank pages).
- Empty: friendly empty state with a clear next action.
- Error: clear message + what to do next.

## Responsive

- Mobile: < 640px — single column, stacked sections, bottom nav or hamburger.
- Tablet: 640–1024px — two-column grids where desktop has three or four.
- Desktop: > 1024px — full layout as in the Figma design.

## Accessibility

- Text contrast must pass WCAG AA (dark text on light backgrounds).
- Focus states visible on every interactive element.
- Semantic HTML (header, nav, main, footer, button, label).
- Keyboard navigation works for all core flows.
