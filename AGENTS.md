# AGENTS.md — instructions for AI agents

Scope and conventions for working on this portfolio site. Follow these when making
changes.

## Scope

A plain static personal portfolio for Amanbay Zhansaya (KBTU, TSIS #01). No build step,
no frameworks, no server-side code. Must work as plain static files on InfinityFree
shared hosting.

## Stack

- Semantic HTML5 pages at the project root: `index.html`, `projects.html`,
  `contact.html`, `404.html`.
- One stylesheet: `css/style.css`.
- Two scripts: `js/i18n.js` (texts only) and `js/main.js` (behaviour only).
- `package.json` has a single `dev` script (`npx serve .`) for local preview only.

## Commands

- `npm run dev` — start a local static server for preview. No build, no test, no lint.

## Conventions

### i18n

- All user-facing text lives in `js/i18n.js` as `{ en: {...}, kk: {...}, ru: {...} }`
  with **identical keys** across the three languages.
- English is the default. Kazakh uses correct Kazakh letters
  (ә, ғ, қ, ң, ө, ұ, ү, һ, і). Russian uses Cyrillic.
- HTML elements use `data-i18n="dotted.key"` for text content,
  `data-i18n-ph="key"` for placeholders, and `data-i18n-aria="key"` for aria-labels.
- Keys are dotted paths grouped by section: `nav.home`, `hero.intro`,
  `projects.card1.title`, `form.errEmail`, `page.home.title`, etc.
- Page metadata (`<title>` and `<meta name="description">`) is keyed under
  `page.<pageKey>.title` / `page.<pageKey>.desc`, where `<pageKey>` is the
  `data-page` attribute on `<body>`.
- `main.js` reads `data-i18n` / `data-i18n-ph` / `data-i18n-aria`, resolves the path
  against the current language's dictionary, and sets text content, placeholder or
  aria-label accordingly. It also sets `<html lang>`, `document.title` and the meta
  description.
- Language choice persists in `localStorage` (`portfolio-lang`) and in the URL
  (`?lang=kk`). The header switcher has buttons with `data-lang-btn="en|kk|ru"`.
- Theme choice persists in `localStorage` (`portfolio-theme`) and respects
  `prefers-color-scheme` on first visit. The toggle button has `data-theme-btn`.

### File structure

```
index.html, projects.html, contact.html, 404.html
css/style.css
js/i18n.js, js/main.js
README.md, AGENTS.md, package.json
```

Do not introduce build tools, bundlers, or new JS frameworks. Do not add React, Vue,
or any dependency. The `package.json` stays minimal — only the `dev` preview script.

### CSS naming

- Tokens (colors, spacing, fonts) are CSS custom properties on `:root`, with
  overrides under `:root[data-theme="dark"]`.
- Class names are kebab-case, loosely BEM (`block__element--modifier`). No utility
  framework.
- One stylesheet only: `css/style.css`. Do not split it.
- Light theme colors: bg `#f5f6f8`, text `#22262e`, muted `#6f7480`,
  accent `#5a7196`, soft accent `#dbe3ee`.
- Dark theme colors: bg `#16181d`, text `#e6e8ec`, muted `#9aa0ab`,
  accent `#8fa6c9`, soft accent `#262c38`.
- Headings: Lora (serif). Body: Inter (sans). Both load Cyrillic + Cyrillic-ext from
  Google Fonts. Fallbacks: Georgia / system-ui.
- Max content width ~720px, centered, generous whitespace, text-first.
- Responsive at 360 / 768 / 1280px. Mobile nav becomes a hamburger menu below 768px.

### Animations

- Sections fade and slide up via `IntersectionObserver` (`data-reveal`).
- Hero greeting types itself and cycles through the three languages with a blinking
  cursor.
- The timeline line grows and points appear on scroll.
- Project cards tilt in 3D following the mouse on desktop only (no tilt on touch).
- The hobbies divider vibrates like a guitar string on hover.
- **All** animations are disabled when `prefers-reduced-motion: reduce` is set.

### Behaviour

- The contact form validates client-side with translated messages and opens a
  `mailto:` link on submit. Nothing is stored and no server is contacted.
- No analytics, no tracking, no external requests beyond Google Fonts.

## Acceptance criteria

A change is acceptable when all of these hold:

1. All three languages (en, kk, ru) are complete — every `data-i18n` key resolves in
   every language, including titles, meta descriptions, navigation, buttons, cards,
   timeline, form labels, placeholders, validation messages, footer and the 404 page.
2. The site is responsive at 360px, 768px and 1280px; the navigation becomes an
   accessible hamburger menu on mobile.
3. The site is accessible: semantic landmarks, one `h1` per page, logical heading
   order, visible focus styles, keyboard-accessible menu and switchers, aria-labels on
   icon buttons, `aria-current` on the active nav link, WCAG AA contrast in both
   themes.
4. Both light and dark themes work and the toggle is remembered across reloads.
5. Everything works as plain static files — no build step, no server-side code.
6. No private data is included anywhere. The contact page shows only a placeholder
   phone (`+7 (700) 000-00-00`) and a city-level address (Almaty, Kazakhstan), as
   required by the course; never replace them with real personal data.
7. No "lorem ipsum", no invented facts, no fake links or images. Use only the owner
   information documented in the README and the existing translations.

## What not to do

- Do not add Supabase, a database, auth, or any backend.
- Do not add a bundler, TypeScript compilation, or any build step.
- Do not introduce new dependencies in `package.json` beyond the preview server.
- Do not use purple/indigo/violet color schemes. Keep the calm dusty-blue palette.
- Do not add tracking, analytics, or external scripts beyond Google Fonts.
