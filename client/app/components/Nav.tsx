"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import logoPng from "@/assets/windfall_logo.png";
import styles from "./Nav.module.css";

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
  { id: "1",  title: "Get started",               description: "Connect your inbox and file your first claim", category: "Action",    href: "/#get-started" },
  { id: "2",  title: "Pricing plans",             description: "Free, Pro, and Household tiers",               category: "Prices",    href: "/prices" },
  { id: "3",  title: "How it works",              description: "Detect, Match, File — the pipeline",            category: "Product",   href: "/#how-it-works" },
  { id: "4",  title: "Security & permissions",    description: "Read-only OAuth scope, SOC 2 in progress",      category: "Product",   href: "/#security" },
  { id: "5",  title: "Cards we support",          description: "Live and beta issuer coverage",                 category: "Product",   href: "/#benefits" },
  { id: "6",  title: "Trip delay coverage guide", description: "Side-by-side comparison across cards",          category: "Resources", href: "/resources" },
  { id: "7",  title: "Purchase protection guide", description: "Evidence that actually pays out",               category: "Resources", href: "/resources" },
  { id: "8",  title: "Changelog",                 description: "Recently shipped features",                     category: "Resources", href: "/resources#changelog" },
  { id: "9",  title: "System status",             description: "Live uptime board",                             category: "Resources", href: "/resources#status" },
  { id: "10", title: "Our mission",               description: "Why Windfall exists",                           category: "About",     href: "/about#mission" },
  { id: "11", title: "Team",                      description: "Who builds Windfall",                           category: "About",     href: "/about" },
  { id: "12", title: "Contact",                   description: "Get in touch with us",                          category: "About",     href: "/about#contact" },
];

export default function Nav() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const router = useRouter();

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
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // Lock body scroll behind any overlay.
  useEffect(() => {
    const locked = searchOpen || menuOpen;
    document.body.style.overflow = locked ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [searchOpen, menuOpen]);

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

            <Link href="/about#contact" className={styles.signInBtn}>
              Sign in
            </Link>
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
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className={styles.modalClear}
                  >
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

      {/* ── Mobile sheet ─────────────────────────────────── */}
      {menuOpen && (
        <div
          className={styles.sheetOverlay}
          onClick={() => setMenuOpen(false)}
        >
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
              <Link
                href="/about#contact"
                className={styles.sheetGhostBtn}
                onClick={() => setMenuOpen(false)}
              >
                Sign in
              </Link>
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
