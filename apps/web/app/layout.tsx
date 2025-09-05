import '@/styles/globals.css';
import { AuthProvider } from '@/components/AuthProvider';
import { WishlistProvider } from '@/components/WishlistProvider';
import Header from '@/components/Header';
import { Inter as InterFont } from 'next/font/google';
import type { Metadata } from 'next';

const inter = InterFont({ subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  title: 'Spectra Market',
  description: 'Modern NFT Marketplace',
};

const themeInitScript = `
(function() {
  try {
    const stored = localStorage.getItem('theme');
    const sysDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = stored === 'light' || stored === 'dark' ? stored : (sysDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
  } catch(e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en' data-theme='dark' suppressHydrationWarning>
      <head>
        <link rel='icon' href='/favicon.ico' />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className={`${inter.className} bg-ink min-h-screen`}>
        <div className='min-h-screen bg-hero-gradient flex flex-col'>
          <AuthProvider>
            <WishlistProvider>
              <Header />
              <main className='flex-1'>
                <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8'>
                  {children}
                </div>
              </main>
              <Footer />
            </WishlistProvider>
          </AuthProvider>
        </div>
      </body>
    </html>
  );
}



function Footer() {
  return (
    <footer className='border-t border-white/10 mt-16'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 text-sm text-white/60'>
        © {new Date().getFullYear()} Spectra Market. Crafted with gradients and glass.
      </div>
    </footer>
  );
}