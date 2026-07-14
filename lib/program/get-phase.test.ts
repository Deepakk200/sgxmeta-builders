import { describe, it, expect } from 'vitest';
import { getProgramPhase, CLOSING_SOON_MS, isApplyOpen } from '@/lib/program/get-phase';
import type { ProgramConfig } from '@/config/program';

// Fixture config (test-only; not business dates). The pure function is tested at every
// boundary, including the millisecond either side (§2.6 — the highest-value test file).
const config: ProgramConfig = {
  opensAt: new Date('2030-03-03T00:00:00.000Z'),
  closesAt: new Date('2030-03-14T23:59:00.000Z'),
  cohortStartsAt: new Date('2030-04-15T00:00:00.000Z'),
  demoDayAt: new Date('2030-07-01T00:00:00.000Z'),
};

const shift = (d: Date, deltaMs: number) => new Date(d.getTime() + deltaMs);
const closingSoonAt = new Date(config.closesAt.getTime() - CLOSING_SOON_MS);

describe('getProgramPhase — boundaries', () => {
  it('announced 1ms before opensAt', () => {
    expect(getProgramPhase(config, shift(config.opensAt, -1))).toBe('announced');
  });
  it('open exactly at opensAt', () => {
    expect(getProgramPhase(config, config.opensAt)).toBe('open');
  });
  it('open 1ms before closing_soon', () => {
    expect(getProgramPhase(config, shift(closingSoonAt, -1))).toBe('open');
  });
  it('closing_soon exactly at closesAt - 72h', () => {
    expect(getProgramPhase(config, closingSoonAt)).toBe('closing_soon');
  });
  it('closing_soon 1ms before closesAt', () => {
    expect(getProgramPhase(config, shift(config.closesAt, -1))).toBe('closing_soon');
  });
  it('in_review exactly at closesAt', () => {
    expect(getProgramPhase(config, config.closesAt)).toBe('in_review');
  });
  it('in_review 1ms before cohortStartsAt', () => {
    expect(getProgramPhase(config, shift(config.cohortStartsAt, -1))).toBe('in_review');
  });
  it('cohort_active exactly at cohortStartsAt', () => {
    expect(getProgramPhase(config, config.cohortStartsAt)).toBe('cohort_active');
  });
  it('cohort_active 1ms before demoDayAt', () => {
    expect(getProgramPhase(config, shift(config.demoDayAt, -1))).toBe('cohort_active');
  });
  it('complete exactly at demoDayAt', () => {
    expect(getProgramPhase(config, config.demoDayAt)).toBe('complete');
  });
});

describe('isApplyOpen', () => {
  it('open only in open / closing_soon', () => {
    expect(isApplyOpen('open')).toBe(true);
    expect(isApplyOpen('closing_soon')).toBe(true);
    expect(isApplyOpen('announced')).toBe(false);
    expect(isApplyOpen('in_review')).toBe(false);
    expect(isApplyOpen('complete')).toBe(false);
  });
});
