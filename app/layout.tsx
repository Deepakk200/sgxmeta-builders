import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { newsreader, instrumentSerif, instrumentSerifItalic } from '@/lib/fonts';
import { ThemeProvider } from '@/providers/theme-provider';
import { site } from '@/config/site';
import { APPLY_PATH } from '@/config/routes';
import { FOOTER_COLUMNS } from '@/config/footer';
import { SkipToContent } from '@/components/navigation/skip-to-content';
import { Header } from '@/components/navigation/header';
import { Footer } from '@/components/navigation/footer';
import { RouteAnnouncer } from '@/components/navigation/route-announcer';
import '@/styles/globals.css';


export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Threaded into next-themes so its anti-FOUC script satisfies the nonce CSP (ADR-0002).
  const nonce = (await headers()).get('x-nonce') ?? undefined;

  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} ${newsreader.variable} ${instrumentSerif.variable} ${instrumentSerifItalic.variable}`}
    >
      <body>
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
          nonce={nonce}
        >
          <SkipToContent />
          <Header />
          {children}
          <Footer columns={FOOTER_COLUMNS} ctaHref={APPLY_PATH} />
          <RouteAnnouncer />
        </ThemeProvider>
      </body>
    </html>
  );
}
