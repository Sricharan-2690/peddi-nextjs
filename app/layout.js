import './globals.css';
import Providers from '../components/Providers';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ParticlesBackground from '../components/ParticlesBackground';
import ScrollProgress from '../components/ScrollProgress';
import SoundToggle from '../components/SoundToggle';

export const metadata = {
  metadataBase: new URL('https://peddimovie.vercel.app'),
  title: {
    default: 'Peddi Movie — Official Website | Releasing 30 April 2026',
    template: '%s | Peddi Movie'
  },
  description: 'Peddi — official Telugu movie website. Ram Charan as Peddi Pehelwan. Directed by Buchi Babu Sana. Music by A.R. Rahman. Watch the trailer, explore the cast, listen to music and book tickets. Releasing 30 April 2026.',
  keywords: ['Peddi movie', 'Ram Charan', 'Peddi Telugu movie', 'Buchi Babu Sana', 'AR Rahman', 'Janhvi Kapoor', 'Peddi 2026', 'Peddi trailer', 'Chikiri song', 'Peddi release date'],
  authors: [{ name: 'Peddi Movie Official' }],
  openGraph: {
    type: 'video.movie',
    locale: 'en_IN',
    url: 'https://peddimovie.vercel.app',
    siteName: 'Peddi Movie Official',
    title: 'Peddi Movie — Releasing 30 April 2026',
    description: 'Ram Charan stars as Peddi Pehelwan in this epic Telugu action drama. Directed by Buchi Babu Sana, Music by AR Rahman. Releasing April 30, 2026.',
    images: [
      {
        url: '/og-poster.jpg',
        width: 1200,
        height: 630,
        alt: 'Peddi Movie Official Poster',
      }
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Peddi Movie — Releasing 30 April 2026',
    description: 'Official website of Peddi Telugu movie. Ram Charan as Peddi Pehelwan. Releasing April 30, 2026.',
    images: ['/og-poster.jpg'],
    creator: '@PeddiMovieOffl',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://peddimovie.vercel.app',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <ParticlesBackground />
          <SoundToggle />
          <ScrollProgress />
          <Navbar />
          <main className="flex-1 w-full min-h-screen flex flex-col">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
