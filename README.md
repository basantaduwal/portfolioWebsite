# Basanta Duwal — Developer Portfolio

A cinematic, responsive developer portfolio built with React, TypeScript, Vite, Tailwind CSS, and Motion. It presents Basanta Duwal's profile, skills, education, CV, and selected web development projects.

## Live Portfolio

- Portfolio: https://basantaduwal.vercel.app
- GitHub: https://github.com/basantaduwal
- LinkedIn: https://www.linkedin.com/in/basantaduwal

## Features

- Scroll-based parallax hero with an interactive background video
- Animated cursor spotlight and reduced-motion support
- Filterable project gallery for Full-Stack and Frontend work
- Live project previews using embedded deployment URLs
- Project detail dialogs with technology stacks and key contributions
- Skills, education, contact, and downloadable CV sections
- Responsive navigation and layouts for mobile and desktop
- Contact form that validates input and opens the visitor's email application
- Copy-to-clipboard email actions

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- Motion
- Lucide React
- Google Fonts

## Selected Projects

| Project | Description | Stack |
| --- | --- | --- |
| [Mini Daraz](https://mini-daraz-mern.vercel.app/) | Full-stack e-commerce application with persistent storage and separate user/admin workflows | React, Node.js, Express.js, MongoDB |
| [Codelecta](https://codelecta.vercel.app/) | Responsive online learning platform with reusable components and accessible interfaces | React, JavaScript, HTML5, CSS3 |
| [Gaming Library](https://gaminlib.vercel.app/) | Responsive game collection manager with complete CRUD workflows | React, JavaScript |

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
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
npm run preview
```

The production-ready files are generated in `dist/`.

### TypeScript Validation

```bash
npm run lint
```

## Project Structure

```text
portfolioWebsite/
├── public/
│   └── assets/
│       └── aistudio/       # CV and media assets
├── src/
│   ├── components/         # Portfolio sections and UI components
│   ├── data/
│   │   └── portfolioData.ts
│   ├── hooks/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Environment Variables

The current portfolio UI does not require API keys or environment variables for local development.

An [.env.example](.env.example) file is included for compatibility with hosted AI Studio or Cloud Run environments. Values such as `GEMINI_API_KEY` and `APP_URL` are not used by the portfolio's current React components.

Never commit a real `.env` file or secrets to source control.

## Customization

- Update profile, education, skills, projects, and social links in `src/data/portfolioData.ts`.
- Adjust page sections in `src/components/`.
- Change the global theme, typography, and base styles in `src/index.css`.
- Replace media and the CV under `public/assets/aistudio/`.

## Contact

- Email: basantaduwal10@gmail.com
- Phone: +977 9767234983
- Location: Kamalbinayak, Bhaktapur

## License

This project is provided for portfolio and educational use.
