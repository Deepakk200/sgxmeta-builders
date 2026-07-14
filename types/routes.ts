import type { ProgramPhase } from './program';

// Route TYPES only — no route string literals live here (§3.4 keeps those in config/).
// RoutePath is derived from the registry object in config/routes.ts (`keyof typeof routes`).
export type RouteClass = 'editorial' | 'reference' | 'transactional' | 'minimal';

export type ChangeFrequency =
  | 'always'
  | 'hourly'
  | 'daily'
  | 'weekly'
  | 'monthly'
  | 'yearly'
  | 'never';

export interface RouteDefinition {
  /** Nav + breadcrumb label (structural page name, not marketing copy). */
  readonly label: string;
  /** Page-name portion of the <title> (structural). */
  readonly title: string;
  /**
   * A function of ProgramPhase (§3.4). The STRINGS are product copy owned by the
   * content layer (E06) and finalised for SEO in E18; the registry only declares the
   * seam. Left unset at E04 so no copy is invented.
   */
  readonly description?: (phase: ProgramPhase) => string | undefined;
  readonly class: RouteClass;
  /** The rail is a prop of Editorial (§3.2); Reference has it on; others off. */
  readonly rail: boolean;
  readonly inPrimaryNav: boolean;
  readonly inFooterNav: boolean;
  /** Ancestor trail (§3.5). Validated against RoutePath in config/routes.ts. */
  readonly breadcrumbTrail: readonly string[];
  /** Phases in which the route is reachable; unset = all phases. Consumed in E05. */
  readonly phaseGuard?: readonly ProgramPhase[];
  readonly sitemap: {
    readonly include: boolean;
    readonly priority: number;
    readonly changeFrequency: ChangeFrequency;
  };
  readonly robots: { readonly index: boolean; readonly follow: boolean };
  readonly og: { readonly variant: string };
}
