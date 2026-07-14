import Link from 'next/link';
import { generateMetadataFor, APPLY_PATH } from '@/config/routes';
import { buttonClass } from '@/components/ui/button';
import { Section } from '@/components/layout/section';
import { Display } from '@/components/typography/display';
import { Eyebrow } from '@/components/typography/eyebrow';
import { Accordion, type AccordionItem } from '@/components/ui/accordion';
import { Breadcrumbs } from '@/components/navigation/breadcrumbs';
import { BREADCRUMBS } from '@/config/breadcrumbs';
import { site } from '@/config/site';
import { FaqIndex } from './faq-index';

// /faq (§5.3) — the homepage six, expanded to ~18. Two-column ≥lg: a sticky category index (left)
// and the accordion groups (right). Each question has a stable id for deep-linking (/faq#who-can-apply
// opens + scrolls + flashes — handled in <Accordion>). Real answers, no filler.
export function generateMetadata() {
  return generateMetadataFor.faq();
}

const CATEGORIES: { id: string; name: string; items: AccordionItem[] }[] = [
  {
    id: 'eligibility',
    name: 'Eligibility',
    items: [
      { id: 'who-can-apply', q: 'Who can apply?', a: 'Existing Sagnex users can apply directly. Anyone else needs a referral from a Sagnex user — that referral is the entry.' },
      { id: 'need-to-be-a-user', q: 'Do I need to be a Sagnex user?', a: 'Not necessarily. If you are not a Sagnex user, a referral from one is your way in.' },
      { id: 'how-referrals-work', q: 'How do referrals work?', a: 'A Sagnex user refers you by name. Their referral vouches for your idea and is what makes you eligible; it does not guarantee acceptance.' },
      { id: 'can-i-apply-twice', q: 'Can I apply twice?', a: 'Yes. If a first application is declined or reshaped, you can reapply with a revised idea. The review stays honest each time.' },
      { id: 'is-it-region-restricted', q: 'Is it region-restricted?', a: 'No. The program is open regardless of where you are, provided you meet the eligibility and can work with the team’s schedule.' },
    ],
  },
  {
    id: 'application',
    name: 'Application',
    items: [
      { id: 'what-to-submit', q: 'What do I need to submit?', a: 'A few sentences about what you want built and who it is for, plus how you heard about Sagnex. That is enough to start a review.' },
      { id: 'how-long-to-apply', q: 'How long does it take?', a: 'The application itself takes about ten minutes. We review within five working days.' },
      { id: 'do-i-need-a-spec', q: 'Do I need a spec?', a: 'No. Bring the problem, not a specification. Strategy — architecture, scope, and plan — is part of the program.' },
      { id: 'do-i-need-a-budget', q: 'Do I need a budget?', a: 'No budget is required to apply. Scope and cost are agreed after review, before any building begins.' },
      { id: 'does-it-cost-anything', q: 'Does it cost anything?', a: 'Applying is free. There is no fee to apply and no obligation on either side until an engagement is agreed in writing.' },
    ],
  },
  {
    id: 'build',
    name: 'Build',
    items: [
      { id: 'what-do-you-build', q: 'What do you build?', a: 'Websites, applications, SaaS products, AI products, automation, internal tools, and enterprise systems. If it is software, it is in scope.' },
      { id: 'what-stack', q: 'What stack?', a: 'We choose the stack per project during strategy, favouring proven, maintainable technologies over novelty. You are not locked into anything exotic.' },
      { id: 'who-owns-the-code', q: 'Who owns the code?', a: 'You do. The software we build for you is yours to run, extend, or hand to another team. We retain only our own general tooling and frameworks.' },
      { id: 'how-are-timelines-set', q: 'How are timelines set?', a: 'Timelines are written down during strategy, before building starts, and reviewed weekly as work ships in increments.' },
      { id: 'can-i-use-my-own-team', q: 'Can I use my own team?', a: 'Yes. We can work alongside your team, hand over cleanly, or build the whole thing — whatever the engagement calls for.' },
      { id: 'how-are-changes-handled', q: 'How are changes handled?', a: 'Change is expected. Because you review working software weekly, most changes are caught early and folded into the next increment.' },
    ],
  },
  {
    id: 'after',
    name: 'After launch',
    items: [
      { id: 'what-support', q: 'What support is included?', a: 'Support continues after launch as the last stage of the program, not an add-on sold separately. The team that built it stays available.' },
      { id: 'who-hosts-it', q: 'Who hosts it?', a: 'You do, on infrastructure you own, with our help setting it up. We do not hold your product hostage on our servers.' },
      { id: 'take-it-in-house', q: 'What if I want to take it in-house?', a: 'That is the point. Everything is documented and handed over so your own team can run and extend it without us.' },
    ],
  },
];

export default function FaqPage() {
  return (
    <main id="main">
      <Section labelledBy="faq-title">
        <Breadcrumbs trail={BREADCRUMBS.faq} baseUrl={site.url} />
        <Eyebrow>FAQ</Eyebrow>
        <Display as="h1" size={3} id="faq-title" tabIndex={-1} className="mt-6 focus:outline-none">
          Everything else.
        </Display>
        <p className="mt-5 max-w-[60ch] text-slate">
          The questions that come up most, answered in full. If something here is missing, the
          application is the fastest way to ask.
        </p>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-8">
          <FaqIndex />
          <div className="lg:col-span-8">
            {CATEGORIES.map((cat) => (
              <section key={cat.id} id={cat.id} aria-labelledby={`${cat.id}-heading`} className="mt-16 scroll-mt-24 first:mt-0">
                <h2 id={`${cat.id}-heading`} className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate">
                  {cat.name}
                </h2>
                <div className="mt-4">
                  <Accordion items={cat.items} />
                </div>
              </section>
            ))}
          </div>
        </div>

        <div className="mt-24 flex flex-wrap items-center gap-6 border-t border-mist pt-10">
          <p className="text-slate">Still deciding?</p>
          <Link href={APPLY_PATH} className={buttonClass('primary')}>
            Apply to build
          </Link>
        </div>
      </Section>
    </main>
  );
}
