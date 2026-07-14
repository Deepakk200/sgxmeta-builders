import Link from 'next/link';
import { APPLY_PATH } from '@/config/routes';
import { buttonClass } from '@/components/ui/button';
import { Section } from '@/components/layout/section';
import { Display } from '@/components/typography/display';
import { Eyebrow } from '@/components/typography/eyebrow';
import { Segmented, Textarea, SubmitButton } from '@/components/ui/form';
import { TypeIn } from './type-in';

// §07 — Application Preview. Left = type + the only real control (the CTA). Right = a visually
// complete, INERT preview of the real form, built from the SAME primitives the Apply page (Prompt
// 13) will use (components/ui/form). The whole panel is aria-hidden + pointer-events-none +
// tabIndex -1 — a picture of the form, not the form. One life sign: the first field types in on view.

const QUESTIONS = [
  ['01', 'What do you want built?'],
  ['02', 'Who is it for?'],
  ['03', 'What exists today?'],
  ['04', 'How did you hear about Sagnex? (referral or account)'],
];

export function ApplicationPreview() {
  return (
    <Section id="apply" labelledBy="apply-title" eyebrow={<Eyebrow>The application</Eyebrow>}>
      <div className="mt-6 grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <Display as="h2" size={3} id="apply-title">
            Four questions. Ten minutes.
          </Display>
          <p className="mt-5 max-w-[60ch] text-slate">
            You are not writing a business plan. Tell us what you want built and who it is for.
          </p>

          <ol className="mt-10 space-y-5">
            {QUESTIONS.map(([n, q]) => (
              <li key={n} className="flex gap-4">
                <span className="font-mono text-[11px] tracking-[0.14em] text-slate">{n}</span>
                <span className="text-[15px] text-slate">{q}</span>
              </li>
            ))}
          </ol>

          <div className="mt-10">
            <Link href={APPLY_PATH} className={buttonClass('primary', { size: 'lg' })}>
              Start your application
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div aria-hidden="true" className="pointer-events-none rounded border border-mist bg-paper-raised shadow-1">
            <div className="flex items-center gap-2 border-b border-mist px-5 py-3">
              <span className="h-1.5 w-1.5 rounded-full bg-ultramarine" />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate">Application · Draft</span>
            </div>
            <div className="space-y-6 p-6">
              <TypeIn label="What do you want built?" id="preview-built" text="A scheduling and dispatch app for 40 field crews" />
              <Segmented
                label="Type of build"
                options={['Website', 'App', 'SaaS', 'AI', 'Automation', 'Enterprise']}
                value="App"
                tabIndex={-1}
              />
              <Textarea
                label="Who is it for?"
                tabIndex={-1}
                readOnly
                rows={2}
                value={
                  'Field-operations managers coordinating 40 crews across three regions.\nToday it runs on spreadsheets and phone calls.'
                }
              />
              <SubmitButton disabled tabIndex={-1}>
                Submit application
              </SubmitButton>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
