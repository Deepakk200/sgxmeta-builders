import Link from 'next/link';
import { APPLY_PATH, PROGRAM_PATH } from '@/config/routes';
import { Container } from '@/components/layout/container';

// Hero §01 — type-forward, DATA-FREE (Design Constitution, CLAUDE.md). A single centered thesis, then
// ONE quiet anchor: a lone manifest line-item — an idea enters the manifest and leaves as a shipped
// product, the passage between them drawn as a single copper hairline. It does NOT enumerate the six
// Builder-Journey stages; that ordered device belongs to §05 only. Server Component: all motion is CSS
// (styles/hero.css), one orchestration on mount then absolute stillness. Reduced-motion renders the
// final state (the copper hairline fully drawn).

export function Hero() {
  return (
    <section aria-labelledby="page-title" className="overflow-hidden pt-16 md:pt-24">
      <Container width="shell" className="w-full">
        <div className="mx-auto max-w-[1100px] text-center">
          {/* Eligibility lives here only — the single source of truth. */}
          <p className="hero-fade flex items-center justify-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-slate">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ultramarine" />
            Open to Sagnex users and anyone they refer
          </p>

          <h1
            id="page-title"
            tabIndex={-1}
            className="mx-auto mt-7 text-balance font-display font-normal tracking-[-0.02em] text-ink text-[clamp(2.1rem,7vw,6rem)] leading-[0.95] focus:outline-none"
          >
            <span className="block overflow-hidden pb-[0.05em]">
              <span className="hero-line block" style={{ animationDelay: '80ms' }}>
                An idea is not the hard part.
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.05em]">
              <span className="hero-line block" style={{ animationDelay: '180ms' }}>
                Building it is.
              </span>
            </span>
          </h1>

          <p className="hero-up mx-auto mt-8 max-w-[54ch] text-[19px] leading-[1.6] text-slate" style={{ animationDelay: '420ms' }}>
            The Sagnex Builder Program takes an idea from review to launch — and stays on after it ships.
          </p>

          <div className="hero-up mt-10 flex flex-wrap items-center justify-center gap-6" style={{ animationDelay: '520ms' }}>
            <Link
              href={APPLY_PATH}
              className="group relative inline-flex h-[52px] items-center justify-center rounded bg-ultramarine px-7 text-paper transition duration-150 ease-manifest hover:-translate-y-px hover:[background-color:color-mix(in_srgb,var(--ultramarine)_94%,black)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              Apply to build
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1 left-1/2 h-px w-[60%] -translate-x-1/2 origin-center scale-x-0 bg-copper transition-transform duration-150 ease-manifest group-hover:scale-x-100"
              />
            </Link>
            <Link
              href={PROGRAM_PATH}
              className="relative inline-block border-b border-mist pb-px text-ink after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-left after:scale-x-0 after:bg-copper after:transition-transform after:duration-[180ms] after:ease-manifest hover:after:scale-x-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              How the program works
            </Link>
          </div>

          {/* One quiet anchor: a single manifest line-item. The copper hairline is the passage. */}
          <div className="hero-anchor mt-14" style={{ animationDelay: '640ms' }}>
            <div
              role="img"
              aria-label="An idea enters the manifest and leaves as a shipped product."
              className="mx-auto flex max-w-[560px] items-center gap-5 rounded border border-mist bg-paper-raised px-6 py-4"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate">Idea</span>
              <span aria-hidden="true" className="relative h-px flex-1 overflow-hidden">
                <span className="hero-rule absolute inset-y-0 left-0 w-full bg-copper" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink">Shipped Product</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
