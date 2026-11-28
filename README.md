# Ali Ammar — Engineering Portfolio

A responsive portfolio for presenting Ali Ammar’s production engineering work across full-stack platforms, payments, applied AI, and real-time audio.

## Problem and solution

Engineering portfolios often become generic project galleries that hide outcomes, operating context, and technical breadth. This site uses a narrative single-page structure to connect Ali’s profile, production experience, education, selected products, public repositories, delivery outcomes, and competencies. It remains a dependency-free static site so it is fast, portable, and inexpensive to host.

## Features

- Responsive dark interface with a cyan, navy, and gradient visual system.
- Keyboard navigation, skip link, accordion controls, and reduced-motion support.
- Filterable archive of 33 public engineering projects.
- Horizontally scrollable selected-work cards with touch and button controls.
- Experience timeline, education, delivery highlights, and competency sections.
- Search and social metadata, JSON-LD person data, favicon, and custom 404 page.
- Automated validation, tests, and GitHub Pages deployment.

## Tech stack

| Technology | Purpose |
| --- | --- |
| HTML5 | Semantic, dependency-free page structure with broad platform support. |
| CSS3 | Responsive layout, component styling, motion preferences, and visual design without a runtime framework. |
| JavaScript | Project filtering, accordions, navigation, carousel controls, and reveal behavior. |
| Node.js 22+ | Built-in test runner, source validation, and local preview tooling with no runtime packages. |
| GitHub Actions | Mainstream CI/CD automation integrated directly with the repository. |
| GitHub Pages | Free HTTPS static hosting tied to the repository’s default branch. |

React or Next.js would fit a site requiring server behavior or content-heavy routing. They are intentionally not used because this portfolio is a single static experience with no need for production dependencies.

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
| `PORT` | Overrides the local preview server port. | `8080` | No |

The committed `.env.example` records that production has no environment requirements. `PORT` is read from the shell when running the preview server and does not require an environment file.

## Usage

- Use the navigation to jump to profile, experience, education, projects, open source, skills, or contact.
- Use the circular controls beside “Selected work” or swipe horizontally on touch devices.
- Filter the open-source archive by Audio, Web & APIs, AI & Data, or Games & CS.
- Use the profile accordions to explore Ali’s engineering focus areas.

Live site: [https://aliammar-byte.github.io/](https://aliammar-byte.github.io/)

## Testing

```bash
npm run lint
npm test
npm run build
npm run check
```

`npm run check` executes the complete quality gate. Tests verify landmarks, navigation targets, project completeness, and migrated URLs. Validation checks JavaScript syntax, required sections, assets, responsive CSS, reduced-motion support, and canonical metadata.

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
├── styles.css                   # Design system and responsive styles
├── package.json                 # Verified development commands
└── README.md                    # Project documentation
```

## Roadmap and known limitations

- Project data is maintained manually in `script.js`; there is no GitHub API synchronization.
- Contact uses email and phone links rather than a hosted form.
- Google Fonts require network access; system sans-serif fonts are fallbacks.
- The site is intentionally single-page and has no individual project case-study routes.

## License and author

Licensed under the MIT License.

Designed and maintained by **Ali Ammar** (`ali.ammar.dev.tech@gmail.com`).
