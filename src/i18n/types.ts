import type { ReactNode } from 'react'
import type { PlanId, TierId } from '../data/plans.ts'
import type { Platform } from '../data/site.ts'

/** One of the moments the front page leads with: the question a player types, then what Allay does. */
export type Moment = {
  /** As the player would type it after /ask. */
  ask: string
  title: string
  body: ReactNode
  /** An example of what Allay says back, and the buttons under it, as the chat shows them. */
  answer: string
  buttons?: string[]
}

export type Question = { question: string; answer: ReactNode }

/**
 * Everything the front page and the site's chrome say, in one language. Each
 * language file fills all of it, so a missing text is a type error rather than
 * an English line on a Russian page.
 */
/** The stills in public/shots/<locale>/, without .webp. */
export type ShotFile =
  | 'answer'
  | 'say'
  | 'chat'
  | 'memory'
  | 'consent'
  | 'trail'
  | 'chests'
  | 'recipe'
  | 'memory-one'
  | 'build'
  | 'sort'
  | 'kitchen'

export type Copy = {
  /** For <html lang> and Intl. */
  htmlLang: string
  meta: { title: string; description: string }
  ui: {
    skipToContent: string
    primaryNav: string
    nav: {
      features: string
      pricing: string
      install: string
      faq: string
      media: string
      wiki: string
    }
    menu: string
    closeMenu: string
    /** The theme button's label in each state: what it is now and what a click picks. */
    theme: { system: string; light: string; dark: string }
    language: string
    github: string
    copy: string
    copied: string
    footer: {
      product: string
      docs: string
      code: string
      legal: string
      privacy: string
      terms: string
      serverWiki: string
      pluginWiki: string
      releases: string
      madeBy: ReactNode
      notMojang: string
      /** Credit for the game's textures the site draws its widgets and icons with. */
      textures: string
    }
  }
  hero: {
    title: ReactNode
    lead: ReactNode
    /** Under the downloads; with {version}. */
    platforms: string
    manual: string
  }
  /** The looping capture of Allay at work, in the hero. */
  video: { label: string; caption: string; pause: string; play: string }
  features: {
    title: string
    lead: string
    moments: Moment[]
    /** Under the chat: that the answers are examples. */
    example: string
    /** Who says the answer in chat. */
    speaker: string
    /** What the chat shows while Allay thinks, after its name. */
    thinking: string
    /** One sentence naming the rest, with a link to the wiki's full list. */
    more: ReactNode
    /** The moments come a page at a time: the buttons that turn them and the page they're on, “{page} / {pages}”. */
    pager: { previous: string; next: string; page: string }
  }
  /** Screenshots from the game; files live in public/shots/<locale>/. */
  shots: {
    title: string
    lead: string
    /** A recorded scene's [title] heads it on the front page and in the gallery. */
    items: { file: ShotFile; title?: string; caption: string; alt: string }[]
    /** Under the best of them on the front page: the way to the gallery. */
    more: string
  }
  /** /gallery/: every capture, one at a time, its caption under it. */
  gallery: {
    meta: { title: string; description: string }
    title: string
    lead: string
    previous: string
    next: string
    /** Where the visitor is, “{index} of {total}”. */
    position: string
    /** The thumbnails' list, for screen readers. */
    all: string
  }
  ask: {
    title: string
    lead: ReactNode
    commands: { command: string; what: ReactNode }[]
    chatTitle: string
    chatLead: ReactNode
    prefixes: { input: string; goes: string }[]
    youWrite: string
    itGoes: string
  }
  /** What keeps play fair and data safe, beside the consent and memory windows. */
  privacy: {
    title: string
    lead: ReactNode
    items: { title: string; body: ReactNode }[]
    more: ReactNode
  }
  install: {
    title: string
    lead: ReactNode
    steps: { title: string; body: ReactNode }[]
    /** The download button for each build the latest release carries, named by its loaders. */
    download: Record<Platform, string>
    /** With {version}. */
    latest: string
    allReleases: string
    dockerTitle: string
    dockerLead: ReactNode
    storesTitle: string
    storesNone: ReactNode
    requirementsTitle: string
    requirements: ReactNode[]
  }
  pricing: {
    title: string
    lead: string
    /** The ways to use allay.chat, one row each: the trial first. */
    routes: {
      trial: { name: string; price: string; line: ReactNode }
      byok: { name: string; price: string; line: ReactNode }
      hosted: { name: string; line: ReactNode }
      solo: { name: string; line: ReactNode }
      self: { name: string; price: string; line: ReactNode; cta: string }
    }
    /** Before the cheapest plan's price by card. */
    from: string
    /** After a price in euros, for screen readers. */
    byCard: string
    serverTitle: string
    soloTitle: string
    /** Each tier's heading in a price list, with {model} (Allay Server 6.37). */
    tiers: Record<TierId, string>
    plans: Record<PlanId, string>
    /** With {days}. */
    period: string
    renews: string
    /** A plan that renews only when paid by card. */
    renewsByCard: string
    /** With {budget}. */
    budget: string
    /** A year's limit, with {budget} and {cap}, the most it spends in each 30 days. */
    budgetCapped: string
    /** Under the lists: what a tier means, and that the trial runs on Basic. */
    tiersNote: ReactNode
    soloNote: ReactNode
    steps: ReactNode[]
    /** The button under the steps, to the install section. */
    cta: string
    /** Where to ask for higher limits. */
    more: ReactNode
    how: ReactNode[]
  }
  /** The pay page, /pay/<claim code>/: what a server has, and paying for it. */
  pay: PayCopy
  faq: { title: string; items: Question[] }
  closing: { title: string; body: ReactNode; cta: string; address: string }
}

