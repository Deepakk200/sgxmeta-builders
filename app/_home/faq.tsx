import Link from 'next/link';
import { FAQ_PATH } from '@/config/routes';
import { Section } from '@/components/layout/section';
import { Display } from '@/components/typography/display';
import { Eyebrow } from '@/components/typography/eyebrow';
import { Accordion, type AccordionItem } from '@/components/ui/accordion';

// §08 — homepage FAQ. Now consumes the shared <Accordion> (extracted to components/ui). Two-column
// split ≥lg (type left; accordion right). First item open on load.
const ITEMS: AccordionItem[] = [
  { id: 'home-who-can-apply', q: 'Who can apply?', a: 'Existing Sagnex users, and anyone referred by one.' },
  { id: 'home-cost-to-apply', q: 'What does it cost to apply?', a: 'Nothing. Scope and cost are agreed after review.' },
  {
    id: 'home-what-we-build',
    q: 'What kinds of things do you build?',
    a: 'Websites, apps, SaaS, AI products, automation, internal tools, and enterprise systems.',
  },
  { id: 'home-review-time', q: 'How long does review take?', a: 'Five working days.' },
  { id: 'home-need-spec', q: 'Do I need a spec?', a: 'No. Bring the problem; strategy is part of the program.' },
  {
    id: 'home-after-launch',
    q: 'What happens after launch?',
    a: 'Support continues. That is the last stage of the journey, not an add-on.',
  },
];

export function Faq() {
  return (
    <Section id="faq" labelledBy="faq-title">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <Eyebrow>Questions</Eyebrow>
          <Display as="h2" size={3} id="faq-title" className="mt-6">
            Before you apply.
          </Display>
          <Link
            href={FAQ_PATH}
            className="mt-6 inline-block text-[15px] text-slate transition-colors duration-150 hover:text-ultramarine"
          >
            More questions →
          </Link>
        </div>
        <div className="lg:col-span-7">
          <Accordion items={ITEMS} defaultOpen={['home-who-can-apply']} />
        </div>
      </div>
    </Section>
  );
}
