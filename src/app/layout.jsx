import {
  Bricolage_Grotesque,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import { MotionProvider } from '../components/common/MotionProvider';
import { Preloader } from '../components/common/Preloader';
import { SmoothScrollProvider } from '../components/common/SmoothScrollProvider';
import { PROFILE } from '../data/portfolioData';
import './globals.css';

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-heading',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

const siteUrl = process.env.APP_URL || 'https://basantaduwal.vercel.app';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Basanta Duwal | Portfolio',
    template: '%s · Basanta Duwal',
  },
  description:
    'Portfolio of Basanta Duwal — BSc (Hons) IT student and full-stack web developer building responsive applications with React, Next.js, Node.js, and MongoDB.',
  openGraph: {
    title: 'Basanta Duwal | Portfolio',
    description:
      'Portfolio of Basanta Duwal — BSc (Hons) IT student and full-stack web developer building responsive applications with React, Next.js, Node.js, and MongoDB.',
    url: siteUrl,
    siteName: 'Basanta Duwal',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Basanta Duwal | Portfolio',
    description:
      'Full-stack and frontend web applications built with React, Next.js, Node.js, Express.js, and MongoDB.',
  },
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: PROFILE.name,
  jobTitle: 'Full-Stack & Frontend Web Developer',
  email: `mailto:${PROFILE.email}`,
  url: siteUrl,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bhaktapur',
    addressCountry: 'NP',
  },
  sameAs: [PROFILE.githubUrl, PROFILE.linkedinUrl],
  knowsAbout: [
    'React.js',
    'Next.js',
    'JavaScript',
    'Node.js',
    'Express.js',
    'MongoDB',
    'HTML5',
    'CSS3',
    '.NET',
    'REST APIs',
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${bricolageGrotesque.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <MotionProvider>
          <Preloader />
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
