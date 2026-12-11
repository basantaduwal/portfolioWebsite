# Basanta Duwal — Developer Portfolio

A cinematic, responsive developer portfolio built with Next.js (App Router), React, JavaScript (JSX), Tailwind CSS, and Motion. It presents Basanta Duwal's profile, skills, education, CV, and selected web development projects.

## Live Portfolio

- Portfolio: https://basanta-d.vercel.app/
- GitHub: https://github.com/basantaduwal
- LinkedIn: https://www.linkedin.com/in/basantaduwal

## Features

- Scroll-based parallax hero with an interactive mouse-scrubbed background video
- Animated cursor spotlight and reduced-motion support
- Filterable project gallery for Full-Stack and Frontend work
- Live project previews using scaled embedded deployment URLs
- Project detail dialogs with technology stacks and key contributions
- Skills, education, contact, and downloadable/previewable CV sections
- Responsive navigation and layouts for mobile and desktop
- Contact form that validates input and opens the visitor's email application
- Copy-to-clipboard email actions

## Tech Stack

- Next.js 16 (App Router)
- React 19 (JSX)
- Tailwind CSS 4 (`@tailwindcss/postcss`)
- Motion (`motion/react`)
- `next/font/google` (`Bricolage Grotesque`, `Plus Jakarta Sans`, `JetBrains Mono`)

## Selected Projects

| Project | Description | Stack |
| --- | --- | --- |
| [Mini Daraz](https://mini-daraz-mern.vercel.app/) | Full-stack e-commerce application with persistent storage and separate user/admin workflows | React, Node.js, Express.js, MongoDB |
| [Codelecta](https://codelecta.vercel.app/) | Responsive online learning platform with reusable components and accessible interfaces | React, JavaScript, HTML5, CSS3 |
| [Gaming Library](https://gaminlib.vercel.app/) | Responsive game collection manager with complete CRUD workflows | React, JavaScript |

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Installation

```bash
git clone https://github.com/basantaduwal/portfolioWebsite.git
cd portfolioWebsite
npm install
```

### Development

```bash
npm run dev
```

The development server runs at `http://localhost:3000`.

### Production Build

```bash
npm run build
npm run start
```

### Linting

```bash
npm run lint
```

## Project Structure

```text
portfolioWebsite/
├── public/
│   ├── assets/
│   │   ├── cv/                    # CV PDF
│   │   └── videos/                # Background videos
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── globals.css            # Global theme, Tailwind CSS v4, keyframes
│   │   ├── layout.jsx             # Root layout, Google Fonts, metadata
│   │   └── page.jsx               # Home page composing all sections
│   ├── components/
│   │   ├── common/
│   │   │   ├── CursorGlow.jsx          # Reactive cursor aura and click ripples
│   │   │   ├── MotionProvider.jsx    # Reduced-motion configuration wrapper
│   │   │   ├── ScrollReset.jsx       # Scroll-to-top on route change
│   │   │   └── SmoothScrollProvider.jsx # Lenis + GSAP ScrollTrigger setup
│   │   ├── layout/
│   │   │   ├── EditorialRibbon.jsx
│   │   │   └── Navbar.jsx
│   │   ├── sections/
│   │   │   ├── ContactSection.jsx
│   │   │   ├── HeroSection.jsx
│   │   │   ├── ProjectsSection.jsx
│   │   │   ├── SkillsEducationSection.jsx
│   │   │   └── TechEcosystemSection.jsx
│   │   └── ui/
│   │       ├── BackgroundVideo.jsx
│   │       ├── ProjectVisual.jsx
│   │       └── TypedHeading.jsx
│   ├── data/
│   │   └── portfolioData.js       # Profile, projects, skills, and education data
│   └── hooks/
│       └── useTypewriter.js       # Typewriter animation hook
├── eslint.config.mjs
├── jsconfig.json
├── next.config.mjs
├── package.json
└── postcss.config.mjs
```

## Customization

- Update profile, education, skills, projects, and social links in `src/data/portfolioData.js`.
- Edit page sections under `src/components/sections/`, UI widgets under `src/components/ui/`, and layout chrome under `src/components/layout/`.
- Adjust global styles and animations in `src/app/globals.css`.
- Replace media and CV assets under `public/assets/` (`cv/` for the PDF, `videos/` for clips).

## Contact

- Email: basantaduwal10@gmail.com
- Phone: +977 9767234983
- Location: Kamalbinayak, Bhaktapur
