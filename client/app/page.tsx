import Link from "next/link";
import styles from "./page.module.css";

const benefits = [
  {
    tag: "Travel",
    title: "Trip & baggage delays",
    body: "Meals, hotels, and essentials reimbursed automatically when your flight runs late or your bag goes missing.",
    payout: "Avg $187 / claim",
  },
  {
    tag: "Shopping",
    title: "Purchase protection",
    body: "Damaged or stolen items bought with your card — we assemble receipts, photos, and the affidavit for you.",
    payout: "Avg $241 / claim",
  },
  {
    tag: "Devices",
    title: "Phone & extended warranty",
    body: "Cracked screens and dead electronics past manufacturer warranty. We file with your card's claim administrator.",
    payout: "Avg $312 / claim",
  },
];

const pipeline = [
  {
    n: "01",
    title: "Detect",
    body: "We scan inbound mail for receipts, delay notices, shipping confirmations, and warranty expirations.",
    points: [
      "Read-only OAuth — no write access",
      "Receipts indexed, originals untouched",
      "Bring-your-own-receipt via upload",
    ],
  },
  {
    n: "02",
    title: "Match",
    body: "Each event is matched against your active card benefits and the administrator's filing rules.",
    points: [
      "Per-issuer policy graph kept current",
      "Deadlines tracked to the hour",
      "Per-card eligibility math, no guessing",
    ],
  },
  {
    n: "03",
    title: "File",
    body: "Forms filled, evidence packaged, affidavits signed via DocuSign, submission tracked end-to-end.",
    points: [
      "Approve from email, one tap",
      "Resubmits on administrator rejection",
      "Full audit trail per claim",
    ],
  },
];

const programs = [
  { issuer: "Chase Sapphire Reserve", count: 14, status: "Live" },
  { issuer: "Amex Platinum", count: 12, status: "Live" },
  { issuer: "Capital One Venture X", count: 9, status: "Live" },
  { issuer: "Citi Premier", count: 7, status: "Live" },
  { issuer: "BoA Premium Rewards", count: 6, status: "Live" },
  { issuer: "Chase Sapphire Preferred", count: 11, status: "Live" },
  { issuer: "Amex Gold", count: 5, status: "Beta" },
  { issuer: "Apple Card", count: 3, status: "Beta" },
];