/** The pay page's texts. Placeholders in {braces} are filled by the page. */
export type PayCopy = {
  meta: { title: string; description: string }
  /** While the page asks the backend. */
  loading: string
  kind: { server: string; solo: string }
  /** A server that never told its name. */
  unnamed: string
  /** The one line under the name that says where the server stands. */
  state: {
    fresh: string
    trialActive: string
    trialEnded: string
    /** With {hours}. */
    trialBusy: string
    trialBusyLater: string
    /** With {date} in each. */
    renews: string
    renewsStars: string
    /** Paid and not renewing by its nature: a week, or a year in Stars. */
    active: string
    /** A monthly subscription whose renewal was stopped. */
    cancelled: string
    /** A budget without a plan, from a gift code or an admin, with {date} (Allay Server 6.37). */
    granted: string
    ended: string
    blocked: string
  }
  limit: {
    label: string
    /** With {percent}. */
    used: string
    /** With {date}. */
    resets: string
    /** A trial's limit, which never fills up again, with {date}. */
    trialEnds: string
    /** The tier questions run on now, with {tier} (Allay Server 6.37). */
    tier: string
  }
  network: {
    /** With {count}. */
    title: string
    note: string
    software: string
    /** With {date}. */
    lastSeen: string
  }
  plans: {
    title: string
    lead: string
    names: Record<PlanId, string>
    /** Each tier's heading, with {model} (Allay Server 6.37). */
    tiers: Record<TierId, string>
    /** Plain tier names for the state line. */
    tierNames: Record<TierId, string>
    /** The heading over this license's personal offers, and an offer's stock name. */
    offers: string
    offerName: string
    /** A price before a promo code, for screen readers, with {price}. */
    was: string
    /** With {days}. */
    period: string
    /** With {questions}. */
    questions: string
    /** A year's cap in each 30 days, with {cap}. */
    capped: string
    renewsMonth: string
    renewsYear: string
    /** The year's saving, with {months} and {saving}. */
    saving: string
    /** The button on a card, with {price}. */
    payCard: string
    starsOnly: string
    /** Under the cards, the plans in Stars, with {list}. */
    starsLine: string
    payStars: string
    /** No plan is sold to this license now. */
    none: string
  }
  /** The promo code field (Allay Server 6.37). */
  promo: {
    summary: string
    label: string
    apply: string
    remove: string
    /** With {code}. */
    applied: string
    /** A gift, with {days} and {tier}. */
    gift: string
    redeem: string
    redeemed: string
    problems: {
      unknown: string
      not_started: string
      expired: string
      used_up: string
      used: string
    }
    /** With {minutes}. */
    tooMany: string
    failed: string
  }
  checkout: {
    opening: string
    unavailable: string
    tooMany: string
    failed: string
  }
  /** Back from Polar with ?checkout=…, until the payment reaches the backend. */
  waiting: { title: string; body: string; slow: string }
  done: { title: string; steps: ReactNode[]; back: string }
  manage: {
    title: string
    portal: string
    portalNote: string
    bot: string
    botNote: string
  }
  solo: {
    title: string
    bound: string
    free: string
    release: string
    released: string
    /** With {date}. */
    wait: string
    failed: string
  }
  transfer: {
    summary: string
    lead: string
    email: string
    order: string
    orderHelp: string
    submit: string
    /** Every mismatch, never saying which half. */
    notFound: string
    /** With {minutes}. */
    tooMany: string
    failed: string
    done: string
  }
  invalid: { title: string; body: ReactNode; copy: string; front: string }
  failed: { title: string; body: string; retry: string }
}
