"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import logoPng from "@/assets/windfall_logo.png";
import styles from "./Nav.module.css";
import { createClient } from "@/lib/supabase/client";

const links = [
  { href: "/prices", label: "Prices" },
  { href: "/resources", label: "Resources" },
  { href: "/about", label: "About" },
];

type SearchItem = {
  id: string;
  title: string;
  description: string;
  category: string;
  href: string;
};

const searchItems: SearchItem[] = [
  {
    id: "1",
    title: "Get started",
    description: "Connect your inbox and file your first claim",
    category: "Action",
    href: "/#get-started",
  },
  {
    id: "2",
    title: "Pricing plans",
    description: "Free, Pro, and Household tiers",
    category: "Prices",
    href: "/prices",
  },
  {
    id: "3",
    title: "How it works",
    description: "Detect, Match, File — the pipeline",
    category: "Product",
    href: "/#how-it-works",
  },
  {
    id: "4",
    title: "Security & permissions",
    description: "Read-only OAuth scope, SOC 2 in progress",
    category: "Product",
    href: "/#security",
  },
  {
    id: "5",
    title: "Cards we support",
    description: "Live and beta issuer coverage",
    category: "Product",
    href: "/#benefits",
  },
  {
    id: "6",
    title: "Trip delay coverage guide",
    description: "Side-by-side comparison across cards",
    category: "Resources",
    href: "/resources",
  },
  {
    id: "7",
    title: "Purchase protection guide",
    description: "Evidence that actually pays out",
    category: "Resources",
    href: "/resources",
  },
  {
    id: "8",
    title: "Changelog",
    description: "Recently shipped features",
    category: "Resources",
    href: "/resources#changelog",
  },
  {
    id: "9",
    title: "System status",
    description: "Live uptime board",
    category: "Resources",
    href: "/resources#status",
  },
  {
    id: "10",
    title: "Our mission",
    description: "Why Windfall exists",
    category: "About",
    href: "/about#mission",
  },
  {
    id: "11",
    title: "Team",
    description: "Who builds Windfall",
    category: "About",
    href: "/about",
  },
  {
    id: "12",
    title: "Contact",
    description: "Get in touch with us",
    category: "About",
    href: "/about#contact",
  },
];

