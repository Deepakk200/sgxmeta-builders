'use client';
import { useState, useEffect, type FormEvent } from 'react';
import { m, AnimatePresence, MotionConfig, MotionProvider } from '@/components/motion/lazy';
import { Input, Segmented, Textarea, SubmitButton } from '@/components/ui/form';
import {
  BUILD_TYPES,
  AUDIENCES,
  EXISTS,
  SOURCES,
  emptyApplication,
  validate,
  type ApplicationValues,
  type ApplicationErrors,
} from '@/features/application/schema';

const EASE = [0.16, 1, 0.3, 1] as const;
type Field = keyof ApplicationValues;
const STEP_FIELDS: Record<number, Field[]> = {
  1: ['buildType', 'describe'],
  2: ['audience', 'whoUses'],
  3: ['exists'],
  4: ['source', 'name', 'email', 'referrer'],
};

export function ApplyForm() {
  const [values, setValues] = useState<ApplicationValues>(emptyApplication);
  const [errors, setErrors] = useState<ApplicationErrors>({});
  const [touched, setTouched] = useState<ReadonlySet<Field>>(new Set());
  const [attempted, setAttempted] = useState(false);
  const [activeStep, setActiveStep] = useState(1);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done'>('idle');
  const [submitError, setSubmitError] = useState('');
  const [refId, setRefId] = useState('');

  // Warm start from the §07 workspace handoff (/apply?idea=&type=). One-time; both values are
  // validated here and again server-side, so a hand-crafted query can't inject an invalid state.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const idea = q.get('idea');
    const type = q.get('type');
    if (!idea && !type) return;
    setValues((prev) => ({
      ...prev,
      describe: idea ? idea.slice(0, 1000) : prev.describe,
      buildType: type && (BUILD_TYPES as readonly string[]).includes(type) ? type : prev.buildType,
    }));
  }, []);

  const live = validate(values);
  const show = (k: Field) => (attempted || touched.has(k) ? errors[k] : undefined);
  const stepDone = (s: number) => STEP_FIELDS[s]?.every((f) => !live[f]) ?? false;

  const set = (k: Field, v: string) =>
    setValues((prev) => {
      const next = { ...prev, [k]: v };
      if (errors[k] || attempted) setErrors(validate(next));
      return next;
    });
  const markTouched = (k: Field) => setTouched((t) => new Set(t).add(k));
  const blur = (k: Field) => {
    markTouched(k);
    setErrors(validate(values));
  };
  const pick = (k: Field) => (v: string) => {
    set(k, v);
    markTouched(k);
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAttempted(true);
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setStatus('submitting');
    setSubmitError('');
    try {
      const res = await fetch('/api/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data: { ok?: boolean; id?: string } = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setRefId(data.id ?? '');
        setStatus('done');
      } else {
        setSubmitError('Something went wrong on our end. Your answers are still here — please try again.');
        setStatus('idle');
      }
    } catch {
      setSubmitError('We could not reach the server. Check your connection and try again.');
      setStatus('idle');
    }
  };

  return (
    <MotionProvider>
      <MotionConfig reducedMotion="user">
        <AnimatePresence mode="wait">
          {status === 'done' ? (
            <m.div key="done" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, ease: EASE }}>
              <SuccessCard values={values} refId={refId} />
            </m.div>
          ) : (
            <m.div key="form" initial={false} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.25, ease: EASE }}>
              <form onSubmit={onSubmit} noValidate>
                <div className="rounded border border-mist bg-paper-raised p-6 shadow-1 md:p-8">
                  {/* Progress rail. */}
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4].map((s) => (
                      <div key={s} className="h-px flex-1 bg-mist">
                        <div
                          className={`h-full origin-left bg-ultramarine transition-all duration-300 ease-manifest ${
                            stepDone(s) ? 'w-full' : s === activeStep ? 'w-1/2' : 'w-0'
                          }`}
                        />
                      </div>
                    ))}
                  </div>
                  <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-slate">
                    Step {String(activeStep).padStart(2, '0')} / 04
                  </p>

                  {submitError ? (
                    <div role="alert" className="mt-6 border-l-2 border-error bg-paper px-4 py-3 text-[15px] text-ink">
                      {submitError}
                    </div>
                  ) : null}

                  <div className="mt-8 space-y-12">
                    {/* 01 */}
                    <fieldset onFocusCapture={() => setActiveStep(1)}>
                      <legend className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate">
                        01 · What do you want built?
                      </legend>
                      <div className="mt-6 space-y-6">
                        <Segmented label="Type of build" options={[...BUILD_TYPES]} value={values.buildType} onSelect={pick('buildType')} error={show('buildType')} />
                        <div>
                          <Textarea
                            label="Describe it in a few sentences."
                            id="describe"
                            rows={4}
                            required
                            value={values.describe}
                            onChange={(e) => set('describe', e.target.value)}
                            onBlur={() => blur('describe')}
                            error={show('describe')}
                          />
                          <p className="mt-2 text-right font-mono text-[11px] text-slate">{values.describe.trim().length} / 1000</p>
                        </div>
                      </div>
                    </fieldset>

                    {/* 02 */}
                    <fieldset onFocusCapture={() => setActiveStep(2)}>
                      <legend className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate">02 · Who is it for?</legend>
                      <div className="mt-6 space-y-6">
                        <Input label="Company or product name (optional)" id="productName" value={values.productName} onChange={(e) => set('productName', e.target.value)} />
                        <Segmented label="Audience" options={[...AUDIENCES]} value={values.audience} onSelect={pick('audience')} error={show('audience')} />
                        <Input label="Who uses it?" id="whoUses" required value={values.whoUses} onChange={(e) => set('whoUses', e.target.value)} onBlur={() => blur('whoUses')} error={show('whoUses')} />
                      </div>
                    </fieldset>

                    {/* 03 */}
                    <fieldset onFocusCapture={() => setActiveStep(3)}>
                      <legend className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate">03 · What exists today?</legend>
                      <div className="mt-6 space-y-6">
                        <Segmented label="Current state" options={[...EXISTS]} value={values.exists} onSelect={pick('exists')} error={show('exists')} />
                        <Textarea label="Anything we should see? Links welcome. (optional)" id="links" rows={2} value={values.links} onChange={(e) => set('links', e.target.value)} />
                      </div>
                    </fieldset>

                    {/* 04 */}
                    <fieldset onFocusCapture={() => setActiveStep(4)}>
                      <legend className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate">04 · How did you hear about Sagnex?</legend>
                      <div className="mt-6 space-y-6">
                        <Segmented label="Source" options={[...SOURCES]} value={values.source} onSelect={pick('source')} error={show('source')} />
                        <div
                          className="grid transition-[grid-template-rows] duration-200 ease-manifest motion-reduce:transition-none"
                          style={{ gridTemplateRows: values.source === 'I was referred' ? '1fr' : '0fr' }}
                        >
                          <div className="overflow-hidden">
                            <div className="pt-1">
                              <Input
                                label="Referrer's name or email"
                                id="referrer"
                                value={values.referrer}
                                onChange={(e) => set('referrer', e.target.value)}
                                onBlur={() => blur('referrer')}
                                error={show('referrer')}
                              />
                            </div>
                          </div>
                        </div>
                        <Input label="Your name" id="name" required value={values.name} onChange={(e) => set('name', e.target.value)} onBlur={() => blur('name')} error={show('name')} />
                        <Input label="Your email" id="email" type="email" required value={values.email} onChange={(e) => set('email', e.target.value)} onBlur={() => blur('email')} error={show('email')} />
                      </div>
                    </fieldset>
                  </div>

                  <div className="mt-10">
                    <SubmitButton disabled={status === 'submitting'}>
                      {status === 'submitting' ? 'Submitting…' : 'Submit application'}
                    </SubmitButton>
                  </div>
                </div>
              </form>
            </m.div>
          )}
        </AnimatePresence>
      </MotionConfig>
    </MotionProvider>
  );
}

function SuccessCard({ values, refId }: { values: ApplicationValues; refId: string }) {
  const answers: [string, string][] = [
    ['What we build', values.buildType || '—'],
    ['Who it is for', values.audience || '—'],
    ['What exists', values.exists || '—'],
    ['You', [values.name, values.email].filter(Boolean).join(' · ') || '—'],
  ];
  return (
    <div className="rounded border border-mist bg-paper-raised p-8 shadow-1">
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate">Received</span>
        {refId ? <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate">{refId}</span> : null}
      </div>
      <p className="mt-6 font-display text-[28px] leading-[1.1] text-ink">We have your application.</p>
      <dl className="mt-8 border-t border-mist">
        {answers.map(([l, v]) => (
          <div key={l} className="grid gap-1 border-b border-mist py-3 md:grid-cols-[minmax(0,12rem)_1fr] md:gap-6">
            <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate">{l}</dt>
            <dd className="text-[15px] text-ink">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-8 text-slate">You&rsquo;ll hear from us within five working days.</p>
    </div>
  );
}
