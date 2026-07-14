import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ThemeToggle } from '@/components/ui/theme-toggle';

// Dev-only. Not in the Route Registry. noindex. Stripped from production builds:
// a direct visit in production 404s. This is the page Design signs off on (§17 M2).
export const metadata: Metadata = {
  title: 'Design tokens (dev)',
  robots: { index: false, follow: false },
};

const INK = ['950', '900', '850', '800', '700', '600', '500', '400', '300', '200', '100', '050'];
const BRASS = ['700', '600', '500', '400', '300'];
const SEMANTIC = [
  '--surface',
  '--surface-raised',
  '--text-primary',
  '--text-secondary',
  '--text-muted',
  '--accent',
  '--accent-bg',
  '--focus-ring',
  '--border-hairline',
  '--border-strong',
];
const TYPE = [
  ['type-display-1', 'Display 1 — For the people already building.'],
  ['type-display-2', 'Display 2 — Twelve weeks. Twelve builders.'],
  ['type-display-3', 'Display 3 — Selection process.'],
  ['type-lede', 'Lede — Twelve weeks of funding, infrastructure, and direct access.'],
  ['type-body', 'Body — This audience discounts adjectives to zero and reads numbers carefully.'],
  ['type-body-sm', 'Body small — Ten hours a week. Twelve weeks.'],
  ['type-caption', 'Caption — Applications close 14 March, 23:59 UTC.'],
  ['type-mono', '§ 02 — Structure · 1234567890'],
] as const;

function Swatch({ token }: { token: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
      <span
        aria-hidden="true"
        style={{
          width: 40,
          height: 24,
          background: `var(${token})`,
          border: '1px solid var(--border-strong)',
          borderRadius: 4,
          flex: '0 0 auto',
        }}
      />
      <code className="type-mono" style={{ fontSize: 12 }}>
        {token}
      </code>
    </div>
  );
}

function Panel({ theme }: { theme: 'dark' | 'light' }) {
  return (
    <section
      data-theme={theme}
      aria-label={`${theme} theme`}
      style={{
        background: 'var(--surface)',
        color: 'var(--text-primary)',
        padding: '2rem',
        border: '1px solid var(--border-strong)',
        borderRadius: 4,
      }}
    >
      <p className="type-mono" style={{ marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>
        {theme} theme
      </p>

      <div style={{ marginBottom: '2rem' }}>
        {TYPE.map(([cls, sample]) => (
          <p key={cls} className={cls} style={{ margin: '0 0 1rem' }}>
            {sample}
          </p>
        ))}
        <p className="type-body" style={{ marginTop: '1rem' }}>
          Emphasis renders in <span className="type-emphasis">the serif italic</span> (Reference
          routes only).
        </p>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <p className="type-mono" style={{ color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
          Semantic
        </p>
        {SEMANTIC.map((t) => (
          <Swatch key={t} token={t} />
        ))}
      </div>

      <div>
        <p className="type-mono" style={{ color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
          Controls · radius
        </p>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-end' }}>
          {(['sm', 'md', 'lg'] as const).map((s) => (
            <span
              key={s}
              className="type-mono"
              style={{
                height: `var(--control-height-${s})`,
                display: 'inline-flex',
                alignItems: 'center',
                padding: '0 1rem',
                border: '1px solid var(--border-strong)',
                borderRadius: 4,
                color: 'var(--text-secondary)',
              }}
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function DevTokensPage() {
  if (process.env.NODE_ENV === 'production') notFound();

  return (
    <main id="main" style={{ padding: '2rem', maxWidth: 1280, margin: '0 auto' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 className="type-display-3">Design tokens</h1>
        <ThemeToggle />
      </header>

      <div style={{ marginBottom: '2rem' }}>
        <p className="type-mono" style={{ color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
          Tier 1 primitives (theme-independent)
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
          {INK.map((n) => (
            <span
              key={n}
              aria-hidden="true"
              title={`--ink-${n}`}
              style={{ width: 44, height: 44, background: `var(--ink-${n})`, borderRadius: 4 }}
            />
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 4 }}>
          {BRASS.map((n) => (
            <span
              key={n}
              aria-hidden="true"
              title={`--brass-${n}`}
              style={{ width: 44, height: 44, background: `var(--brass-${n})`, borderRadius: 4 }}
            />
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        <Panel theme="dark" />
        <Panel theme="light" />
      </div>
    </main>
  );
}
