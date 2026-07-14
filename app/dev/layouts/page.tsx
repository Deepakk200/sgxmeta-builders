import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { EditorialLayout } from '@/components/layout/editorial-layout';
import { ReferenceLayout } from '@/components/layout/reference-layout';
import { TransactionalLayout } from '@/components/layout/transactional-layout';
import { MinimalLayout } from '@/components/layout/minimal-layout';
import { Section } from '@/components/layout/section';
import { Rule } from '@/components/layout/rule';
import { PageHeader } from '@/components/layout/page-header';
import { Eyebrow } from '@/components/typography/eyebrow';
import { Heading } from '@/components/typography/heading';
import { Text } from '@/components/typography/text';
import { Mono } from '@/components/typography/mono';

// Dev-only preview of the four layout classes (§17 M4). noindex; 404s in production. The
// sample strings are dev scaffolding, not product copy.
export const metadata: Metadata = {
  title: 'Layouts (dev)',
  robots: { index: false, follow: false },
};

function SampleRail() {
  return (
    <nav aria-label="On this page" className="type-mono text-secondary">
      <ol>
        <li>01 — First</li>
        <li>02 — Second</li>
      </ol>
    </nav>
  );
}

function Body() {
  return (
    <Section rhythm="tight">
      <Eyebrow ordinal="§ 01">Section</Eyebrow>
      <Heading as="h2" level={2}>
        Section heading
      </Heading>
      <Text>Sample structural text — dev preview only, bound to nothing.</Text>
      <Rule className="my-8" />
      <Mono>§ 02 — STRUCTURE</Mono>
    </Section>
  );
}

export default function DevLayoutsPage() {
  if (process.env.NODE_ENV === 'production') notFound();
  return (
    <main id="main" style={{ paddingBlock: '2rem' }}>
      <EditorialLayout rail={<SampleRail />}>
        <PageHeader
          eyebrow={<Eyebrow ordinal="§ 00">Editorial</Eyebrow>}
          title="Editorial layout"
          lede="Rail on the left; content-first DOM order."
        />
        <Body />
      </EditorialLayout>
      <ReferenceLayout rail={<SampleRail />}>
        <Body />
      </ReferenceLayout>
      <TransactionalLayout>
        <Body />
      </TransactionalLayout>
      <MinimalLayout>
        <Mono>Minimal</Mono>
      </MinimalLayout>
    </main>
  );
}
