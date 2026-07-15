import { Section } from '@/components/layout/section';
import { Display } from '@/components/typography/display';
import { Eyebrow } from '@/components/typography/eyebrow';
import { ApplicationExperience } from './application/experience';

// §07 — Application. The homepage's onboarding showpiece: a story column (trust metrics + the
// application journey) beside an interactive "AI Builder Workspace" that reads the visitor's idea
// live — product, features, architecture, strength — and carries it into the real /apply form.
// The header stays server-rendered; ApplicationExperience is the single client island and its
// Framer Motion is lazy-loaded, so the homepage's JS budget holds.
export function ApplicationPreview() {
  return (
    <Section id="apply" labelledBy="apply-title" eyebrow={<Eyebrow>The application</Eyebrow>}>
      <div className="mt-6 grid gap-8 md:grid-cols-12">
        <div className="md:col-span-7">
          <Display as="h2" size={3} id="apply-title">
            Start building in ten minutes.
          </Display>
        </div>
        <p className="max-w-[48ch] text-[17px] leading-relaxed text-slate md:col-span-5 md:self-end">
          Describe what you want built. We read it as you type — the product, the features, the
          architecture — then carry it straight into your application.
        </p>
      </div>
      <ApplicationExperience />
    </Section>
  );
}
