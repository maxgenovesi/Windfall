import Link from "next/link";
import styles from "./page.module.css";

const guides = [
  {
    cat: "Travel",
    title: "Trip delay coverage by card, decoded",
    body: "Side-by-side comparison of the trip-delay benefits on every major travel card — when the clock starts, what's covered, and how much you can actually claim.",
    minutes: 9,
  },
  {
    cat: "Shopping",
    title: "Purchase protection that actually pays out",
    body: "The four pieces of evidence administrators always ask for, and the script that turns a 'denied' into a 'paid' on the resubmit.",
    minutes: 6,
  },
  {
    cat: "Devices",
    title: "Phone protection: Amex vs. Chase vs. your carrier",
    body: "Most carrier insurance is a worse deal than the benefit already sitting on your card. Here's the math, with three real-world filings.",
    minutes: 7,
  },
  {
    cat: "Strategy",
    title: "The 80/20 of credit card benefits",
    body: "Eight benefits, three habits, one calendar reminder — enough to net the average Windfall user $1,240 a year without thinking about it.",
    minutes: 5,
  },
];

const changelog = [
  {
    date: "May 2026",
    tag: "Live",
    title: "Capital One Venture X support",
    body: "All nine VentureX benefit programs are now filed automatically, including extended warranty and travel accident.",
  },
  {
    date: "April 2026",
    tag: "Live",
    title: "Approve-by-email",
    body: "Sign and submit a claim by replying 'yes' to the email. No app, no portal, no DocuSign tab in five windows.",
  },
  {
    date: "March 2026",
    tag: "Beta",
    title: "Household plans",
    body: "Up to five inboxes on a single Windfall account, shared payout ledger, one bill. Beta now, GA in June.",
  },
  {
    date: "February 2026",
    tag: "Live",
    title: "Resubmit-on-rejection",
    body: "If an administrator denies a claim for a procedural reason (missing doc, wrong form), Windfall packages the fix and refiles automatically.",
  },
];

export default function ResourcesPage() {
  return (
    <div className={styles.page}>
      {/* Header */}
      <section className={styles.header}>
        <div className={styles.kicker}>Resources</div>
        <h1 className={styles.title}>
          Field guides to the fine print.
        </h1>
        <p className={styles.lede}>
          Short, opinionated reads on the benefits hiding in your wallet —
          which ones pay out, which ones aren't worth your time, and the
          paperwork that makes the difference.
        </p>
      </section>

      {/* Featured guide */}
      <section className={styles.featured}>
        <div className={styles.featuredInner}>
          <div>
            <div className={styles.featuredTag}>Featured · Field guide</div>
            <h2 className={styles.featuredTitle}>
              A quiet $1,240. The math behind the average Windfall year.
            </h2>
            <p className={styles.featuredBody}>
              We crunched eighteen months of anonymized claims across the
              Windfall user base. Three findings: travel benefits dominate the
              dollar amount, shopping benefits dominate the volume, and almost
              nobody files device benefits on their own. Read the breakdown.
            </p>
            <div className={styles.featuredMeta}>
              <span>Maya Roa · Head of Research</span>
              <span className={styles.metaDot} aria-hidden="true">·</span>
              <span>14 min read</span>
            </div>
          </div>
          <div className={styles.featuredVisual} aria-hidden="true">
            <div className={styles.barChart}>
              <div className={styles.bar} style={{ height: "82%" }}><span>$487 · Travel</span></div>
              <div className={styles.bar} style={{ height: "68%" }}><span>$402 · Shopping</span></div>
              <div className={styles.bar} style={{ height: "44%" }}><span>$258 · Devices</span></div>
              <div className={styles.bar} style={{ height: "18%" }}><span>$93 · Other</span></div>
            </div>
            <div className={styles.chartAxis}>2026 avg recovery per Windfall user, by category</div>
          </div>
        </div>
      </section>

      {/* Guides grid */}
      <section className={styles.guides}>
        <div className={styles.guidesHead}>
          <div className={styles.kickerSmall}>Guides</div>
          <h2 className={styles.h2}>Read in a coffee break.</h2>
        </div>

        <div className={styles.guidesGrid}>
          {guides.map((g) => (
            <article key={g.title} className={styles.guideCard}>
              <div className={styles.guideTop}>
                <span className={styles.guideCat}>{g.cat}</span>
                <span className={styles.guideMin}>{g.minutes} min</span>
              </div>
              <h3 className={styles.guideTitle}>{g.title}</h3>
              <p className={styles.guideBody}>{g.body}</p>
              <Link href="#" className={styles.guideLink}>
                Read guide <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Changelog */}
      <section id="changelog" className={styles.changelog}>
        <div className={styles.changelogHead}>
          <div className={styles.kickerSmall}>Changelog</div>
          <h2 className={styles.h2}>What shipped recently.</h2>
        </div>

        <div className={styles.timeline}>
          {changelog.map((c) => (
            <div key={c.title} className={styles.timelineRow}>
              <div className={styles.timelineDate}>
                <div className={styles.timelineDot} aria-hidden="true" />
                <span>{c.date}</span>
              </div>
              <div className={styles.timelineCard}>
                <div className={styles.timelineTop}>
                  <h3 className={styles.timelineTitle}>{c.title}</h3>
                  <span
                    className={`${styles.timelineTag} ${
                      c.tag === "Beta" ? styles.tagBeta : styles.tagLive
                    }`}
                  >
                    {c.tag}
                  </span>
                </div>
                <p className={styles.timelineBody}>{c.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Status */}
      <section id="status" className={styles.status}>
        <div className={styles.statusInner}>
          <div className={styles.statusHead}>
            <div className={styles.statusBadge}>
              <span className={styles.statusBadgeDot} aria-hidden="true" />
              All systems normal
            </div>
            <h2 className={styles.statusTitle}>Live status</h2>
          </div>
          <div className={styles.statusGrid}>
            {[
              { name: "Inbox parser", uptime: "99.98%" },
              { name: "Filing pipeline", uptime: "99.99%" },
              { name: "Admin integrations", uptime: "99.94%" },
              { name: "Payout webhooks", uptime: "100.00%" },
            ].map((s) => (
              <div key={s.name} className={styles.statusCell}>
                <div className={styles.statusCellName}>{s.name}</div>
                <div className={styles.statusCellUp}>{s.uptime}</div>
                <div className={styles.statusCellBar}>
                  {Array.from({ length: 30 }).map((_, i) => (
                    <span
                      key={i}
                      className={styles.statusTick}
                      data-state={i === 17 && s.name === "Admin integrations" ? "warn" : "ok"}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
