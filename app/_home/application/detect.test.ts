import { describe, it, expect } from 'vitest';
import { detectTypes, suggestFeatures, scoreApplication, stageIndex, architecture, isReady } from './detect';

describe('detectTypes', () => {
  it('finds categories by cue and ignores substrings', () => {
    expect(detectTypes('A CRM with a payments dashboard')).toEqual(expect.arrayContaining(['CRM', 'Payments', 'Dashboard']));
    expect(detectTypes('email maintenance notes')).not.toContain('AI'); // \b guards "ai" inside words
    expect(detectTypes('')).toEqual([]);
  });
});

describe('suggestFeatures', () => {
  it('maps a domain to its feature set (first match wins)', () => {
    expect(suggestFeatures('a healthcare patient booking tool')).toContain('Appointments');
    expect(suggestFeatures('a two-sided marketplace for vendors')).toContain('Payments');
    expect(suggestFeatures('something vague')).toEqual([]);
  });
});

describe('scoreApplication', () => {
  it('is 0 for empty and rises with specificity', () => {
    expect(scoreApplication('', '').value).toBe(0);
    const weak = scoreApplication('an app', '');
    const strong = scoreApplication(
      'A scheduling and dispatch SaaS with live status dashboards for 40 field crews across 3 regions. Managers need routing, alerts, and reporting for their teams.',
      'SaaS',
    );
    expect(strong.value).toBeGreaterThan(weak.value);
    expect(strong.value).toBeGreaterThanOrEqual(85);
    expect(strong.label).toBe('Excellent');
  });
  it('stays within 0–100', () => {
    const s = scoreApplication('x'.repeat(2000), 'SaaS');
    expect(s.value).toBeLessThanOrEqual(100);
    expect(s.value).toBeGreaterThanOrEqual(0);
  });
});

describe('stageIndex + isReady', () => {
  it('advances Idea → Kickoff and gates on the /apply minimum', () => {
    expect(stageIndex('', '', 0)).toBe(0);
    expect(stageIndex('short', '', 10)).toBe(1);
    expect(isReady('too short', 'SaaS')).toBe(false);
    const long = 'A scheduling and dispatch SaaS for 40 field crews across three regions';
    expect(isReady(long, 'SaaS')).toBe(true);
    expect(stageIndex(long, 'SaaS', 90)).toBe(4);
  });
});

describe('architecture', () => {
  it('adds the AI layer only when AI is detected', () => {
    expect(architecture([])).not.toContain('AI');
    expect(architecture(['AI'])).toContain('AI');
    expect(architecture(['AI']).at(-1)).toBe('Deployment');
  });
});
