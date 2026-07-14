import { ui } from '@/content/ui';
import { home } from '@/content/home';
import { propositions } from '@/content/propositions';
import { timeline } from '@/content/timeline';
import type { FaqItem } from '@/content/schema';

// THE CMS SEAM (§18.5). Components call these getters; they NEVER import content modules
// directly. When a CMS arrives, only this file changes and no component does.
export function getUi() {
  return ui;
}
export function getHome() {
  return home;
}
export function getPropositions() {
  return propositions;
}
export function getTimeline() {
  return timeline;
}

// FAQ items are authored as MDX with stable ids (§5.3). None exist yet; returns [] until
// content is provided. E11 wires the MDX loader + deep-linking + FAQPage schema against it.
export function getFaqItems(): FaqItem[] {
  return [];
}
