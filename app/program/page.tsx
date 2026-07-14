import Link from 'next/link';
import { generateMetadataFor, APPLY_PATH } from '@/config/routes';
import { buttonClass } from '@/components/ui/button';
import { Container } from '@/components/layout/container';
import { Section } from '@/components/layout/section';
import { Display } from '@/components/typography/display';
import { Eyebrow } from '@/components/typography/eyebrow';
import { RevealGroup } from '@/components/motion/reveal';
import { Breadcrumbs } from '@/components/navigation/breadcrumbs';
import { BREADCRUMBS } from '@/config/breadcrumbs';
import { site } from '@/config/site';

// /program (§5.2) — the complete, unsummarised truth: what happens if you apply, in depth. Reuses
// the layout primitives + Footer; it does NOT re-run the homepage's marketing sections. A document:
// readable, printable, calm. Entrance reveals only. Route literals stay in config (§3.4).

export function generateMetadata() {
  return generateMetadataFor.program();
}

const FLOW = ['Application', 'Review', 'Strategy', 'Build', 'Launch', 'Support'];

const ELIGIBILITY = [
  ['Existing Sagnex users', 'You can apply directly. Your account is your entry.'],
  ['Referred applicants', 'A referral from a Sagnex user is your entry. Bring their name.'],
  ['Everyone else', 'The program is referral-gated. Find a Sagnex user who will refer you, then apply — this is the honest filter, not a formality.'],
];

const STAGES = [
  {
    n: '01',
    name: 'Idea',
    artifact: 'A problem statement we can act on.',
    body: [
      'You submit the problem, not a spec. A few sentences about what you want built and who it is for is enough to start.',
      'We read every submission. If it fits the program it moves to review; if it does not, we tell you plainly.',
    ],
    gets: ['Confirmation your idea was received', 'An early read on fit', 'A single point of contact'],
    duration: 'Minutes to submit',
    involved: 'You',
    need: 'A short description and a referral or account',
  },
  {
    n: '02',
    name: 'Review',
    artifact: 'A yes, a no, or a reshaped scope.',
    body: [
      'We assess feasibility, scope, and fit against what the program can build well.',
      'The answer is honest: a yes, a no, or a smaller version of the idea that is more likely to ship.',
    ],
    gets: ['A clear decision', 'The reasoning behind it', 'A reshaped scope where useful'],
    duration: 'Five working days',
    involved: 'A reviewer and a technical lead',
    need: 'Your submission — nothing more yet',
  },
  {
    n: '03',
    name: 'Strategy',
    artifact: 'An architecture, a timeline, and a number.',
    body: [
      'Before anything is built, we write down how it will be built: the architecture, the stack, the sequence, and the cost.',
      'You approve the plan before work begins. There are no surprises later.',
    ],
    gets: ['A written architecture', 'A delivery timeline', 'A fixed, agreed cost'],
    duration: 'About a week',
    involved: 'A technical lead and you',
    need: 'Time to review and agree the plan',
  },
  {
    n: '04',
    name: 'Build',
    artifact: 'Working software, reviewable weekly.',
    body: [
      'A dedicated team ships in increments you can see and use — not a black box that opens at the end.',
      'You review progress weekly and steer the work as it takes shape.',
    ],
    gets: ['Reviewable increments', 'Weekly check-ins', 'Working software throughout'],
    duration: 'Weeks, in increments',
    involved: 'A dedicated build team',
    need: 'Weekly review and timely decisions',
  },
  {
    n: '05',
    name: 'Launch',
    artifact: 'A production deployment and a handover.',
    body: [
      'We deploy to production, migrate what needs migrating, and hand over the running system.',
      'Everything is documented, so the software is yours to run, extend, or hand to another team.',
    ],
    gets: ['A production deployment', 'A documented handover', 'Access and ownership'],
    duration: 'A defined window',
    involved: 'The build team and you',
    need: 'Sign-off and launch coordination',
  },
  {
    n: '06',
    name: 'Support',
    artifact: 'A team that stays after the launch.',
    body: [
      'The program does not end at launch. Support continues as the last stage of the journey, not an add-on sold separately.',
      'You have a team that already knows the system when something needs attention.',
    ],
    gets: ['Continued support', 'A team that knows your build', 'A path for what comes next'],
    duration: 'Ongoing',
    involved: 'Your support contact',
    need: 'To tell us when something needs attention',
  },
];

const BUILDS = [
  ['AI products', 'Models put to work inside a product.'],
  ['Applications', 'The tool a team opens every morning.'],
  ['Websites', 'The public face, owned outright.'],
  ['Automation', 'The manual steps between systems, removed.'],
  ['Enterprise software', 'Internal systems that hold up under load.'],
  ['Dashboards', 'The number the business runs on.'],
];

function SidebarRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate">{label}</dt>
      <dd className="mt-1 text-[15px] text-ink">{value}</dd>
    </div>
  );
}