export default function Nav() {
  const [authOpen, setAuthOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const router = useRouter();

  const signInWithGoogle = async () => {
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${location.origin}/auth/callback` },
    });
  };

  // Cmd/Ctrl+K toggles search; Esc closes any open overlay.
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setSearchOpen((o) => !o);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMenuOpen(false);
        setAuthOpen(false);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // Lock body scroll behind any overlay.
  useEffect(() => {
    const locked = searchOpen || menuOpen || authOpen;
    document.body.style.overflow = locked ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [searchOpen, menuOpen, authOpen]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return searchItems;
    return searchItems.filter(
      (i) =>
        i.title.toLowerCase().includes(q) ||
        i.description.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q),
    );
  }, [query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  const handleSelect = useCallback(
    (href: string) => {
      setSearchOpen(false);
      setQuery("");
      router.push(href);
    },
    [router],
  );

  const handleSearchKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => Math.min(i + 1, filteredItems.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && filteredItems[activeIdx]) {
      e.preventDefault();
      handleSelect(filteredItems[activeIdx].href);
    }
  };

  return (
    <>
      <header className={styles.header}>
        <div className={styles.bar}>
          <Link href="/" className={styles.logo} aria-label="Windfall home">
            <span className={styles.logoMark} aria-hidden="true">
              <Image
                src={logoPng}
                alt=""
                width={56}
                height={56}
                priority
                className={styles.logoImg}
              />
            </span>
            <span className={styles.logoWord}>Windfall</span>
          </Link>

          <div className={styles.right}>
            <div className={styles.links}>
              {links.map((l) => (
                <Link key={l.href} href={l.href} className={styles.link}>
                  {l.label}
                </Link>
              ))}
            </div>

            <button
              type="button"
              className={styles.searchBtn}
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
            >
              <span className={styles.searchBtnLabel}>Search&hellip;</span>
              <SearchIcon className={styles.searchIcon} />
              <kbd className={styles.searchKbd}>
                <span aria-hidden="true">⌘</span>K
              </kbd>
            </button>

            <button type="button" onClick={() => setAuthOpen(true)} className={styles.signInBtn}>
              Sign in
            </button>
            <Link href="/#get-started" className={styles.getStartedBtn}>
              Get started
            </Link>

            <button
              type="button"
              className={styles.menuBtn}
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      {/* ── Search modal ─────────────────────────────────── */}
      {searchOpen && (
        <div
          className={styles.modalOverlay}
          onClick={() => setSearchOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Search"
        >
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalSearch}>
              <SearchIcon className={styles.modalSearchIcon} />
              <input
                type="text"
                placeholder="Search the site…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleSearchKey}
                className={styles.modalInput}
                autoFocus
              />
              <kbd className={styles.modalKbd}>ESC</kbd>
            </div>
            <div className={styles.modalList}>
              {filteredItems.length === 0 ? (
                <div className={styles.modalEmpty}>
                  <SearchIcon className={styles.modalEmptyIcon} />
                  <p>No matches for &ldquo;{query}&rdquo;</p>
                  <button type="button" onClick={() => setQuery("")} className={styles.modalClear}>
                    Clear search
                  </button>
                </div>
              ) : (
                filteredItems.map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`${styles.modalItem} ${
                      i === activeIdx ? styles.modalItemActive : ""
                    }`}
                    onMouseEnter={() => setActiveIdx(i)}
                    onClick={() => handleSelect(item.href)}
                  >
                    <span className={styles.modalItemMain}>
                      <span className={styles.modalItemTitle}>{item.title}</span>
                      <span className={styles.modalItemDesc}>{item.description}</span>
                    </span>
                    <span className={styles.modalItemCat}>{item.category}</span>
                  </button>
                ))
              )}
            </div>
            <div className={styles.modalFooter}>
              <span>
                <kbd className={styles.modalFootKbd}>↑↓</kbd> navigate
              </span>
              <span>
                <kbd className={styles.modalFootKbd}>↵</kbd> select
              </span>
              <span>
                <kbd className={styles.modalFootKbd}>ESC</kbd> close
              </span>
            </div>
          </div>
        </div>
      )}

      {authOpen && (
        <div
          className={styles.modalOverlay}
          onClick={() => setAuthOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Sign in"
        >
          <div
            className={`${styles.modal} ${styles.authModal}`}
            onClick={(e) => e.stopPropagation()}
          >
            <span className={styles.authMark} aria-hidden="true">
              <Image
                src={logoPng}
                alt=""
                width={40}
                height={40}
                className={styles.authMarkImg}
              />
            </span>
            <p className={styles.authEyebrow}>Secure sign-in</p>
            <h2 className={styles.authTitle}>Welcome to Windfall</h2>
            <p className={styles.authSubtitle}>
              Sign in to file and track your card&#8209;benefit claims.
            </p>

            <button
              type="button"
              className={styles.authGoogleBtn}
              onClick={signInWithGoogle}
            >
              <GoogleIcon />
              Continue with Google
            </button>

            <p className={styles.authNote}>
              <ShieldIcon className={styles.authNoteIcon} />
              Read-only access — Windfall never sees your password.
            </p>
          </div>
        </div>
      )}
      {/* ── Mobile sheet ─────────────────────────────────── */}
      {menuOpen && (
        <div className={styles.sheetOverlay} onClick={() => setMenuOpen(false)}>
          <aside
            className={styles.sheet}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className={styles.sheetClose}
              aria-label="Close menu"
            >
              <CloseIcon />
            </button>
            <nav className={styles.sheetNav}>
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={styles.sheetLink}
                  onClick={() => setMenuOpen(false)}
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className={styles.sheetFooter}>
              <button
                type="button"
                className={styles.sheetGhostBtn}
                onClick={() => {
                  setMenuOpen(false);
                  setAuthOpen(true);
                }}
              >
                Sign in
              </button>
              <Link
                href="/#get-started"
                className={styles.sheetPrimaryBtn}
                onClick={() => setMenuOpen(false)}
              >
                Get started
              </Link>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}

/* ── Inline icon set (no lucide-react install needed) ── */

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"
      />
    </svg>
  );
}

function ShieldIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}
