import Link from "next/link";
import styles from "./page.module.css";

const principles = [
  {
    n: "01",
    title: "The cardholder, not the issuer",
    body: "Issuers benefit from quiet benefits. We exist to make the quiet ones loud and the loud ones automatic. Every product decision optimizes for the cardholder's wallet, not the bank's.",
  },
  {
    n: "02",
    title: "Read-only, by default",
    body: "We read just enough mail to file a claim and not one byte more. We never send, never delete, never share. Revocation is one click from your account page.",
  },
  {
    n: "03",
    title: "Charge for outcomes, not effort",
    body: "Two percent on a payout is real. Per-claim filing fees are theater. If a claim fails, you pay nothing on it — and we lose money. That keeps our incentives honest.",
  },
];

const team = [
  { name: "Nathan H.", role: "Co-founder & CEO", bio: "Previously product at Plaid; built the original benefits parser as a side project after a delayed flight in 2023." },
  { name: "Maya Roa", role: "Head of Research", bio: "Ex-Consumer Reports policy analyst. Author of the Windfall benefits database." },
  { name: "Devin Park", role: "Engineering lead", bio: "Built claim-automation tooling at a major travel insurer. Knows every administrator portal by heart." },
  { name: "Sasha Lin", role: "Operations", bio: "Runs the manual filing team. Personally filed the first 1,000 Windfall claims." },
];

export default function AboutPage() {
  return (
    <div className={styles.page}>
      {/* Header */}
      <section className={styles.header}>
        <div className={styles.kicker}>About</div>
        <h1 className={styles.title}>
          We built Windfall after one{" "}
          <span className={styles.titleAccent}>$1,800 flight delay</span>{" "}
          went unclaimed.
        </h1>
        <p className={styles.lede}>
          A friend was stranded in Frankfurt for three days. He had Sapphire
          Reserve. He had the benefit. He never filed the claim, because the
          paperwork was a maze. We figured if it was that bad for him, it was
          that bad for everyone — and so it began.
        </p>
      </section>

      {/* Story / mission */}
      <section id="mission" className={styles.story}>
        <div className={styles.storyText}>
          <div className={styles.kickerSmall}>Mission</div>
          <h2 className={styles.h2}>
            Turn the fine print into automatic money.
          </h2>
          <p className={styles.p}>
            Americans leave an estimated{" "}
            <strong className={styles.strong}>$4.3 billion</strong> in credit
            card benefits unclaimed every year. Most of that money is sitting in
            three programs — trip delay, purchase protection, and extended
            warranty — and the rest is scattered across the long tail of
            issuer-specific perks no one has the time to navigate.
          </p>
          <p className={styles.p}>
            Windfall reads your inbox, watches for qualifying events, and files
            the claim. You approve from email. You get paid in days. The
            difference between leaving $1,240 on the table and having it land
            in your account is twenty seconds at signup, and then nothing.
          </p>
        </div>
        <aside className={styles.storyStats}>
          <div className={styles.storyStat}>
            <div className={styles.storyStatNum}>$4.3B</div>
            <div className={styles.storyStatLabel}>
              Unclaimed US card benefits, per year
            </div>
          </div>
          <div className={styles.storyStat}>
            <div className={styles.storyStatNum}>2.1M</div>
            <div className={styles.storyStatLabel}>
              Claims filed by Windfall to date
            </div>
          </div>
          <div className={styles.storyStat}>
            <div className={styles.storyStatNum}>2023</div>
            <div className={styles.storyStatLabel}>
              Founded — Brooklyn, NY
            </div>
          </div>
          <div className={styles.storyStat}>
            <div className={styles.storyStatNum}>18</div>
            <div className={styles.storyStatLabel}>
              People on the team today
            </div>
          </div>
        </aside>
      </section>

      {/* Principles */}
      <section className={styles.principles}>
        <div className={styles.principlesHead}>
          <div className={styles.kickerSmall}>Principles</div>
          <h2 className={styles.h2}>What we won't compromise on.</h2>
        </div>
        <div className={styles.principlesGrid}>
          {principles.map((p) => (
            <div key={p.n} className={styles.principleCard}>
              <div className={styles.principleNum}>{p.n}</div>
              <h3 className={styles.principleTitle}>{p.title}</h3>
              <p className={styles.principleBody}>{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className={styles.team}>
        <div className={styles.teamHead}>
          <div className={styles.kickerSmall}>Team</div>
          <h2 className={styles.h2}>Who's reading the fine print.</h2>
        </div>
        <div className={styles.teamGrid}>
          {team.map((m) => (
            <div key={m.name} className={styles.teamCard}>
              <div className={styles.teamAvatar} aria-hidden="true">
                {m.name
                  .split(" ")
                  .map((s) => s[0])
                  .join("")}
              </div>
              <div className={styles.teamName}>{m.name}</div>
              <div className={styles.teamRole}>{m.role}</div>
              <p className={styles.teamBio}>{m.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className={styles.contact}>
        <div className={styles.contactInner}>
          <div>
            <div className={styles.kickerSmall}>Get in touch</div>
            <h2 className={styles.contactTitle}>
              Press, partnerships, support — same inbox.
            </h2>
            <p className={styles.contactBody}>
              We read every message that lands at{" "}
              <a href="mailto:hi@windfall.app" className={styles.contactMail}>
                hi@windfall.app
              </a>
              . Triage is usually under a day during the week.
            </p>
          </div>
          <div className={styles.contactActions}>
            <a href="mailto:hi@windfall.app" className={styles.contactCTA}>
              Send a message
              <span aria-hidden="true">→</span>
            </a>
            <Link href="/product#get-started" className={styles.contactGhost}>
              Try the product
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
