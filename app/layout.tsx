import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { newsreader, instrumentSerif, instrumentSerifItalic } from '@/lib/fonts';
import { ThemeProvider } from '@/providers/theme-provider';
import { site } from '@/config/site';
import { PRIMARY_NAV, FOOTER_NAV, APPLY_PATH, routes, type RoutePath } from '@/config/routes';
import { getUi } from '@/lib/content';
import { FOOTER_COLUMNS } from '@/config/footer';
import { SkipToContent } from '@/components/navigation/skip-to-content';
import { Header } from '@/components/navigation/header';
import { Footer } from '@/components/navigation/footer';
import { RouteAnnouncer } from '@/components/navigation/route-announcer';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import '@/styles/globals.css';

// metadataBase (§11.1): without it every OG URL ships relative and breaks in social
// crawlers. Site name + URL are single-sourced from config/site (URL via
// NEXT_PUBLIC_SITE_URL; localhost is the dev default).
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Threaded into next-themes so its anti-FOUC script satisfies the nonce CSP (ADR-0002).
  const nonce = (await headers()).get('x-nonce') ?? undefined;

  // Nav derived from the Route Registry (§4) — the app/ layer composes it and passes it to the
  // prop-driven Header/Footer (the boundaries rule keeps components/ from importing config/).
  const ui = getUi();
  const toItem = (p: RoutePath) => ({ href: p, label: routes[p].label });
  const inlineNav = PRIMARY_NAV.filter((p) => p !== APPLY_PATH).map(toItem);
  const applyItem = { href: APPLY_PATH, label: routes[APPLY_PATH].label };
  const footerNav = FOOTER_NAV.map(toItem);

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
          <Header
            wordmark={site.name}
            inlineNav={inlineNav}
            applyItem={applyItem}
            menuItems={inlineNav}
            menuFooterItems={footerNav}
            openLabel={ui.openMenu}
            closeLabel={ui.closeMenu}
            themeToggle={<ThemeToggle />}
          />
          {children}
          <Footer columns={FOOTER_COLUMNS} ctaHref={APPLY_PATH} />
          <RouteAnnouncer />
        </ThemeProvider>
      </body>
    </html>
  );
}
