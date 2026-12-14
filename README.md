# Sonam Sikarwar · Portfolio

My personal portfolio: an animated, themeable one-page site with a few features you won't find on most portfolios. Built with React, Tailwind CSS and Motion.

**Live site:** <https://sonam1107.github.io> · **For recruiters:** <https://sonam1107.github.io/?recruiter>

## What makes it different

| Feature | What it does |
| --- | --- |
| **Theme Lab** | Visitors pick from 6 color palettes, shuffle a random one, switch between 5 animated backgrounds, and turn motion or the cursor ring off. The choice is remembered. |
| **Recruiter mode** | A one-screen, 60-second summary: best project, key skills, certificates and contact buttons. Adding `?recruiter` to the link opens it straight away, so I can send recruiters a direct link. |
| **Terminal** | A working command line in the page. Try `help`, `projects`, `theme sunset`, `bg particles` or `sudo hire-me`. Up arrow recalls earlier commands. |
| **Command palette** | Press Ctrl+K (Cmd+K on Mac) to search and run any action: jump to a section, change theme, copy my email, download my resume. |
| **Live GitHub panel** | Loads my latest public repositories and language mix from the GitHub API on every visit, so it never goes out of date. |
| **Case studies** | Click a project and its screenshot glides into a window with features, tech and what I learned. |
| **Local time** | Shows my current time in India, so visitors abroad know when I'm likely to reply. |

## Trending effects used

- Aurora, constellation, retro grid and wave backgrounds, plus a light that follows the mouse and a film-grain texture
- Name that animates in letter by letter, and a role line with a scramble / decoder effect
- Magnetic buttons, 3D tilt cards with a spotlight, a cursor ring
- Bento grid with counters, an endless skills marquee, a timeline that draws itself as you scroll
- Glass (frosted) cards, gradient text, a spinning gradient border on the "in progress" certificate
- Scroll progress bar, smooth shared-layout animations, confetti on resume download

## Accessibility and care

- Every animation stops if the visitor's system asks for reduced motion, or if they turn on Calm mode
- All overlays close with Esc, and the main parts work with the keyboard
- The cursor ring only appears with a mouse, never on touch screens, and the normal pointer is never hidden
- Works on phones: the menu becomes a drop-down and no part of the page scrolls sideways

## Built with

| What | Why |
| --- | --- |
| [React 19](https://react.dev) | Components and state for the interactive parts |
| [Vite](https://vite.dev) | Fast dev server and production build |
| [Tailwind CSS 4](https://tailwindcss.com) | Styling. The theme colors are CSS variables, so the Theme Lab can change them live |
| [Motion](https://motion.dev) | Animations: reveals, springs, layout transitions, scroll-linked effects |
| Canvas API | The constellation background and confetti |
| GitHub REST API | The live repositories panel |
| Fonts | Space Grotesk, Inter and JetBrains Mono from Google Fonts (SIL Open Font License) |

The effects were written for this site, inspired by component libraries such as React Bits and Aceternity UI. The "Mint Night" palette came from Realtime Colors. No component code was copied, and there is no icon library: the icons are small inline SVGs in `src/components/Icon.jsx`.

## Run it

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev
```

Open the address it prints, usually <http://localhost:5173>.

To make the production build in `dist/`:

```bash
npm run build
npm run preview
```

## Change the content

Everything written on the site is in **`src/data/profile.js`**: name, intro, projects, skills, certificates and the timeline. Edit that file and the whole site updates. Project screenshots and certificates live in `public/`, and the resume is `public/Sonam_Sikarwar_Resume.pdf`.

To add or change a color palette, edit `src/theme/themes.js`.

## Folders

```
src/
├── App.jsx              page layout, shortcuts, overlays
├── data/profile.js      all the text and links
├── theme/themes.js      color palettes and backgrounds
├── components/
│   ├── Background.jsx   aurora, constellation, grid, waves
│   ├── effects.jsx      reveal, split text, magnetic, tilt, marquee, cursor
│   ├── Hero, About, Projects, Skills, Journey, Contact...
│   ├── ThemeLab.jsx, CommandPalette.jsx, Terminal.jsx, RecruiterMode.jsx
│   └── Icon.jsx         inline SVG icons
├── hooks/               saved settings, active section, scroll line
└── lib/confetti.js
```

## How it goes online

The site is hosted for free on GitHub Pages. The workflow in `.github/workflows/deploy.yml` builds it and publishes it every time I push to `main`, so updating the live site is just:

```bash
git add -A
git commit -m "Describe the change"
git push
```

The new version is live about a minute later. Progress shows in the repository's **Actions** tab.
