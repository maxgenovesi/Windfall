import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      {/* Header */}
      <header className={styles.header}>
        <nav className={styles.nav}>
          <div className={styles.logo}>Windfall</div>
          <div className={styles.navLinks}>
            <Link href="#how-it-works" className={styles.navLink}>
              How It Works
            </Link>
            <Link href="#pricing" className={styles.navLink}>
              Pricing
            </Link>
            <button className={styles.button}>
              Get Started
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>
          Automatic Cash from the
          <span className={styles.heroHighlight}> Card Benefits</span>
          <br />
          You Already Paid For
        </h1>
        <p className={styles.heroDescription}>
          Stop leaving hundreds or thousands of dollars on the table. Windfall automatically files and manages
          your credit card benefit claims end-to-end.
        </p>
        <div className={styles.heroButtons}>
          <button className={`${styles.button} ${styles.buttonLarge}`}>
            Connect Your Email
          </button>
          <button className={`${styles.button} ${styles.buttonSecondary} ${styles.buttonLarge}`}>
            Learn More
          </button>
        </div>
      </section>

      {/* Benefits Section */}
      <section className={styles.benefits}>
        <div className={styles.benefitsGrid}>
          <div className={styles.benefitCard}>
            <div className={styles.benefitIcon}>✈️</div>
            <h3 className={styles.benefitTitle}>Trip & Baggage Delays</h3>
            <p className={styles.benefitDescription}>
              Automatically claim reimbursements for meals, hotels, and essentials when your flight is delayed.
            </p>
          </div>
          <div className={styles.benefitCard}>
            <div className={styles.benefitIcon}>🛡️</div>
            <h3 className={styles.benefitTitle}>Purchase Protection</h3>
            <p className={styles.benefitDescription}>
              Get reimbursed for damaged or stolen items purchased with your card—we handle all the paperwork.
            </p>
          </div>
          <div className={styles.benefitCard}>
            <div className={styles.benefitIcon}>📱</div>
            <h3 className={styles.benefitTitle}>Phone & Extended Warranty</h3>
            <p className={styles.benefitDescription}>
              File claims for phone damage and expired warranties without the hassle of forms and follow-ups.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className={styles.howItWorks}>
        <div>
          <h2 className={styles.sectionTitle}>How It Works</h2>
          <div className={styles.stepsContainer}>
            {[
              { num: "1", title: "Connect Your Email", desc: "One-time secure connection to Gmail or Outlook" },
              { num: "2", title: "We Detect Issues", desc: "Flight delays, damaged items, or you tell us what happened" },
              { num: "3", title: "Automatic Filing", desc: "We assemble evidence, fill forms, and submit to the right place" },
              { num: "4", title: "Get Paid", desc: "Real cash via check, ACH, or statement credit—you keep 98%" },
            ].map((step) => (
              <div key={step.num} className={styles.step}>
                <div className={styles.stepNumber}>
                  {step.num}
                </div>
                <div className={styles.stepContent}>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className={styles.pricing}>
        <h2 className={styles.sectionTitle}>Simple, Transparent Pricing</h2>
        <div className={styles.pricingCard}>
          <div className={styles.pricingHeader}>
            <div className={styles.price}>$19.99</div>
            <div className={styles.pricingPeriod}>per year</div>
          </div>
          <ul className={styles.featuresList}>
            <li className={styles.featureItem}>
              <span className={styles.checkmark}>✓</span>
              <span>Unlimited claim filings</span>
            </li>
            <li className={styles.featureItem}>
              <span className={styles.checkmark}>✓</span>
              <span>All card benefits covered</span>
            </li>
            <li className={styles.featureItem}>
              <span className={styles.checkmark}>✓</span>
              <span>End-to-end claim tracking</span>
            </li>
            <li className={styles.featureItem}>
              <span className={styles.checkmark}>✓</span>
              <span>You keep 98% of payouts</span>
            </li>
          </ul>
          <button className={`${styles.button} ${styles.buttonLarge} ${styles.pricingButton}`}>
            Start Claiming Now
          </button>
          <p className={styles.pricingNote}>
            + 2% processing fee on reimbursements only
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div>
          <div className={styles.footerLogo}>Windfall</div>
          <p className={styles.footerTagline}>
            Turn fine print into automatic money.
          </p>
          <div className={styles.footerLinks}>
            <Link href="/privacy" className={styles.footerLink}>Privacy</Link>
            <Link href="/terms" className={styles.footerLink}>Terms</Link>
            <Link href="/contact" className={styles.footerLink}>Contact</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
