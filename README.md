# Ali Ammar — Engineering Portfolio

A responsive portfolio presenting Ali Ammar's production engineering work across full-stack platforms, payments, applied AI, data systems, and real-time audio software.

## Problem and solution

Engineering portfolios often become generic galleries that hide operating context and measurable delivery. This site uses a focused single-page narrative: a concise professional introduction, verified career metrics, production projects, client platforms, current experience, technical capabilities, education, and a filterable repository archive. It remains a dependency-free static site for fast delivery and inexpensive hosting.

## Features

- Responsive dark/light interface with a grid canvas, indigo-to-pink accents, ambient lighting, and glass-style panels.
- Career proof metrics for experience, production applications, client platforms, and verified GitHub commit volume.
- Featured live projects with outcomes, technology stacks, source links, and deployment links.
- Client-delivery cards for PBT Payment Solutions, LocumSmart, and Aristidou Property Manager.
- Current-role summary with the 17-module zero-downtime migration and end-to-end delivery responsibilities.
- Filterable archive of 33 public engineering projects.
- Theme persistence, mobile navigation, scroll-aware controls, keyboard focus, skip navigation, and reduced-motion support.
- Search/social metadata, JSON-LD person data, favicon, and a custom 404 page.
- Automated validation, tests, and GitHub Pages deployment.

## Tech stack

| Technology | Purpose |
| --- | --- |
| HTML5 | Semantic, dependency-free page structure with broad platform support. |
| CSS3 | Responsive layouts, design tokens, theme variants, motion preferences, and the complete visual system. |
| JavaScript | Project filtering, theme persistence, mobile navigation, reveal behavior, and scroll state. |
| Node.js 22+ | Built-in testing, source validation, and local preview tooling without runtime packages. |
| GitHub Actions | Mainstream CI/CD automation integrated directly with the repository. |
| GitHub Pages | Free HTTPS static hosting tied to the repository's default branch. |

React or Next.js would be appropriate for server behavior or content-heavy routing. They are intentionally not used because this portfolio is a static presentation with no production runtime dependency requirement.

## Architecture

```mermaid
flowchart LR
    V[Visitor] --> P[GitHub Pages]
    P --> H[index.html]
    H --> C[styles.css]
    H --> J[script.js]
    J --> R[Project data and interactions]
    G[Push or pull request] --> A[GitHub Actions]
    A --> Q[Lint, test, validate]
    Q -->|main branch| P
```

The browser receives static HTML, CSS, and JavaScript. Project information is stored locally in `script.js`; no API, database, build server, or client framework is required.

## Prerequisites

- Node.js `22.x` or newer
- npm `10.x` or newer
- Git `2.50` or newer

## Getting started

```bash
git clone https://github.com/aliammar-byte/aliammar-byte.github.io.git
cd aliammar-byte.github.io
npm ci
npm run dev
```

Open `http://127.0.0.1:8080`.

## Configuration

The portfolio does not require runtime environment variables.

| Name | Purpose | Example | Required |
| --- | --- | --- | --- |
| `PORT` | Overrides the local preview-server port. | `8080` | No |

The committed `.env.example` records that production has no environment requirements. `PORT` is read from the shell when running the preview server and does not require an environment file.

## Usage

- Use the navigation to jump to production work, experience, education, skills, or contact.
- Change between dark and light presentation modes with the theme control.
- Open live applications or source repositories from the featured cards.
- Explore verified client platforms from the client-delivery section.
- Filter the project archive by Audio, Web and APIs, AI and Data, or Games and CS.

Live site: [https://aliammar-byte.github.io/](https://aliammar-byte.github.io/)

## Testing

```bash
npm run lint
npm test
npm run build
npm run check
```

`npm run check` executes the complete quality gate. Tests verify landmarks, navigation targets, project completeness, current identity links, and proof metrics. Validation checks JavaScript syntax, required sections, assets, responsive CSS, reduced-motion support, and canonical metadata.

## Deployment

Every pull request runs validation and tests. A push to `main` runs the same checks and publishes the repository root through GitHub Pages using `.github/workflows/pages.yml`.

No container is required because the production artifact is static and GitHub Pages serves it directly. Failed validation or tests prevent deployment.

## Project structure

```text
.
├── .github/workflows/pages.yml  # CI and GitHub Pages deployment
├── scripts/
│   ├── serve.mjs                # Dependency-free local HTTP server
│   └── validate.mjs             # Source and accessibility guardrails
├── tests/portfolio.test.mjs     # Node.js unit and structure tests
├── .env.example                 # Environment contract
├── .nojekyll                    # Disables Jekyll processing
├── 404.html                     # Branded not-found page
├── index.html                   # Portfolio content and semantic structure
├── script.js                    # Project data and interactions
├── styles.css                   # Design system and responsive layouts
├── package.json                 # Verified development commands
└── README.md                    # Project documentation
```

## Roadmap and known limitations

- Project and commit metrics are maintained manually; there is no public GitHub API request at runtime.
- Contact uses a direct email link rather than a hosted form.
- Google Fonts require network access; system sans-serif fonts are the fallback.
- The site is intentionally single-page and has no individual project case-study routes.
- Private work is summarized only through non-sensitive, verified outcomes.

## License and author

Licensed under the MIT License.

Designed and maintained by **Ali Ammar** (`ali.ammar.dev.tech@gmail.com`).
