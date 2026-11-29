# Nourhan Elshami — Personal Portfolio

The personal portfolio website of **Nourhan Elshami**, Programming Instructor & Full-Stack Developer.

**Live site:** https://nurture-nav-neat.lovable.app

## About

A modern, fully responsive single-page portfolio with a dark navy / white / cyan design. Sections:

- **Home** — hero with animated typing effect, intro, and quick stats
- **About** — background and teaching/development profile
- **Skills** — animated progress bars with icons
- **Experience** — timeline of teaching and development work
- **Projects** — filterable project grid with live demo and GitHub links
- **Teaching** — topics taught (HTML & CSS, JavaScript, Bootstrap, PHP, MySQL, Vue.js, React)
- **Contact** — validated contact form plus GitHub, LinkedIn, and email links

## Tech Stack

The project has two layers:

**The portfolio site** (`public/portfolio/`) — a plain static site, no build step:

- HTML5, CSS3, vanilla JavaScript
- Bootstrap 5, Font Awesome, Google Fonts (all via CDN)

**The hosting app** (repo root) — a TanStack Start application that serves the site and provides SSR, routing, and deployment:

- TanStack Start + TanStack Router + TanStack Query
- React 19 + TypeScript (strict)
- Vite, Tailwind CSS 4, Radix UI / shadcn-style components available for future pages
- ESLint + Prettier

The home route (`src/routes/index.tsx`) embeds the static portfolio so the deployed app shows the real site at `/`.

## Getting Started

Prerequisites: Node.js and npm (installing Node via [nvm](https://github.com/nvm-sh/nvm#installing-and-updating) is recommended).

```sh
git clone https://github.com/nourhanelshami-dev/nourelshami-portfolio.git
cd nourelshami-portfolio
npm install
npm run dev
```

Other scripts:

```sh
npm run build     # production build
npm run preview   # preview the production build
npm run lint      # ESLint
npm run format    # Prettier
```

**Just want to edit the portfolio?** Open `public/portfolio/index.html` directly in a browser (or with VS Code Live Server). It is plain HTML/CSS/JS with relative paths, so it works with no tooling at all.

## Project Structure

```
├── public/
│   └── portfolio/          # The portfolio itself (static site)
│       ├── index.html      # All page markup
│       ├── css/style.css   # Custom design system (colors, layout, animations)
│       ├── js/main.js      # Navbar, typing effect, scroll reveal, filters, form
│       └── images/         # Profile and project images
├── src/
│   ├── routes/
│   │   ├── __root.tsx      # Root layout, meta tags, 404 and error pages
│   │   └── index.tsx       # Home route, serves the portfolio
│   ├── lib/                # Utilities
│   ├── router.tsx          # Router setup
│   ├── server.ts           # SSR server entry
│   └── styles.css          # App-wide styles (Tailwind)
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## Customizing the Portfolio

- **Text, sections, links:** edit `public/portfolio/index.html` (intro, experience entries, project cards, Live Demo / GitHub URLs, social links).
- **Colors and fonts:** edit the CSS variables at the top of `public/portfolio/css/style.css`.
- **Images:** replace files in `public/portfolio/images/`, keeping the same names, or update the `src` attributes.
- **Skill percentages:** change the `data-value` attribute on each `.progress-bar` in `index.html`.
- **Typing effect roles:** edit the `roles` array in `public/portfolio/js/main.js`.

## Deployment

This repository is connected to [Lovable](https://lovable.dev): pushing to `main` syncs the changes back and redeploys the live site. The static portfolio in `public/portfolio/` can also be deployed on its own to GitHub Pages or Netlify with no build step; see `public/portfolio/README.md` for instructions.

## Contact

Nourhan Elshami — Programming Instructor & Full-Stack Developer

- GitHub: [@nourhanelshami-dev](https://github.com/nourhanelshami-dev)
