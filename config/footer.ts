// Footer navigation (homepage §09 / §4.4). config/ is the ONE place route literals may live
// (§3.4), so the footer's link structure is defined here and passed to the presentational
// <Footer>. `href: null` renders as plain text (no real URL yet — never a dead link).
export type FooterLink = { label: string; href: string | null };
export type FooterColumn = { heading: string; links: FooterLink[] };

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: 'Program',
    links: [
      { label: 'Overview', href: '/program' },
      { label: 'What we build', href: '/#build' },
      { label: 'Builder journey', href: '/#journey' },
      { label: 'Who can apply', href: '/#who' },
    ],
  },
  {
    heading: 'Apply',
    links: [
      { label: 'Start application', href: '/apply' },
      { label: 'Eligibility', href: '/program#eligibility' },
      { label: 'Referrals', href: '/program#referrals' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'FAQ', href: '/faq' },
      { label: 'Support', href: null },
      { label: 'Status', href: null },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
    ],
  },
];
