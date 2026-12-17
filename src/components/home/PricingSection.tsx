import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import {
  cheapestEur,
  type Plan,
  periodOf,
  plans,
  soloOnSale,
  soloPlans,
  tiers,
} from '../../data/plans.ts'
import { count, eur, usd } from '../../i18n/format.ts'
import { fill } from '../../i18n/index.ts'
import type { Locale } from '../../i18n/locales.ts'
import type { Copy } from '../../i18n/types.ts'
import styles from './PricingSection.module.less'
import { Section } from './Section.tsx'

/** A price in Telegram Stars, in the game's letters, with Telegram's own star. */
function Stars({ stars, locale }: { stars: number; locale: Locale }) {
  return (
    <span className={styles.stars}>
      {count(stars, locale)}
      <span className={styles.star} aria-hidden="true">
        ⭐
      </span>
      <span className="visually-hidden">Telegram Stars</span>
    </span>
  )
}

/** A plan's prices: by card in euros where it's sold by card, and in Stars. */
function Prices({
  plan,
  copy,
  locale,
}: {
  plan: Plan<string>
  copy: Copy['pricing']
  locale: Locale
}) {
  return (
    <span className={styles.prices}>
      {plan.eur !== null && (
        <span className={styles.eur}>
          {eur(plan.eur, locale)}
          <span className="visually-hidden"> {copy.byCard}</span>
        </span>
      )}
      <Stars stars={plan.stars} locale={locale} />
    </span>
  )
}

/**
 * One way to pay: its name, its price, and what it means. A price “from” some
 * Stars takes the word in a column of its own, so every figure starts on one line.
 */
function Route({
  id,
  name,
  from,
  price,
  line,
  action,
}: {
  id?: string
  name: string
  from?: string
  price: ReactNode
  line: ReactNode
  action?: ReactNode
}) {
  return (
    <li id={id} className={styles.route}>
      <h3 className={styles.routeName}>{name}</h3>
      <p className={styles.routePrice}>
        <span className={styles.from}>{from}</span>
        <span className={styles.figure}>{price}</span>
      </p>
      <p className={styles.routeLine}>
        {line} {action}
      </p>
    </li>
  )
}

/** A set of plans as a price list by tier (Allay Server 6.37): name, what it gives, the price. */
function PlanList({
  title,
  list,
  copy,
  locale,
  children,
}: {
  title: string
  list: Plan<string>[]
  copy: Copy['pricing']
  locale: Locale
  children?: ReactNode
}) {
  return (
    <div className={styles.well}>
      <h3 className={styles.wellTitle}>{title}</h3>
      {tiers.map((tier) => {
        const own = list.filter((plan) => plan.tier === tier.id)
        if (own.length === 0) return null
        return (
          <div key={tier.id} className={styles.tier}>
            <h4 className={styles.tierTitle}>{fill(copy.tiers[tier.id], { model: tier.model })}</h4>
            <PlanRows list={own} copy={copy} locale={locale} />
          </div>
        )
      })}
      {children}
    </div>
  )
}

function PlanRows({
  list,
  copy,
  locale,
}: {
  list: Plan<string>[]
  copy: Copy['pricing']
  locale: Locale
}) {
  return (
    <ul className={styles.plans}>
      {list.map((plan) => (
        <li key={plan.id} className={styles.plan}>
          <span className={styles.planName}>{copy.plans[periodOf(plan.id)]}</span>
          <span className={styles.planDetail}>
            {fill(copy.period, { days: plan.days })}
            {plan.renews && `, ${copy.renews}`}
            {plan.renewsByCard && `, ${copy.renewsByCard}`}
            <br />
            {fill(plan.cap ? copy.budgetCapped : copy.budget, {
              budget: usd(plan.budget, locale),
              cap: usd(plan.cap ?? 0, locale),
            })}
          </span>
          <Prices plan={plan} copy={copy} locale={locale} />
        </li>
      ))}
    </ul>
  )
}

export function PricingSection({ copy, locale }: { copy: Copy; locale: Locale }) {
  const { pricing } = copy
  const { routes } = pricing

  return (
    <Section id="pricing" title={pricing.title} lead={pricing.lead}>
      <ul className={styles.routes}>
        <Route name={routes.trial.name} price={routes.trial.price} line={routes.trial.line} />
        <Route
          name={routes.hosted.name}
          from={pricing.from}
          price={eur(cheapestEur(plans), locale)}
          line={routes.hosted.line}
        />
        {soloOnSale && (
          <Route
            name={routes.solo.name}
            from={pricing.from}
            price={eur(cheapestEur(soloPlans), locale)}
            line={routes.solo.line}
          />
        )}
        <Route name={routes.byok.name} price={routes.byok.price} line={routes.byok.line} />
        <Route
          id="self-hosting"
          name={routes.self.name}
          price={routes.self.price}
          line={routes.self.line}
          action={<Link to="/wiki/self-hosting-with-docker/">{routes.self.cta}</Link>}
        />
      </ul>

      <div className={`${styles.wells} ${soloOnSale ? '' : styles.single}`}>
        <PlanList title={pricing.serverTitle} list={plans} copy={pricing} locale={locale}>
          <p className={styles.note}>{pricing.more}</p>
        </PlanList>
        {soloOnSale && (
          <PlanList title={pricing.soloTitle} list={soloPlans} copy={pricing} locale={locale}>
            <p className={styles.note}>{pricing.soloNote}</p>
          </PlanList>
        )}
      </div>
      <p className={styles.tiersNote}>{pricing.tiersNote}</p>

      <div className={styles.pay}>
        <ol className={styles.steps}>
          {pricing.steps.map((step, index) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: a fixed list of steps
            <li key={index}>{step}</li>
          ))}
        </ol>
        <div className={styles.payAction}>
          <a className={styles.cta} href="#install">
            {pricing.cta}
          </a>
        </div>
      </div>

      <ul className={styles.how}>
        {pricing.how.map((item, index) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: a fixed list of texts
          <li key={index}>{item}</li>
        ))}
      </ul>
    </Section>
  )
}
