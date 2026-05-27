import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.lead}>
          <div className={styles.brand}>
            <span className={styles.brandMark} aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
                <path
                  d="M4 14c4 0 4-6 8-6s4 6 8 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="12" cy="18" r="1.4" fill="currentColor" />
              </svg>
            </span>
            <span>Windfall</span>
          </div>
          <p className={styles.tagline}>
            <span className={styles.taglineLabel}>windfall</span>
            <span className={styles.taglineBody}>
              <em>noun</em> — a sudden, unexpected gain. The cash sitting inside
              your card benefits, waiting to be claimed.
            </span>
          </p>
        </div>

        <div className={styles.colGrid}>
          <div className={styles.col}>
            <div className={styles.colTitle}>Product</div>
            <Link href="/#product" className={styles.link}>What we file</Link>
            <Link href="/#how-it-works" className={styles.link}>Pipeline</Link>
            <Link href="/#security" className={styles.link}>Security</Link>
          </div>

          <div className={styles.col}>
            <div className={styles.colTitle}>Prices</div>
            <Link href="/prices" className={styles.link}>Plans</Link>
            <Link href="/prices#fees" className={styles.link}>Fee structure</Link>
            <Link href="/prices#faq" className={styles.link}>FAQ</Link>
          </div>

          <div className={styles.col}>
            <div className={styles.colTitle}>Resources</div>
            <Link href="/resources" className={styles.link}>Guides</Link>
            <Link href="/resources#changelog" className={styles.link}>Changelog</Link>
            <Link href="/resources#status" className={styles.link}>Status</Link>
          </div>

          <div className={styles.col}>
            <div className={styles.colTitle}>About</div>
            <Link href="/about" className={styles.link}>Company</Link>
            <Link href="/about#mission" className={styles.link}>Mission</Link>
            <Link href="/about#contact" className={styles.link}>Contact</Link>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.bottomInner}>
          <div className={styles.copy}>© 2026 Windfall, Inc.</div>
          <div className={styles.legal}>
            <Link href="/privacy" className={styles.legalLink}>Privacy</Link>
            <span className={styles.dot} aria-hidden="true">·</span>
            <Link href="/terms" className={styles.legalLink}>Terms</Link>
            <span className={styles.dot} aria-hidden="true">·</span>
            <Link href="/about#contact" className={styles.legalLink}>Contact</Link>
          </div>
          <a
            href="https://twitter.com"
            className={styles.social}
            aria-label="Windfall on X"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