export default function Home() {
  return (
    <div className={styles.page}>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            New — Amex Platinum &amp; Chase Sapphire fully supported
          </div>

          <h1 className={styles.heroTitle}>
            Claim the card benefits
            <br />
            <span className={styles.heroAccent}>you already paid for.</span>
          </h1>

          <p className={styles.heroSub}>
            Windfall files trip-delay, purchase-protection, and warranty claims
            end-to-end. Connect your inbox once — collect cash you'd otherwise
            leave on the table.
          </p>

          <div id="get-started" className={styles.heroCTAs}>
            <Link href="#product" className={styles.primaryCTA}>
              Connect your email
              <span aria-hidden="true">→</span>
            </Link>
            <Link href="#how-it-works" className={styles.secondaryCTA}>
              See how it works
            </Link>
          </div>

          <div className={styles.trust}>
            <span className={styles.trustLabel}>Works with</span>
            <div className={styles.trustChips}>
              <span className={styles.chip}>Chase</span>
              <span className={styles.chip}>American Express</span>
              <span className={styles.chip}>Capital One</span>
              <span className={styles.chip}>Citi</span>
              <span className={styles.chip}>Bank of America</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stat strip ────────────────────────────────────── */}
      <section className={styles.statStrip}>
        <div className={styles.statStripInner}>
          <div className={styles.stat}>
            <div className={styles.statNum}>$1,240</div>
            <div className={styles.statLabel}>Average annual recovery</div>
          </div>
          <div className={styles.statDivider} aria-hidden="true" />
          <div className={styles.stat}>
            <div className={styles.statNum}>3.1 days</div>
            <div className={styles.statLabel}>Median time-to-payout</div>
          </div>
          <div className={styles.statDivider} aria-hidden="true" />
          <div className={styles.stat}>
            <div className={styles.statNum}>98%</div>
            <div className={styles.statLabel}>You keep of every claim</div>
          </div>
          <div className={styles.statDivider} aria-hidden="true" />
          <div className={styles.stat}>
            <div className={styles.statNum}>42</div>
            <div className={styles.statLabel}>Benefit programs covered</div>
          </div>
        </div>
      </section>

      {/* ── What we file ─────────────────────────────────── */}
      <section id="product" className={styles.section}>
        <div className={styles.sectionHead}>
          <div className={styles.kicker}>What we file</div>
          <h2 className={styles.sectionTitle}>
            Three benefits doing most of the work.
          </h2>
          <p className={styles.sectionSub}>
            Roughly 84% of unclaimed card cash sits in just these three programs.
            We start here, then expand into the long tail.
          </p>
        </div>

        <div className={styles.benefitGrid}>
          {benefits.map((b) => (
            <article key={b.title} className={styles.benefitCard}>
              <div className={styles.benefitTag}>{b.tag}</div>
              <h3 className={styles.benefitTitle}>{b.title}</h3>
              <p className={styles.benefitBody}>{b.body}</p>
              <div className={styles.benefitPayout}>
                <span className={styles.payoutDot} aria-hidden="true" />
                {b.payout}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── Pipeline / how it works ──────────────────────── */}
      <section id="how-it-works" className={styles.section}>
        <div className={styles.sectionHead}>
          <div className={styles.kicker}>The pipeline</div>
          <h2 className={styles.sectionTitle}>
            From event to payout, automatically.
          </h2>
          <p className={styles.sectionSub}>
            Three stages run in the background. You approve. Cash lands. We
            disappear until the next qualifying event hits your inbox.
          </p>
        </div>

        <div className={styles.pipelineGrid}>
          {pipeline.map((p) => (
            <div key={p.n} className={styles.pipelineCard}>
              <div className={styles.pipelineNum}>{p.n}</div>
              <h3 className={styles.pipelineTitle}>{p.title}</h3>
              <p className={styles.pipelineBody}>{p.body}</p>
              <ul className={styles.pipelineList}>
                {p.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ── Coverage / programs table ────────────────────── */}
      <section id="benefits" className={styles.section}>
        <div className={styles.sectionHead}>
          <div className={styles.kicker}>Coverage</div>
          <h2 className={styles.sectionTitle}>Cards we file for today.</h2>
          <p className={styles.sectionSub}>
            Eight issuers live, four more in beta. New programs added every
            month — your existing claims keep filing as we expand.
          </p>
        </div>

        <div className={styles.tableWrap}>
          <div className={styles.tableHead}>
            <div>Issuer</div>
            <div>Benefit programs</div>
            <div>Status</div>
            <div></div>
          </div>
          {programs.map((p) => (
            <div key={p.issuer} className={styles.tableRow}>
              <div className={styles.issuerCell}>
                <span className={styles.issuerMark} aria-hidden="true" />
                <span>{p.issuer}</span>
              </div>
              <div className={styles.numCell}>{p.count}</div>
              <div>
                <span
                  className={`${styles.statusBadge} ${
                    p.status === "Beta" ? styles.statusBeta : styles.statusLive
                  }`}
                >
                  <span className={styles.statusDot} aria-hidden="true" />
                  {p.status}
                </span>
              </div>
              <div className={styles.rowAction}>
                <Link href="#" className={styles.rowLink}>
                  Details →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Security ─────────────────────────────────────── */}
      <section id="security" className={styles.section}>
        <div className={styles.securityGrid}>
          <div className={styles.securityCol}>
            <div className={styles.kicker}>Security</div>
            <h2 className={styles.sectionTitle}>Your inbox is yours.</h2>
            <p className={styles.sectionSub}>
              Windfall holds the narrowest possible read scope on your mail.
              Nothing is forwarded, nothing is shared, and you can revoke access
              from your account page in one click.
            </p>

            <div className={styles.secList}>
              <div className={styles.secItem}>
                <div className={styles.secCheck} aria-hidden="true">✓</div>
                <div>
                  <div className={styles.secItemTitle}>Read-only OAuth scope</div>
                  <div className={styles.secItemBody}>
                    Gmail <code>gmail.readonly</code> · Outlook{" "}
                    <code>Mail.Read</code>. We cannot send, draft, or delete.
                  </div>
                </div>
              </div>
              <div className={styles.secItem}>
                <div className={styles.secCheck} aria-hidden="true">✓</div>
                <div>
                  <div className={styles.secItemTitle}>Receipt index only</div>
                  <div className={styles.secItemBody}>
                    Travel and receipt mail is indexed; everything else is
                    ignored at the parser stage.
                  </div>
                </div>
              </div>
              <div className={styles.secItem}>
                <div className={styles.secCheck} aria-hidden="true">✓</div>
                <div>
                  <div className={styles.secItemTitle}>
                    SOC 2 Type II in progress
                  </div>
                  <div className={styles.secItemBody}>
                    Audit underway with Prescient Assurance; report available
                    Q3 2026.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <aside className={styles.secCard}>
            <div className={styles.secCardLabel}>Permissions you grant</div>
            <pre className={styles.codeBlock}>
{`scope:
  - gmail.readonly        # read message bodies & attachments
  - email.profile         # confirm the connected account

scope_NOT_granted:
  - gmail.send            # we never email on your behalf
  - gmail.modify          # we never alter messages
  - drive, contacts       # untouched`}
            </pre>
          </aside>
        </div>
      </section>

      {/* ── CTA band ─────────────────────────────────────── */}
      <section className={styles.ctaBand}>
        <div className={styles.ctaInner}>
          <div>
            <h2 className={styles.ctaTitle}>
              Stop leaving money in the fine print.
            </h2>
            <p className={styles.ctaSub}>
              Two minutes to connect. We work the moment we spot a qualifying
              event.
            </p>
          </div>
          <div className={styles.ctaActions}>
            <Link href="#get-started" className={styles.primaryCTA}>
              Get started free
              <span aria-hidden="true">→</span>
            </Link>
            <Link href="/prices" className={styles.secondaryCTA}>
              See pricing
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
