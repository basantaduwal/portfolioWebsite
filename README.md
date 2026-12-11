# Basanta Duwal — Developer Portfolio

A dark obsidian and warm gold developer portfolio built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, **Lenis**, **GSAP + ScrollTrigger**, and **Motion**. It showcases Basanta Duwal's profile, interactive skills matrix, education, CV, case studies, and direct contact links.

## Live Links

- **Portfolio:** https://basanta-d.vercel.app/
- **GitHub:** https://github.com/basantaduwal
- **LinkedIn:** https://www.linkedin.com/in/basantaduwal
- **WhatsApp:** https://wa.me/9779767234983

## Features

- **Smooth Scroll & Motion Engine:** Inertial smooth scrolling powered by **Lenis**, synced directly to **GSAP's ticker and ScrollTrigger** for frame-locked scrubbing and smooth anchor navigation.
- **Scroll-Driven Choreography:** Multi-layer hero parallax exit, scroll-velocity skew on the editorial ribbon and dual counter-scrolling tech marquee rows, sticky-stacking opaque project cards with pushback depth, a scroll-drawn vertical gold skills spine, 3D-fanning education cards, a clipped CV strip reveal, and a top scroll progress hairline.
- **Interactive Video Scrubbing:** All-intra keyframe MP4 backdrops — a cursor-scrubbed character portrait in the hero and a lazy-preloaded, scroll-scrubbed reaching-hands finale with a warm gold glow in the contact section.
- **Ambient Background Particles:** A lightweight single-canvas layer (`AmbientEmbers`) rendering drifting gold embers and dust motes with pre-rendered radial glow sprites, scroll parallax, gentle cursor breeze, and automatic pausing when the tab is hidden.
- **Selected Work & Case Studies:** Filterable showcase (`All`, `Full-Stack`, `Frontend`) with live scaled deployment previews, in-page quick-view detail dialogs, and dedicated `/projects/[slug]` case study pages.
- **Skills & CV Viewer:** Interactive skill list that highlights matching projects when clicked, paired with an in-page PDF CV preview modal and direct download link.
- **Contact Form & Direct Channels:** Validated contact form backed by `/api/contact` (with honeypot spam check, optional Resend email delivery, and graceful `mailto:` fallback), plus copy-to-clipboard email, phone, and WhatsApp links.
- **Typography & Accessibility:** Two-tone typewriter headings (`TypedHeading`), deterministic navbar scroll-spy with keyboard `focus-visible` styling, mobile navigation overlay, and `prefers-reduced-motion` support across scroll, video, particle, and UI animations.
- **SEO & Metadata:** JSON-LD `Person` structured data, Open Graph image route (`opengraph-image.jsx`), `robots.js`, and `sitemap.js`.

## Tech Stack

| Category | Technologies |
| --- | --- |
| Framework | Next.js 16 (`App Router`), React 19, JavaScript (JSX) |
| Styling | Tailwind CSS v4 (`@tailwindcss/postcss`) |
| Scrolling & Animation | Lenis, GSAP + ScrollTrigger, Motion (`motion/react`), HTML5 Canvas |
| Typography | `next/font/google` — `Bricolage Grotesque`, `Plus Jakarta Sans`, `JetBrains Mono` |
| Media & Delivery | All-intra H.264 MP4 video loops, optional Resend REST API for contact emails |
| Linting | ESLint 9 (`eslint-config-next`) |

## Selected Projects