export default function ProgramPage() {
  return (
    <main id="main">
      {/* 1 — Page header (no visualization). */}
      <Section labelledBy="program-title">
        <Breadcrumbs trail={BREADCRUMBS.program} baseUrl={site.url} />
        <RevealGroup className="max-w-[52ch]">
          <div className="reveal-item">
            <Eyebrow>The program</Eyebrow>
          </div>
          <Display as="h1" size={2} id="program-title" tabIndex={-1} className="reveal-item mt-6 focus:outline-none">
            How the Builder Program works.
          </Display>
          <p className="reveal-item mt-8 max-w-[60ch] text-lede text-slate">
            Everything that happens between an idea and a shipped product — the decision, the plan, the
            build, and the support after. No summary. This is the whole of it.
          </p>
        </RevealGroup>
        <div className="mt-10 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-slate">
          {FLOW.map((f, i) => (
            <span key={f} className="flex items-center gap-4">
              {f}
              {i < FLOW.length - 1 ? <span aria-hidden="true" className="text-copper">→</span> : null}
            </span>
          ))}
        </div>
      </Section>

      <Container>
        <div className="h-px w-full bg-mist" />
      </Container>

      {/* 2 — Eligibility. */}
      <Section id="eligibility" labelledBy="eligibility-title" rhythm="tight">
        <Eyebrow>Eligibility</Eyebrow>
        <Display as="h2" size={3} id="eligibility-title" className="mt-6">
          Who the program is for.
        </Display>
        <dl className="mt-12">
          {ELIGIBILITY.map(([term, answer]) => (
            <div key={term} className="grid gap-2 border-t border-mist py-6 last:border-b md:grid-cols-[minmax(0,16rem)_1fr] md:gap-8">
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate">{term}</dt>
              <dd className="max-w-[60ch] text-[17px] text-slate">{answer}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Container>
        <div className="h-px w-full bg-mist" />
      </Container>

      {/* 3 — Referrals. */}
      <Section id="referrals" labelledBy="referrals-title" rhythm="tight">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <Eyebrow>Referrals</Eyebrow>
            <Display as="h2" size={3} id="referrals-title" className="mt-6">
              A referral is someone putting their name next to your idea.
            </Display>
            <p className="mt-8 max-w-[60ch] text-[17px] text-slate">
              The program is open to Sagnex users and the people they vouch for. A referral is not a
              formality — it is a signal, and it is what keeps the review honest and the cohort small.
            </p>
          </div>
          <div className="lg:col-span-5 lg:pt-16">
            <ol className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-slate">
              {['Get referred', 'Submit', 'Reviewed'].map((s, i) => (
                <li key={s} className="flex items-center gap-4">
                  {s}
                  {i < 2 ? <span aria-hidden="true" className="text-copper">→</span> : null}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <Container>
        <div className="h-px w-full bg-mist" />
      </Container>

      {/* 4 — The six stages, in full — the substance. */}
      <Section id="stages" labelledBy="stages-title">
        <Eyebrow>The six stages</Eyebrow>
        <Display as="h2" size={3} id="stages-title" className="mt-6">
          What each stage produces.
        </Display>
        <div className="mt-20 flex flex-col gap-[120px]">
          {STAGES.map((s) => (
            <RevealGroup key={s.n}>
              <article className="grid gap-10 lg:grid-cols-12 lg:gap-8">
                <div className="reveal-item lg:col-span-8">
                  <div className="flex items-baseline gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-slate">
                    <span>{s.n}</span>
                    <span className="text-ink">{s.name}</span>
                  </div>
                  <p className="mt-4 max-w-[24ch] font-display text-[28px] leading-[1.1] text-ink">{s.artifact}</p>
                  <div className="mt-6 flex max-w-[62ch] flex-col gap-4 text-[17px] text-slate">
                    {s.body.map((p) => (
                      <p key={p.slice(0, 16)}>{p}</p>
                    ))}
                  </div>
                  <ul className="mt-8 max-w-[52ch]">
                    {s.gets.map((g) => (
                      <li key={g} className="flex items-baseline gap-3 border-t border-mist py-3 text-[15px] text-ink last:border-b">
                        <span aria-hidden="true" className="h-1 w-1 shrink-0 translate-y-2 bg-copper" />
                        {g}
                      </li>
                    ))}
                  </ul>
                </div>
                <dl className="reveal-item flex flex-col gap-5 lg:col-span-4 lg:border-l lg:border-mist lg:pl-8">
                  <SidebarRow label="Typical duration" value={s.duration} />
                  <SidebarRow label="Who's involved" value={s.involved} />
                  <SidebarRow label="What we need from you" value={s.need} />
                </dl>
              </article>
            </RevealGroup>
          ))}
        </div>
      </Section>

      <Container>
        <div className="h-px w-full bg-mist" />
      </Container>

      {/* 5 — What we build (compact reprise; links to the homepage bento, not rebuilt). */}
      <Section id="build" labelledBy="build-title" rhythm="tight">
        <Eyebrow>What we build</Eyebrow>
        <Display as="h2" size={3} id="build-title" className="mt-6">
          Six categories of work.
        </Display>
        <ul className="mt-12">
          {BUILDS.map(([name, line]) => (
            <li key={name} className="border-t border-mist last:border-b">
              <Link
                href="/#build"
                className="group grid gap-1 py-5 md:grid-cols-[minmax(0,16rem)_1fr] md:items-baseline md:gap-8"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate transition-colors group-hover:text-ultramarine">
                  {name}
                </span>
                <span className="text-[15px] text-slate">{line}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* 6 — Closing CTA band (the only inversion on this page). */}
      <section aria-labelledby="cta-title" className="bg-ink py-24 text-paper md:py-32">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <p id="cta-title" className="font-display text-[40px] leading-[1.05]">
              Ready when you are.
            </p>
            <Link href={APPLY_PATH} className={`${buttonClass('primary', { size: 'lg' })} shrink-0`}>
              Apply to build
            </Link>
          </div>
        </Container>
      </section>
    </main>
  );
}
