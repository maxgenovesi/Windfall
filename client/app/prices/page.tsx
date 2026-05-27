import Link from "next/link";
import styles from "./page.module.css";

const tiers = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    body: "See what Windfall finds before you commit. We surface up to three claim opportunities and walk you through filing manually.",
    features: [
      "Inbox scan & opportunity detection",
      "Up to 3 surfaced claims / year",
      "Manual filing guides",
      "Email support",
    ],
    cta: "Start free",
    href: "/product#get-started",
    featured: false,
  },
  {
    name: "Pro",
    price: "$19.99",
    period: "per year",
    body: "The full Windfall pipeline. Unlimited automated filings across every benefit program we cover, with audit-trail tracking.",
    features: [
      "Unlimited automated filings",
      "All 42 benefit programs covered",
      "Approve-by-email signoff",
      "Resubmits on rejection",
      "Per-claim audit trail",
      "Priority support",
    ],
    cta: "Start 14-day trial",
    href: "/product#get-started",
    featured: true,
  },
  {
    name: "Household",
    price: "$34.99",
    period: "per year",
    body: "Everyone on one plan — up to five connected inboxes, shared payout ledger, and a single bill for the whole household.",
    features: [
      "Everything in Pro",
      "Up to 5 connected inboxes",
      "Shared payout ledger",
      "Per-member claim visibility",
      "Single household invoice",
    ],
    cta: "Start trial",
    href: "/product#get-started",
    featured: false,
  },
];

const faqs = [
  {
    q: "How does the 2% reimbursement fee work?",
    a: "When a claim actually pays out, we keep 2% of the payout amount. If a claim fails or is denied, you pay nothing on it. The annual subscription covers the engine; the 2% covers the success.",
  },
  {
    q: "What happens if a claim is denied?",
    a: "We resubmit when we believe the denial is procedural (missing doc, wrong form). If the administrator stands by the denial, we surface the reason and offer a one-tap appeal. You're never charged on a failed claim.",
  },
  {
    q: "Can I file a claim Windfall didn't detect?",
    a: "Yes — every plan includes manual filing. Tell us what happened (delayed flight, broken purchase, dead phone), and we'll pull the relevant receipts from your inbox and run the same pipeline.",
  },
  {
    q: "Do you store my receipts forever?",
    a: "Receipts are kept for the duration of the claim window plus 24 months for audit purposes, then purged. You can delete everything from the account page in one click.",
  },
];

export default function PricesPage() {
  return (
    <div className={styles.page}>
      {/* Header */}
      <section className={styles.header}>
        <div className={styles.kicker}>Prices</div>
        <h1 className={styles.title}>
          Pay a little.{" "}
          <span className={styles.titleAccent}>Keep most of it.</span>
        </h1>
        <p className={styles.lede}>
          Annual subscription for the engine. Two percent of payouts only when
          a claim actually pays out. Nothing if a claim fails.
        </p>
      </section>

      {/* Pricing tiers */}
      <section className={styles.tiers}>
        {tiers.map((t) => (
          <article
            key={t.name}
            className={`${styles.tierCard} ${
              t.featured ? styles.tierFeatured : ""
            }`}
          >
            {t.featured && <div className={styles.featuredTag}>Most popular</div>}
            <div className={styles.tierName}>{t.name}</div>
            <div className={styles.tierPriceRow}>
              <span className={styles.tierPrice}>{t.price}</span>
              <span className={styles.tierPeriod}>{t.period}</span>
            </div>
            <p className={styles.tierBody}>{t.body}</p>
            <ul className={styles.tierList}>
              {t.features.map((f) => (
                <li key={f}>
                  <span className={styles.tierCheck} aria-hidden="true">✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href={t.href}
              className={t.featured ? styles.ctaPrimary : styles.ctaGhost}
            >
              {t.cta}
              <span aria-hidden="true">→</span>
            </Link>
          </article>
        ))}
      </section>

      {/* Fees breakdown */}
      <section id="fees" className={styles.fees}>
        <div className={styles.feesCol}>
          <div className={styles.kickerSmall}>Fee structure</div>
          <h2 className={styles.h2}>What you pay, when you pay it.</h2>
          <p className={styles.h2Sub}>
            Two charges, both predictable. No setup, no hidden processing, no
            per-claim filing fee.
          </p>
        </div>

        <div className={styles.feeRows}>
          <div className={styles.feeRow}>
            <div className={styles.feeIndex}>01</div>
            <div className={styles.feeMain}>
              <div className={styles.feeTitle}>Annual subscription</div>
              <div className={styles.feeBody}>
                Covers the detection engine, the policy graph, integrations,
                support, and unlimited filings. Charged on the first day of
                each year. Cancel anytime.
              </div>
            </div>
            <div className={styles.feeAmount}>$19.99/yr</div>
          </div>

          <div className={styles.feeRow}>
            <div className={styles.feeIndex}>02</div>
            <div className={styles.feeMain}>
              <div className={styles.feeTitle}>Success share</div>
              <div className={styles.feeBody}>
                Two percent of any claim that actually pays out, taken from the
                disbursed amount. You receive the rest directly. No payout, no
                charge.
              </div>
            </div>
            <div className={styles.feeAmount}>2% of payout</div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className={styles.faq}>
        <div className={styles.faqHead}>
          <div className={styles.kickerSmall}>FAQ</div>
          <h2 className={styles.h2}>Common questions.</h2>
        </div>

        <div className={styles.faqList}>
          {faqs.map((f) => (
            <details key={f.q} className={styles.faqItem}>
              <summary className={styles.faqQ}>
                {f.q}
                <span className={styles.faqChevron} aria-hidden="true">+</span>
              </summary>
              <p className={styles.faqA}>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