| # | Project | Category | Description | Stack | Source |
| --- | --- | --- | --- | --- | --- |
| 01 | [notHuman](https://not-human10.vercel.app/) | Frontend | Experimental interactive web space with pinned GSAP ScrollTrigger hero dive, Lenis smooth scroll, canvas particle field, filterable bento archive, and field notes reader | React 19, Vite, Tailwind CSS v4, Lenis, GSAP, Motion | [GitHub](https://github.com/basantaduwal/notHuman) |
| 02 | [Mini Daraz](https://mini-daraz-mern.vercel.app/) | Full-Stack | MERN e-commerce storefront and order management platform with Customer/Admin roles, JWT & Google OAuth auth, Multer uploads, cart, checkout, and admin console | React 19, Vite 8, Tailwind CSS v4, Node.js, Express 4, MongoDB | [GitHub](https://github.com/basantaduwal/miniDaraz) |
| 03 | [GaminLib](https://gaminlib.vercel.app/) | Frontend | Personal video game library tracker with live collection stats, genre and play-status filters, analytics dashboard, and game import form with cover upload | Next.js 16, React 19, TypeScript, Tailwind CSS v4, Zustand | [GitHub](https://github.com/basantaduwal/GaminLib) |
| 04 | [Codelecta](https://codelecta.vercel.app/) | Frontend | Static multi-page learning platform with a six-course programming catalog (HTML, Python, React Basics, Java, C, PHP), modular CSS3, and account UI flows | HTML5, CSS3, JavaScript, Font Awesome | [GitHub](https://github.com/Codelecta/Codelecta) |
| 05 | [YouTube Clone](https://youtube-clone-bd10.vercel.app/) | Frontend | Responsive YouTube clone backed by YouTube Data API v3 with category feeds, embedded watch page, live view/like/subscriber stats, comments, and recommendations | React 19, Vite, React Router 7, YouTube Data API v3, Moment.js | [GitHub](https://github.com/basantaduwal/youtubeClone) |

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

### Environment Variables (Optional)

Copy `.env.example` to `.env.local` if you want to set a canonical site URL or send contact form submissions directly through Resend:

```bash
APP_URL="https://basanta-d.vercel.app"
RESEND_API_KEY="your_resend_api_key"
CONTACT_FROM_EMAIL="Portfolio <onboarding@resend.dev>"
```

If `RESEND_API_KEY` is omitted, the contact form automatically falls back to opening the visitor's default email client with their message prefilled.

### Scripts

```bash
npm run dev     # Start the Next.js dev server on http://localhost:3000
npm run build   # Create a production build
npm run start   # Run the production server on http://localhost:3000
npm run lint    # Run ESLint across the repository
npm run clean   # Remove .next, out, and dist build folders
```

## Project Structure

```text
portfolioWebsite/
├── public/
│   ├── assets/
│   │   ├── cv/
│   │   │   └── Basanta_Duwal_Junior_Developer_CV.pdf
│   │   └── videos/
│   │       ├── contact-hands.mp4
│   │       └── hero-character.mp4
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── api/contact/route.js         # Contact endpoint (Resend + mailto fallback)
│   │   ├── projects/[slug]/page.jsx     # Dynamic project case study pages
│   │   ├── globals.css                  # Tailwind CSS v4 theme, Lenis helpers, scrollbar
│   │   ├── layout.jsx                   # Root layout, Google Fonts, metadata, JSON-LD
│   │   ├── opengraph-image.jsx          # Generated Open Graph preview image
│   │   ├── page.jsx                     # Main landing page
│   │   ├── robots.js                    # Robots metadata route
│   │   └── sitemap.js                   # Dynamic sitemap metadata route
│   ├── components/
│   │   ├── common/
│   │   │   ├── AmbientEmbers.jsx        # Canvas gold ember and dust particle layer
│   │   │   ├── CursorGlow.jsx           # Reactive cursor aura and click ripples
│   │   │   ├── MotionProvider.jsx       # Global reduced-motion wrapper
│   │   │   ├── ScrollReset.jsx          # Resets scroll to top on load/navigation
│   │   │   └── SmoothScrollProvider.jsx # Lenis synced with GSAP ScrollTrigger
│   │   ├── layout/
│   │   │   ├── EditorialRibbon.jsx      # Scroll-scrubbed velocity-skewed divider ribbon
│   │   │   └── Navbar.jsx               # Fixed top bar, scroll-spy, progress hairline
│   │   ├── sections/
│   │   │   ├── ContactSection.jsx       # Scroll-scrubbed video finale, form, footer
│   │   │   ├── HeroSection.jsx          # Full-bleed portrait hero with parallax exit
│   │   │   ├── ProjectsSection.jsx      # Filterable sticky-stacking deck & modal
│   │   │   ├── SkillsEducationSection.jsx # Skills spotlight, 3D education cards, CV modal
│   │   │   └── TechEcosystemSection.jsx # Dual counter-scrolling marquee rows
│   │   └── ui/
│   │       ├── BackgroundVideo.jsx      # Mouse-scrubbed hero background video
│   │       ├── ProjectVisual.jsx        # Scaled live iframe preview frame
│   │       └── TypedHeading.jsx         # Two-tone typewriter heading component
│   ├── data/
│   │   └── portfolioData.js             # Profile, projects, skills, and education data
│   └── hooks/
│       └── useTypewriter.js             # Typewriter text animation hook
├── .env.example
├── eslint.config.mjs
├── jsconfig.json
├── next.config.mjs
├── package.json
└── postcss.config.mjs
```

## Customization

- **Content & Links:** Edit `src/data/portfolioData.js` to update profile details, projects, skills, and education entries.
- **Sections & Motion:** Update layout or ScrollTrigger choreography inside `src/components/sections/`, `src/components/layout/`, and `src/components/common/`.
- **Styling:** Adjust colors, custom scrollbar rules, and marquee keyframes in `src/app/globals.css`.
- **Media Assets:** Replace the PDF under `public/assets/cv/` or the videos under `public/assets/videos/` (encoding scrubbing videos as all-intra H.264 keeps seeking responsive).

## Contact

- **Email:** basantaduwal10@gmail.com
- **Phone:** +977 9767234983
- **WhatsApp:** [Chat on WhatsApp](https://wa.me/9779767234983)
- **Location:** Kamalbinayak, Bhaktapur
