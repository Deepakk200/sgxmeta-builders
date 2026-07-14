import { generateMetadataFor } from '@/config/routes';
import { Section } from '@/components/layout/section';
import { Display } from '@/components/typography/display';
import { Eyebrow } from '@/components/typography/eyebrow';
import { Breadcrumbs } from '@/components/navigation/breadcrumbs';
import { BREADCRUMBS } from '@/config/breadcrumbs';
import { site } from '@/config/site';
import { ApplyForm } from './apply-form';

// /apply (§5.4) — the real application. Single centered 640px column; the form IS the page. Nav +
// footer come from the root layout; no hero, no visualization. The route is phase-guarded in
// middleware (308 → /program outside open/closing_soon), so this renders only when applications are
// open. generateMetadata is re-exported by name so no route literal leaves config/.
export function generateMetadata() {
  return generateMetadataFor.apply();
}

export default function ApplyPage() {
  return (
    <main id="main">
      <Section>
        <div className="mx-auto max-w-[640px]">
          <Breadcrumbs trail={BREADCRUMBS.apply} baseUrl={site.url} />
          <Eyebrow>Apply</Eyebrow>
          <Display as="h1" size={3} id="page-title" tabIndex={-1} className="mt-6 focus:outline-none">
            Tell us what you want built.
          </Display>
          <p className="mt-5 text-slate">Four questions. Reviewed in five working days. No fee.</p>
          <div className="mt-12">
            <ApplyForm />
          </div>
        </div>
      </Section>
    </main>
  );
}
