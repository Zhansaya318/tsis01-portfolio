# Amanbay Zhansaya — Personal Portfolio

A static, multilingual personal portfolio for Amanbay Zhansaya, a 3rd-year Computer
Engineering and Software student at KBTU (Almaty). Built for the Software Engineering
course assignment (KBTU, TSIS #01).

The site is fully static: semantic HTML5, one CSS file, vanilla JavaScript. No build
step, no frameworks, no server. It runs on any static host — including InfinityFree
shared hosting — by uploading the files through the File Manager.

## Languages

Three full translations live side by side:

- **English (en)** — default
- **Kazakh (kk)** — uses proper Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і)
- **Russian (ru)**

All texts are stored in a single object in `js/i18n.js`. HTML elements carry
`data-i18n="dotted.key"` and `js/main.js` fills them in. A language switcher in the
header lets visitors change language on any page. The choice is saved in
`localStorage` and reflected in the URL (`?lang=kk`), and is kept when navigating
between pages. On switching, `<html lang>`, the document title and the meta
description update, and the content crossfades smoothly.

## Pages

1. **index.html** — main page with one long scroll: hero (animated typing greeting that
   cycles "Hello! → Сәлем! → Привет!"), education, learning portfolio, achievements,
   extracurricular, hobbies (with a guitar-string divider), and future plans.
2. **projects.html** — "My path" timeline that draws itself on scroll, plus project
   cards that gently tilt in 3D following the mouse on desktop.
3. **contact.html** — email and GitHub links, a contact form with client-side
   validation and translated messages (opens a `mailto:` link on submit), and a short
   privacy statement.
4. **404.html** — translated "page not found" with a link home.

## Folder structure

```
.
├── index.html
├── projects.html
├── contact.html
├── 404.html
├── css/
│   └── style.css
├── js/
│   ├── i18n.js
│   └── main.js
├── README.md
├── AGENTS.md
└── package.json
```

## Run locally

A `dev` script is included only for local preview — it starts a simple static server:

```bash
npm run dev
```

This runs `npx serve .`. No build step is needed; the site is plain static files.

## Deploy to InfinityFree

1. Log in to your InfinityFree control panel and open the **File Manager**.
2. Select the `htdocs` folder of your domain/subdomain.
3. Upload every file and folder listed in the folder structure above:
   - the four HTML files at the root of `htdocs`
   - the `css/` folder (with `style.css`)
   - the `js/` folder (with `i18n.js` and `main.js`)
4. Make sure file names keep their exact case and extensions.
5. Visit your domain — the site works immediately. No server-side code is required.

You can also upload a ZIP via the File Manager and extract it inside `htdocs`.

## Themes

A light and a dark theme are included. The theme toggle in the header is remembered in
`localStorage` and respects the system `prefers-color-scheme` on first visit.

## Accessibility

- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`).
- One `h1` per page, logical heading order.
- Visible focus styles, keyboard-accessible menu, language and theme switchers.
- `aria-label`s on icon buttons, `aria-current` on the active nav link.
- A skip-to-content link.
- WCAG AA contrast in both themes.
- All animations are disabled when `prefers-reduced-motion` is set.

## Privacy

The site collects no personal data and includes no analytics or tracking. Only the
language and theme preferences are saved in the browser's `localStorage`. The contact
form opens a `mailto:` link — nothing is stored or sent to a server.
