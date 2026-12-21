// The hosted backend's prices and limits. They mirror the defaults of
// PLAN_*_STARS, PLAN_*_EUR, PLAN_*_BUDGET, PLAN_*_TOTAL, TRIAL_*, and BYOK_* in
// allay-ai/server (src/shared/infra/settings/settings.definitions.ts and the wiki's
// “Who pays for the model”). When the backend's numbers change, change these with them.

/** A plan's period, which names it within its tier. */
export type PlanId = 'week' | 'month' | 'year'

/**
 * The tiers a plan buys (Allay Server 7.0): Basic on the backend's own model,
 * Advanced on a stronger one (TIER_ADVANCED_MODEL). A question runs on the best
 * tier that still has money, and the trial always on Basic. The site names no
 * model and no budget in dollars: both may change, and neither is a promise.
 */
export type TierId = 'basic' | 'advanced'

export const tiers: { id: TierId }[] = [{ id: 'basic' }, { id: 'advanced' }]

export type ServerPlanId = PlanId | 'advanced_month' | 'advanced_year'

export type SoloPlanId =
  | 'solo_week'
  | 'solo_month'
  | 'solo_year'
  | 'solo_advanced_month'
  | 'solo_advanced_year'

/** A plan id's period: `solo_advanced_month` is a month. */
export const periodOf = (id: string) => id.replace('solo_', '').replace('advanced_', '') as PlanId

export type Plan<Id extends string = ServerPlanId> = {
  id: Id
  tier: TierId
  stars: number
  /** The price by card through Polar, in euros with VAT; null where the plan isn't sold by card. */
  eur: number | null
  days: number
  /** US dollars of model costs for the whole period. */
  budget: number
  /** A year spends at most this much in each 30 days from the purchase (PLAN_YEAR_BUDGET). */
  cap?: number
  /** A subscription that renews every 30 days, in Stars and by card. */
  renews: boolean
  /** Renews by itself when paid by card, never in Stars (a year: every 365 days). */
  renewsByCard?: boolean
}

export const plans: Plan[] = [
  { id: 'week', tier: 'basic', stars: 150, eur: null, days: 7, budget: 0.75, renews: false },
  { id: 'month', tier: 'basic', stars: 500, eur: 7, days: 30, budget: 3, renews: true },
  {
    id: 'year',
    tier: 'basic',
    stars: 5000,
    eur: 70,
    days: 365,
    budget: 36,
    cap: 6,
    renews: false,
    renewsByCard: true,
  },
  // Advanced (decision-9 in the backend's Backlog): PLAN_ADVANCED_MONTH_* and PLAN_ADVANCED_YEAR_*.
  {
    id: 'advanced_month',
    tier: 'advanced',
    stars: 1200,
    eur: 19,
    days: 30,
    budget: 8,
    renews: true,
  },
  {
    id: 'advanced_year',
    tier: 'advanced',
    stars: 10000,
    eur: 190,
    days: 365,
    budget: 96,
    cap: 16,
    renews: false,
    renewsByCard: true,
  },
]

/**
 * Solo plans, for one player in their own game: Allay as a Fabric or NeoForge mod
 * in singleplayer or on a LAN world they host. The backend sells them since Allay
 * Server 6.12 while its SOLO_PLANS setting is on; `soloOnSale` shows them on the
 * page and goes off with it.
 */
export const soloOnSale = true

/** How often a Solo license's payer may hand it to another player (SOLO_RELEASE_DAYS). */
export const soloReleaseDays = 30

export const soloPlans: Plan<SoloPlanId>[] = [
  { id: 'solo_week', tier: 'basic', stars: 50, eur: null, days: 7, budget: 0.25, renews: false },
  { id: 'solo_month', tier: 'basic', stars: 150, eur: 3, days: 30, budget: 1, renews: true },
  {
    id: 'solo_year',
    tier: 'basic',
    stars: 1500,
    eur: 25,
    days: 365,
    budget: 12,
    cap: 2,
    renews: false,
    renewsByCard: true,
  },
  {
    id: 'solo_advanced_month',
    tier: 'advanced',
    stars: 400,
    eur: 7,
    days: 30,
    budget: 2.7,
    renews: true,
  },
  {
    id: 'solo_advanced_year',
    tier: 'advanced',
    stars: 4000,
    eur: 65,
    days: 365,
    budget: 32,
    cap: 5.4,
    renews: false,
    renewsByCard: true,
  },
]

/** A new license's trial on the backend's models (TRIAL_BUDGET, TRIAL_DAYS, Allay Server 7.0). */
export const trial = { budget: 0.1, days: 7 } as const

/** The lowest price among some plans, in Stars. */
export const cheapestStars = (list: Plan<string>[]) => Math.min(...list.map((plan) => plan.stars))

/** The lowest price among some plans by card, in euros. */
export const cheapestEur = (list: Plan<string>[]) =>
  Math.min(...list.flatMap((plan) => (plan.eur === null ? [] : [plan.eur])))

/** What a server with its own key may ask of allay.chat. */
export const byokLimits = { perMinute: 20, perDay: 2000, concurrent: 4 } as const

/**
 * How long the backend keeps what it stores (the wiki's “Memory and traces”), as
 * of Allay Server 6.9: CHAT_TTL_SECONDS, TRACE_DAYS, MEMORY_MAX, and the TTL indexes.
 */
export const retention = {
  sessionDays: 30,
  publicThreadHours: 2,
  /** A server's chat for chat_history (Allay Server 6.34). */
  chatHours: 72,
  agentThreadHours: 2,
  /** Facts and saved places together, per player (MEMORY_MAX). */
  memoryFacts: 200,
  /** Memories and places, deaths, and settings go this long after the player's last question. */
  memoryDays: 365,
  /** Statistics of each answer, the players directory, servers, and consents. */
  runsDays: 730,
  auditDays: 730,
  traceDays: 30,
  exportHours: 24,
  /** The backend's POLICY_REVISION: a consent to an older notice is asked again. */
  policyRevision: '2026-12-21',
} as const
