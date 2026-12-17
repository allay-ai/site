import { type FormEvent, type ReactNode, useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { CopyButton } from '../components/shared/CopyButton.tsx'
import { StarIcon } from '../components/shared/icons.tsx'
import {
  type Plan,
  periodOf,
  questionsFor,
  plans as serverPlans,
  tiers as siteTiers,
  soloPlans,
  type TierId,
} from '../data/plans.ts'
import { count, day, eur } from '../i18n/format.ts'
import { copies, fill } from '../i18n/index.ts'
import { homePath, type Locale, payPath } from '../i18n/locales.ts'
import type { PayCopy } from '../i18n/types.ts'
import styles from './PayPage.module.less'

// The pay page: /allay link gives an operator allay.chat/pay/<claim code>/, and the
// page asks the backend everything by that code (GET /api/v2/pay/<code>, the
// backend's pay.controller.ts and its wiki's “HTTP API”). It runs on the same
// origin as the API, so the CSP's connect-src 'self' covers every request.
// The prerendered page knows no code and shows only the loading state; all the
// rest is drawn after the first answer, so hydration always matches.

type PlanOffer = {
  id: string
  /** The tier its questions run on (Allay Server 6.37). */
  tier?: string
  days: number
  stars: number | null
  eur: number | null
  stars_renews: boolean
  card_renews: boolean
  /** A plan the backend's own allay.toml declares (Allay Server 6.37): its names by language and about how many questions it buys. */
  name?: Record<string, string>
  questions?: number | null
  /** A personal offer for this license alone (6.37). */
  offer?: boolean
  /** The prices with the promo code the page asked about; null where it doesn't lower this plan. */
  stars_promo?: number | null
  eur_promo?: number | null
}

/** What the backend says about ?promo= (Allay Server 6.37). */
type PromoView =
  | {
      valid: true
      code: string
      kind: 'percent' | 'amount' | 'gift'
      percent?: number
      eur?: number
      stars?: number
      gift?: { days: number; tier: string }
      plans: string[]
      renewals: boolean
      ends_at: string | null
    }
  | { valid: false; code: string; problem: string }

export type PayView = {
  server: { name: string; kind: 'server' | 'solo' }
  status: {
    active: boolean
    blocked: boolean
    plan: string | null
    paid_until: string | null
    renews: boolean
    method: 'stars' | 'card' | null
    quota: { used_percent: number; resets_at: string | null }
    trial: 'active' | 'ended' | null
    trial_busy?: { retry_at: string | null } | null
    last_payment_at: string | null
    manage_url?: string
    /** The tier questions run on now (6.37); null while nothing is paid. */
    tier?: string | null
  }
  plans: PlanOffer[]
  tiers?: { id: string; rank: number; name: Record<string, string> }[]
  promo?: PromoView
  servers: {
    name: string | null
    software: string | null
    version: string | null
    loader: string | null
    last_seen: string
  }[]
  stars_url: string | null
  card: boolean
  transfer: boolean
  solo?: { bound: boolean; release_at: string | null }
  expires_at: string | null
}

type ApiAnswer = {
  status: number
  body: (Partial<PayView> & { url?: string; released?: boolean }) & {
    error?: { code: string; retry_after?: number; retry_at?: string; problem?: string }
  }
}

/** One call to the backend's pay API; a network failure is status 0. A GET may ask about a promo code. */
async function payApi(
  claim: string,
  action = '',
  body?: unknown,
  promo?: string,
): Promise<ApiAnswer> {
  try {
    const query = !action && promo ? `?promo=${encodeURIComponent(promo)}` : ''
    const response = await fetch(
      `/api/v2/pay/${encodeURIComponent(claim)}${action ? `/${action}` : ''}${query}`,
      action
        ? {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify(body ?? {}),
          }
        : { headers: { accept: 'application/json' } },
    )
    return { status: response.status, body: await response.json().catch(() => ({})) }
  } catch {
    return { status: 0, body: {} }
  }
}

type Load =
  | { kind: 'loading' }
  | { kind: 'invalid' }
  | { kind: 'failed' }
  | { kind: 'ready'; view: PayView; at: number }

/** Back from Polar: when the page opened, and how the wait for the payment's webhook goes. */
type Return = { since: number; slow: boolean; done: boolean }

const POLL_MS = 3000
const SLOW_MS = 90_000
const GIVE_UP_MS = 10 * 60_000

/** Whether a payment that came back from Polar has reached the backend. */
function paid(view: PayView, since: number): boolean {
  const { status } = view
  if (!status.active) return false
  if (status.renews && status.method === 'card') return true
  const last = status.last_payment_at ? Date.parse(status.last_payment_at) : 0
  return last > since - 60 * 60_000
}

/** The site's own copy of a plan, for its limit in questions. */
function planOf(id: string): Plan<string> | undefined {
  return [...serverPlans, ...soloPlans].find((plan) => plan.id === id)
}

/**
 * A plan's name: the site's own words for the backend's built-in plans, the names a
 * backend's allay.toml or a personal offer gives the rest. Under a tier's heading the
 * period alone says enough; [full] adds the tier for the line of Stars prices.
 */
function planName(copy: PayCopy, offer: PlanOffer, locale: Locale, full = false): string {
  if (offer.name)
    return offer.name[locale] || offer.name.en || (offer.offer ? copy.plans.offerName : offer.id)
  const period = copy.plans.names[periodOf(offer.id)] ?? offer.id
  const tier =
    offer.tier && offer.tier !== 'basic' && siteTiers.some((t) => t.id === offer.tier)
      ? copy.plans.tierNames[offer.tier as TierId]
      : ''
  return full && tier ? `${tier} ${period.toLowerCase()}` : period
}

function StarsPrice({ stars, locale }: { stars: number; locale: Locale }) {
  return (
    <span className={styles.stars}>
      {count(stars, locale)}
      <StarIcon className={styles.star} />
      <span className="visually-hidden">Telegram Stars</span>
    </span>
  )
}

/** Where the server stands, in one sentence. */
function stateLine(view: PayView, copy: PayCopy, locale: Locale, at: number): string {
  const { status } = view
  const date = (iso: string | null) => (iso ? day(iso, locale) : '')
  if (status.blocked) return copy.state.blocked
  if (status.trial_busy) {
    const retry = status.trial_busy.retry_at
    if (!retry) return copy.state.trialBusyLater
    const hours = Math.max(1, Math.ceil((Date.parse(retry) - at) / 3_600_000))
    return fill(copy.state.trialBusy, { hours })
  }
  if (status.trial === 'active') return copy.state.trialActive
  if (status.trial === 'ended') return copy.state.trialEnded
  if (status.active && status.renews) {
    return fill(status.method === 'stars' ? copy.state.renewsStars : copy.state.renews, {
      date: date(status.paid_until),
    })
  }
  // A budget without a plan: a gift code, or one an admin gave (Allay Server 6.37).
  if (status.active && !status.plan && status.trial !== 'active' && status.paid_until) {
    return fill(copy.state.granted, { date: date(status.paid_until) })
  }
  if (status.active && status.plan) {
    // A month renews until stopped, so one that doesn't was cancelled; a week or a year in Stars never renews.
    const stopped = status.plan.endsWith('month')
    return fill(stopped ? copy.state.cancelled : copy.state.active, {
      date: date(status.paid_until),
    })
  }
  if (status.plan && status.paid_until) {
    return fill(copy.state.ended, { date: date(status.paid_until) })
  }
  return copy.state.fresh
}

function ServerWindow({
  view,
  copy,
  locale,
  at,
}: {
  view: PayView
  copy: PayCopy
  locale: Locale
  at: number
}) {
  const { status, servers } = view
  const only = servers.length === 1 ? servers[0] : undefined
  const software = only?.software ? [only.software, only.version].filter(Boolean).join(' ') : ''
  const used = Math.min(100, Math.max(0, Math.round(status.quota.used_percent)))
  const showLimit = status.active && !status.blocked
  return (
    <section className={styles.server} aria-labelledby="pay-server">
      <h1 id="pay-server" className={styles.serverName}>
        {view.server.name || copy.unnamed}
      </h1>
      <p className={styles.kind}>
        {copy.kind[view.server.kind]}
        {software && `, ${software}`}
      </p>
      <p className={styles.state} aria-live="polite">
        {stateLine(view, copy, locale, at)}
      </p>
      {showLimit && (
        <div className={styles.limit}>
          <label className={styles.limitLabel} htmlFor="pay-limit">
            {copy.limit.label}
          </label>
          <span className={styles.limitValue}>{fill(copy.limit.used, { percent: used })}</span>
          <span className={styles.bar}>
            <progress id="pay-limit" className={styles.xp} max={100} value={used} />
          </span>
          {status.tier && view.plans.some((plan) => plan.tier && plan.tier !== 'basic') && (
            <span className={styles.limitNote}>
              {fill(copy.limit.tier, {
                tier: siteTiers.some((t) => t.id === status.tier)
                  ? copy.plans.tierNames[status.tier as TierId]
                  : status.tier,
              })}
            </span>
          )}
          {status.quota.resets_at && used > 0 && (
            <span className={styles.limitNote}>
              {fill(status.trial === 'active' ? copy.limit.trialEnds : copy.limit.resets, {
                date: day(status.quota.resets_at, locale),
              })}
            </span>
          )}
        </div>
      )}
    </section>
  )
}

function Network({ view, copy, locale }: { view: PayView; copy: PayCopy; locale: Locale }) {
  if (view.servers.length < 2) return null
  return (
    <section className={styles.network} aria-labelledby="pay-network">
      <h2 id="pay-network" className={styles.sectionTitle}>
        {fill(copy.network.title, { count: view.servers.length })}
      </h2>
      <p>{copy.network.note}</p>
      <ul className={styles.servers}>
        {view.servers.map((server, index) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: the backend names no id, on purpose
          <li key={index} className={styles.serverRow}>
            <span className={styles.serverRowName}>{server.name || copy.unnamed}</span>
            <span className={styles.serverRowSoftware}>
              {server.software
                ? [server.software, server.version].filter(Boolean).join(' ')
                : copy.network.software}
            </span>
            <span className={styles.serverRowSeen}>
              {fill(copy.network.lastSeen, { date: day(server.last_seen, locale) })}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** A price, and the one before a promo code lowered it. */
function Price({
  now,
  before,
  copy,
  locale,
  stars,
}: {
  now: number
  before: number
  copy: PayCopy
  locale: Locale
  stars?: boolean
}) {
  const show = (n: number) => (stars ? <StarsPrice stars={n} locale={locale} /> : eur(n, locale))
  if (now === before) return <>{show(now)}</>
  return (
    <>
      {show(now)}{' '}
      <s className={styles.was}>
        <span className="visually-hidden">{fill(copy.plans.was, { price: '' })}</span>
        {show(before)}
      </s>
    </>
  )
}

/** The plans by tier (Allay Server 6.37), this license's personal offers first. */
function groupsOf(
  view: PayView,
  copy: PayCopy,
): { id: string; title: string; plans: PlanOffer[] }[] {
  const offers = view.plans.filter((plan) => plan.offer)
  const rest = view.plans.filter((plan) => !plan.offer)
  const order = view.tiers?.map((tier) => tier.id) ?? ['basic', 'advanced']
  const known = [
    ...order,
    ...rest.map((plan) => plan.tier ?? 'basic').filter((id) => !order.includes(id)),
  ]
  const tierTitle = (id: string) => {
    const site = siteTiers.find((tier) => tier.id === id)
    return site ? fill(copy.plans.tiers[site.id], { model: site.model }) : id
  }
  const groups = known
    .map((id) => ({
      id,
      title: tierTitle(id),
      plans: rest.filter((plan) => (plan.tier ?? 'basic') === id),
    }))
    .filter((group) => group.plans.length > 0)
  // One tier needs no heading: the page looks as before.
  if (groups.length === 1 && offers.length === 0) groups[0].title = ''
  return [
    ...(offers.length ? [{ id: 'offers', title: copy.plans.offers, plans: offers }] : []),
    ...groups,
  ]
}

function Plans({
  view,
  copy,
  locale,
  claim,
}: {
  view: PayView
  copy: PayCopy
  locale: Locale
  claim: string
}) {
  const [busy, setBusy] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const byCard = view.plans.filter((plan) => plan.eur !== null)
  const inStars = view.plans.filter((plan) => plan.stars !== null)
  const shown = byCard.length > 0 ? byCard : inStars
  if (view.status.blocked) return null
  if (shown.length === 0) return <p className={styles.note}>{copy.plans.none}</p>
  const starsReady = view.stars_url !== null && inStars.length > 0
  const [starsBefore, starsAfter] = copy.plans.starsLine.split('{list}')
  const promo = view.promo?.valid ? view.promo.code : undefined

  async function pay(offer: PlanOffer) {
    setBusy(offer.id)
    setError(null)
    // The code goes along only to a plan it lowers by card.
    const withPromo = promo && offer.eur_promo != null ? { promo } : {}
    const answer = await payApi(claim, 'checkout', { plan: offer.id, locale, ...withPromo })
    if (answer.status === 200 && answer.body.url) {
      window.location.assign(answer.body.url)
      return
    }
    setBusy(null)
    if (answer.status === 409 || answer.status === 503) setError(copy.checkout.unavailable)
    else if (answer.status === 429) setError(copy.checkout.tooMany)
    else setError(copy.checkout.failed)
  }

  const groups = groupsOf({ ...view, plans: shown }, copy)

  return (
    <section className={styles.plans} aria-labelledby="pay-plans">
      <h2 id="pay-plans" className={styles.sectionTitle}>
        {copy.plans.title}
      </h2>
      {byCard.length > 0 && <p>{copy.plans.lead}</p>}
      {groups.map((group) => {
        const month = group.plans.find(
          (plan) => plan.days === 30 && !plan.name && plan.eur !== null,
        )
        return (
          <div key={group.id} className={styles.tierGroup}>
            {group.title && <h3 className={styles.tierTitle}>{group.title}</h3>}
            <ul className={`${styles.cards} ${group.plans.length > 2 ? styles.three : ''}`}>
              {group.plans.map((offer) => {
                // A plan a backend declares itself has no copy here: its questions come with it.
                const plan = offer.name ? undefined : planOf(offer.id)
                const year = offer.days >= 365
                const saving =
                  !offer.name && year && month?.eur && offer.eur
                    ? fill(copy.plans.saving, {
                        months: Math.round(offer.eur / month.eur),
                        saving: eur(month.eur * 12 - offer.eur, locale),
                      })
                    : null
                const cardPrice = offer.eur_promo ?? offer.eur
                return (
                  <li key={offer.id} className={styles.card}>
                    <h4 className={styles.cardName}>{planName(copy, offer, locale)}</h4>
                    <p className={styles.price}>
                      {offer.eur !== null ? (
                        <Price
                          now={cardPrice ?? offer.eur}
                          before={offer.eur}
                          copy={copy}
                          locale={locale}
                        />
                      ) : offer.stars !== null ? (
                        <Price
                          now={offer.stars_promo ?? offer.stars}
                          before={offer.stars}
                          copy={copy}
                          locale={locale}
                          stars
                        />
                      ) : null}
                    </p>
                    <ul className={styles.facts}>
                      <li>{fill(copy.plans.period, { days: offer.days })}</li>
                      {plan && plan.tier === 'basic' && (
                        <li>
                          {fill(copy.plans.questions, {
                            questions: count(questionsFor(plan.budget), locale),
                          })}
                        </li>
                      )}
                      {offer.name && offer.questions ? (
                        <li>
                          {fill(copy.plans.questions, {
                            questions: count(offer.questions, locale),
                          })}
                        </li>
                      ) : null}
                      {plan?.cap && plan.tier === 'basic' && (
                        <li>
                          {fill(copy.plans.capped, { cap: count(questionsFor(plan.cap), locale) })}
                        </li>
                      )}
                      {offer.eur !== null && offer.card_renews && (!offer.name || offer.offer) && (
                        <li>{year ? copy.plans.renewsYear : copy.plans.renewsMonth}</li>
                      )}
                      {offer.name && !offer.offer && offer.stars_renews && (
                        <li>{copy.plans.renewsMonth}</li>
                      )}
                      {saving && <li className={styles.saving}>{saving}</li>}
                      {offer.eur === null && <li>{copy.plans.starsOnly}</li>}
                    </ul>
                    {offer.eur !== null && (
                      <button
                        type="button"
                        className={styles.payButton}
                        onClick={() => pay(offer)}
                        disabled={busy !== null}
                        aria-busy={busy === offer.id}
                      >
                        {busy === offer.id
                          ? copy.checkout.opening
                          : fill(copy.plans.payCard, {
                              price: eur(cardPrice ?? offer.eur, locale),
                            })}
                      </button>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        )
      })}
      <p className={styles.error} role="alert">
        {error}
      </p>
      {starsReady && (
        <div className={styles.starsRow}>
          <a className={styles.starsButton} href={view.stars_url ?? undefined} rel="noreferrer">
            {copy.plans.payStars}
          </a>
          <p className={styles.starsLine}>
            {starsBefore}
            {inStars.map((offer, index) => (
              <span key={offer.id}>
                {index > 0 && ', '}
                {planName(copy, offer, locale, true).toLowerCase()}{' '}
                <Price
                  now={offer.stars_promo ?? offer.stars ?? 0}
                  before={offer.stars ?? 0}
                  copy={copy}
                  locale={locale}
                  stars
                />
              </span>
            ))}
            {starsAfter}
          </p>
        </div>
      )}
    </section>
  )
}

/**
 * The promo code field (Allay Server 6.37): a discount prices the plans above, a gift
 * adds its days at once. A link with ?promo= opens it filled in.
 */
function Promo({
  view,
  copy,
  claim,
  locale,
  code,
  setCode,
  notice,
  moved,
}: {
  view: PayView
  copy: PayCopy
  claim: string
  locale: Locale
  code: string | null
  setCode: (code: string | null) => void
  notice: string
  moved: (view: PayView, text: string) => void
}) {
  const [text, setText] = useState(code ?? '')
  const [state, setState] = useState<{ busy: boolean; message: string }>({
    busy: false,
    message: '',
  })
  useEffect(() => setText(code ?? ''), [code])
  const promo = view.promo
  if (view.status.blocked) return null

  function apply(event: FormEvent) {
    event.preventDefault()
    const typed = text.trim()
    setState({ busy: false, message: '' })
    setCode(typed || null)
  }

  async function redeem() {
    if (!promo?.valid) return
    setState({ busy: true, message: '' })
    const answer = await payApi(claim, 'redeem', { promo: promo.code })
    if (answer.status === 200 && answer.body.server) {
      setState({ busy: false, message: '' })
      moved(answer.body as PayView, copy.promo.redeemed)
      return
    }
    const problem = answer.body.error?.problem as keyof PayCopy['promo']['problems'] | undefined
    let message = copy.promo.failed
    if (answer.status === 429) {
      const minutes = Math.max(1, Math.ceil((answer.body.error?.retry_after ?? 3600) / 60))
      message = fill(copy.promo.tooMany, { minutes })
    } else if (problem) message = copy.promo.problems[problem] ?? copy.promo.problems.unknown
    setState({ busy: false, message })
  }

  let result = notice || state.message
  if (!result && promo) {
    if (!promo.valid)
      result =
        copy.promo.problems[promo.problem as keyof PayCopy['promo']['problems']] ??
        copy.promo.problems.unknown
    else if (promo.kind !== 'gift') result = fill(copy.promo.applied, { code: promo.code })
  }
  const gift = promo?.valid && promo.kind === 'gift' ? promo : undefined
  const giftTier = gift?.gift
    ? siteTiers.find((tier) => tier.id === gift.gift?.tier)
      ? copy.plans.tierNames[gift.gift.tier as TierId]
      : gift.gift.tier
    : ''

  return (
    <details className={styles.transfer} open={code !== null || notice !== '' || undefined}>
      <summary className={styles.transferSummary}>{copy.promo.summary}</summary>
      <form className={styles.promoForm} onSubmit={apply}>
        <label className={styles.field}>
          <span>{copy.promo.label}</span>
          <input
            className={styles.input}
            type="text"
            name="promo"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            maxLength={40}
            value={text}
            onChange={(event) => setText(event.target.value)}
            aria-invalid={(promo && !promo.valid) || undefined}
            aria-describedby="pay-promo-result"
            lang={locale}
          />
        </label>
        <div className={styles.promoActions}>
          <button type="submit" className={styles.quietButton} disabled={state.busy}>
            {copy.promo.apply}
          </button>
          {code !== null && (
            <button
              type="button"
              className={styles.quietButton}
              onClick={() => setCode(null)}
              disabled={state.busy}
            >
              {copy.promo.remove}
            </button>
          )}
        </div>
      </form>
      {gift?.gift && (
        <div className={styles.promoGift}>
          <p>{fill(copy.promo.gift, { days: gift.gift.days, tier: giftTier })}</p>
          <button
            type="button"
            className={styles.payButton}
            onClick={redeem}
            disabled={state.busy}
            aria-busy={state.busy}
          >
            {copy.promo.redeem}
          </button>
        </div>
      )}
      <p id="pay-promo-result" className={styles.result} role="status">
        {result}
      </p>
    </details>
  )
}

function Manage({
  view,
  copy,
  locale,
  claim,
  reload,
}: {
  view: PayView
  copy: PayCopy
  locale: Locale
  claim: string
  reload: () => void
}) {
  const [solo, setSolo] = useState<{ text: string; busy: boolean }>({ text: '', busy: false })
  const { status } = view
  const portal = status.manage_url
  const bot = status.renews && status.method === 'stars' ? view.stars_url : null
  if (!portal && !bot && !view.solo) return null

  async function release() {
    setSolo({ text: '', busy: true })
    const answer = await payApi(claim, 'release')
    if (answer.status === 200) {
      setSolo({ text: copy.solo.released, busy: false })
      reload()
    } else if (answer.body.error?.code === 'RELEASE_WAIT' && answer.body.error.retry_at) {
      const date = day(answer.body.error.retry_at, locale)
      setSolo({ text: fill(copy.solo.wait, { date }), busy: false })
    } else {
      setSolo({ text: copy.solo.failed, busy: false })
    }
  }

  const waitUntil =
    view.solo?.release_at && Date.parse(view.solo.release_at) > Date.now()
      ? fill(copy.solo.wait, { date: day(view.solo.release_at, locale) })
      : ''

  return (
    <section className={styles.manage} aria-label={copy.manage.title}>
      {(portal || bot) && (
        <div className={styles.manageBlock}>
          <h2 className={styles.sectionTitle}>{copy.manage.title}</h2>
          <p>{portal ? copy.manage.portalNote : copy.manage.botNote}</p>
          <a className={styles.quietButton} href={portal || bot || undefined} rel="noreferrer">
            {portal ? copy.manage.portal : copy.manage.bot}
          </a>
        </div>
      )}
      {view.solo && (
        <div className={styles.manageBlock}>
          <h2 className={styles.sectionTitle}>{copy.solo.title}</h2>
          <p>{view.solo.bound ? copy.solo.bound : copy.solo.free}</p>
          {view.solo.bound && (
            <button
              type="button"
              className={styles.quietButton}
              onClick={release}
              disabled={solo.busy}
              aria-busy={solo.busy}
            >
              {copy.solo.release}
            </button>
          )}
          <p className={styles.result} aria-live="polite">
            {solo.text || waitUntil}
          </p>
        </div>
      )}
    </section>
  )
}

function Transfer({
  copy,
  claim,
  moved,
}: {
  copy: PayCopy
  claim: string
  moved: (view: PayView) => void
}) {
  const [email, setEmail] = useState('')
  const [order, setOrder] = useState('')
  const [state, setState] = useState<{ busy: boolean; error: string; done: boolean }>({
    busy: false,
    error: '',
    done: false,
  })
  const mismatch = state.error === copy.transfer.notFound

  async function submit(event: FormEvent) {
    event.preventDefault()
    setState({ busy: true, error: '', done: false })
    const answer = await payApi(claim, 'transfer', { email: email.trim(), order: order.trim() })
    if (answer.status === 200) {
      setState({ busy: false, error: '', done: true })
      moved(answer.body as PayView)
      return
    }
    // One message for every mismatch, as the backend gives one code: it never says which half was wrong.
    let error = copy.transfer.notFound
    if (answer.status === 429) {
      const minutes = Math.max(1, Math.ceil((answer.body.error?.retry_after ?? 3600) / 60))
      error = fill(copy.transfer.tooMany, { minutes })
    } else if (answer.status === 0 || answer.status >= 500) {
      error = copy.transfer.failed
    }
    setState({ busy: false, error, done: false })
  }

  return (
    <details className={styles.transfer}>
      <summary className={styles.transferSummary}>{copy.transfer.summary}</summary>
      <p>{copy.transfer.lead}</p>
      <form className={styles.form} onSubmit={submit}>
        <label className={styles.field}>
          <span>{copy.transfer.email}</span>
          <input
            className={styles.input}
            type="email"
            name="email"
            autoComplete="email"
            required
            maxLength={320}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            aria-invalid={mismatch || undefined}
            aria-describedby="pay-transfer-result"
          />
        </label>
        <label className={styles.field}>
          <span>{copy.transfer.order}</span>
          <input
            className={styles.input}
            type="text"
            name="order"
            autoComplete="off"
            spellCheck={false}
            required
            maxLength={100}
            value={order}
            onChange={(event) => setOrder(event.target.value)}
            aria-invalid={mismatch || undefined}
            aria-describedby="pay-transfer-help pay-transfer-result"
          />
          <small id="pay-transfer-help" className={styles.help}>
            {copy.transfer.orderHelp}
          </small>
        </label>
        <button
          type="submit"
          className={styles.quietButton}
          disabled={state.busy}
          aria-busy={state.busy}
        >
          {copy.transfer.submit}
        </button>
        <p id="pay-transfer-result" className={styles.result} role="status">
          {state.done ? copy.transfer.done : state.error}
        </p>
      </form>
    </details>
  )
}

function Message({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={styles.message} aria-labelledby="pay-message">
      <h1 id="pay-message" className={styles.messageTitle}>
        {title}
      </h1>
      {children}
    </section>
  )
}

export function PayPage({ locale }: { locale: Locale }) {
  const copy = copies[locale].pay
  const { ui } = copies[locale]
  const { claim = '' } = useParams()
  const [load, setLoad] = useState<Load>({ kind: 'loading' })
  const [back, setBack] = useState<Return | null>(null)
  const [round, setRound] = useState(0)
  const timer = useRef<number | undefined>(undefined)
  // The promo code the page asks about (Allay Server 6.37), from ?promo= or the field; asking waits for the address to be read.
  const [code, setCode] = useState<string | null>(null)
  const [started, setStarted] = useState(false)
  const [notice, setNotice] = useState('')

  const navigate = useNavigate()

  // Back from Polar: ?checkout=<id> says a payment is on its way to the backend.
  // Polar adds customer_session_token, a sign-in to its portal for the payer: it
  // leaves the address at once, so neither history nor a shared link keeps it.
  // biome-ignore lint/correctness/useExhaustiveDependencies: read once, on arrival
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const checkout = params.get('checkout')
    if (params.has('customer_session_token')) {
      params.delete('customer_session_token')
      const rest = params.toString()
      navigate(`${window.location.pathname}${rest ? `?${rest}` : ''}${window.location.hash}`, {
        replace: true,
      })
    }
    setBack(checkout ? { since: Date.now(), slow: false, done: false } : null)
    // Back from a payment the page asks again every few seconds: without the code, which counts each try.
    const promo = params.get('promo')?.trim().slice(0, 40)
    if (promo && !checkout) setCode(promo)
    setStarted(true)
  }, [])

  // biome-ignore lint/correctness/useExhaustiveDependencies: a new round asks again on purpose
  useEffect(() => {
    if (!claim) {
      setLoad({ kind: 'invalid' })
      return
    }
    if (!started) return
    let gone = false
    payApi(claim, '', undefined, code ?? undefined).then((answer) => {
      if (gone) return
      if (answer.status === 429 && code) {
        // Too many codes tried: say so, and show the plans without one.
        const minutes = Math.max(1, Math.ceil((answer.body.error?.retry_after ?? 3600) / 60))
        setNotice(fill(copy.promo.tooMany, { minutes }))
        setCode(null)
        return
      }
      if (answer.status === 404) setLoad({ kind: 'invalid' })
      else if (answer.status !== 200 || !answer.body.server) setLoad({ kind: 'failed' })
      else setLoad({ kind: 'ready', view: answer.body as PayView, at: Date.now() })
    })
    return () => {
      gone = true
    }
  }, [claim, round, code, started])

  // Until the payment from Polar reaches the backend, ask again every few seconds.
  useEffect(() => {
    if (!back || back.done || load.kind !== 'ready') return
    if (paid(load.view, back.since)) {
      setBack({ ...back, done: true })
      return
    }
    const waited = Date.now() - back.since
    if (waited > SLOW_MS && !back.slow) setBack({ ...back, slow: true })
    if (waited > GIVE_UP_MS) return
    timer.current = window.setTimeout(() => setRound((n) => n + 1), POLL_MS)
    return () => window.clearTimeout(timer.current)
  }, [back, load])

  const reload = () => setRound((n) => n + 1)

  if (load.kind === 'loading') {
    return (
      <div className={styles.page}>
        <section className={styles.server} aria-busy="true">
          <p className={styles.loading}>{copy.loading}</p>
          <span className={styles.skeleton} />
          <span className={`${styles.skeleton} ${styles.skeletonShort}`} />
        </section>
      </div>
    )
  }

  if (load.kind === 'invalid') {
    return (
      <div className={styles.page}>
        <Message title={copy.invalid.title}>
          <p>{copy.invalid.body}</p>
          <p className={styles.actions}>
            <CopyButton text="/allay link" label={copy.invalid.copy} copiedLabel={ui.copied} />
            <Link to={homePath(locale)}>{copy.invalid.front}</Link>
          </p>
        </Message>
      </div>
    )
  }

  if (load.kind === 'failed') {
    return (
      <div className={styles.page}>
        <Message title={copy.failed.title}>
          <p>{copy.failed.body}</p>
          <p className={styles.actions}>
            <button type="button" className={styles.quietButton} onClick={reload}>
              {copy.failed.retry}
            </button>
          </p>
        </Message>
      </div>
    )
  }

  const { view, at } = load
  const waiting = back !== null && !back.done

  return (
    <div className={styles.page}>
      <ServerWindow view={view} copy={copy} locale={locale} at={at} />

      {back && (
        <section className={styles.returned} aria-live="polite">
          {back.done ? (
            <>
              <h2 className={styles.sectionTitle}>{copy.done.title}</h2>
              <ol className={styles.steps}>
                {copy.done.steps.map((step, index) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: a fixed list of steps
                  <li key={index}>{step}</li>
                ))}
              </ol>
              <Link to={payPath(locale, claim)} onClick={() => setBack(null)}>
                {copy.done.back}
              </Link>
            </>
          ) : (
            <>
              <h2 className={styles.sectionTitle}>{copy.waiting.title}</h2>
              <p>{back.slow ? copy.waiting.slow : copy.waiting.body}</p>
            </>
          )}
        </section>
      )}

      <Network view={view} copy={copy} locale={locale} />

      {!waiting && (
        <>
          <Manage view={view} copy={copy} locale={locale} claim={claim} reload={reload} />
          {!view.status.renews && <Plans view={view} copy={copy} locale={locale} claim={claim} />}
          <Promo
            view={view}
            copy={copy}
            claim={claim}
            locale={locale}
            code={code}
            setCode={(next) => {
              setNotice('')
              setCode(next)
            }}
            notice={notice}
            moved={(moved, text) => {
              setCode(null)
              setLoad({ kind: 'ready', view: moved, at: Date.now() })
              setNotice(text)
            }}
          />
          {view.transfer && !view.status.renews && (
            <Transfer
              copy={copy}
              claim={claim}
              moved={(moved) => setLoad({ kind: 'ready', view: moved, at: Date.now() })}
            />
          )}
        </>
      )}
    </div>
  )
}
