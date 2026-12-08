"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import LanguageSelector from "./language-selector";
import { useLanguage } from "@/component/language-provider";
import { businessUnits } from "@/lib/services";

function MenuIcon({ open }: { open: boolean }) {
  return open ? (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M6 18L18 6M6 6l12 12" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

// Social icons for the Contact dropdown — replace hrefs with your real profile URLs.
const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="currentColor">
        <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.85 0-2.14 1.45-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="currentColor">
        <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.25-1.5 1.55-1.5H16.7V3.7C16.4 3.66 15.4 3.58 14.24 3.58c-2.38 0-4.02 1.45-4.02 4.13V9.9H7.5V13h2.72v8h3.28z" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="currentColor">
        <path d="M16.5 3c.4 2.2 1.9 3.6 4.1 3.8v2.9c-1.5.1-2.9-.3-4.1-1.1v6.6c0 3.3-2.7 5.8-5.9 5.6-3-.2-5.3-2.8-5.1-5.8.2-2.9 2.7-5.1 5.6-5v3c-1.3-.2-2.5.7-2.7 2-.2 1.3.7 2.5 2 2.7 1.3.2 2.6-.7 2.7-2.1V3h3.4z" />
      </svg>
    ),
  },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [businessOpen, setBusinessOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [mobileBusinessOpen, setMobileBusinessOpen] = useState(false);
  const [mobileContactOpen, setMobileContactOpen] = useState(false);
  const [activeAnchor, setActiveAnchor] = useState("");
  const [activeUnitSlug, setActiveUnitSlug] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const { t, language } = useLanguage();
  const activeUnit = businessUnits.find((unit) => unit.slug === activeUnitSlug);

  // Hash / ?unit= / scroll sync
  useEffect(() => {
    const syncAnchor = () => {
      setActiveAnchor(window.location.hash);
      setActiveUnitSlug(new URLSearchParams(window.location.search).get("unit") ?? "");
    };
    const syncScroll = () => setScrolled(window.scrollY > 20);
    syncAnchor();
    syncScroll();
    window.addEventListener("hashchange", syncAnchor);
    window.addEventListener("scroll", syncScroll, { passive: true });
    return () => {
      window.removeEventListener("hashchange", syncAnchor);
      window.removeEventListener("scroll", syncScroll);
    };
  }, [pathname]);

  // Close everything on route change
  useEffect(() => {
    setOpen(false);
    setBusinessOpen(false);
    setContactOpen(false);
  }, [pathname]);

  // Close desktop dropdowns on outside click / Escape
  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setBusinessOpen(false);
        setContactOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setBusinessOpen(false);
        setContactOpen(false);
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const isActiveLink = (target: string) => {
    if (target === "/") return pathname === "/" && !activeAnchor;
    return pathname === target || pathname.startsWith(`${target}/`);
  };

  const navLinks = [
    { label: t("formations"), href: "/formations" },
    { label: t("events"), href: "/events" },
    { label: t("publications"), href: "/publications" },
  ];

  const linkClass = (active: boolean) => `site-nav-link${active ? " is-active" : ""}`;

  const businessActive =
    pathname.startsWith("/services") || pathname === "/business-units";

  const closeMobile = () => setOpen(false);

  const mobileRow = "block border-b border-white/10 py-3.5 text-base font-semibold text-white/90 transition hover:text-white";

  return (
    <>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
        <div className="site-header-inner">
          <Link href="/" className="site-logo" onClick={closeMobile} aria-label="Strategix Africa - accueil">
            <Image src="/images/brand/strategix-logo.png" alt="Stratégix - La stratégie, c’est Stratégix" width={1034} height={286} priority />
          </Link>

          {/* Desktop nav */}
          <nav ref={navRef} className="site-nav" aria-label="Navigation principale">
            <Link
              href="/"
              aria-current={isActiveLink("/") ? "page" : undefined}
              onClick={() => setActiveAnchor("")}
              className={linkClass(isActiveLink("/"))}
            >
              {t("home")}
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={() => { setBusinessOpen((v) => !v); setContactOpen(false); }}
                aria-haspopup="menu"
                aria-expanded={businessOpen}
                aria-controls="business-unit-menu"
                className={linkClass(businessActive)}
              >
                {activeUnit ? `${t("businessUnit")} - ${activeUnit.shortName}` : t("businessUnit")}
                <Chevron open={businessOpen} />
              </button>
              {businessOpen && (
                <div id="business-unit-menu" role="menu" className="site-dropdown site-dropdown-wide">
                  <Link
                    href="/business-units"
                    role="menuitem"
                    onClick={() => setBusinessOpen(false)}
                    className="site-dropdown-item site-dropdown-all"
                  >
                    {language === "en" ? "All business units" : "Toutes les unités"}
                  </Link>
                  {businessUnits.map((unit) => (
                    <Link
                      key={unit.slug}
                      role="menuitem"
                      href={`/business-units#${unit.slug}`}
                      onClick={() => setBusinessOpen(false)}
                      className="site-dropdown-item"
                    >
                      <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-slate-200 bg-slate-100">
                        <Image src={unit.image} alt="" fill sizes="40px" className="object-cover" />
                      </span>
                      <span>{unit.name}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {navLinks.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                aria-current={isActiveLink(href) ? "page" : undefined}
                onClick={() => setActiveAnchor("")}
                className={linkClass(isActiveLink(href))}
              >
                {label}
              </Link>
            ))}

            <div className="relative">
              <button
                type="button"
                onClick={() => { setContactOpen((v) => !v); setBusinessOpen(false); }}
                aria-haspopup="menu"
                aria-expanded={contactOpen}
                aria-controls="contact-menu"
                className={linkClass(activeAnchor === "#contact")}
              >
                {t("contact")}
                <Chevron open={contactOpen} />
              </button>
              {contactOpen && (
                <div id="contact-menu" role="menu" className="site-dropdown site-dropdown-right">
                  <Link
                    href="/#contact"
                    role="menuitem"
                    onClick={() => { setContactOpen(false); setActiveAnchor("#contact"); }}
                    className="site-dropdown-item"
                  >
                    {t("contact")}
                  </Link>
                  <div className="mt-2 flex items-center justify-center gap-3 border-t border-slate-100 pt-3">
                    {socialLinks.map((social) => (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-[#061a34] transition hover:border-[#d32f3c] hover:text-[#d32f3c]"
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </nav>

          <div className="site-actions">
            <LanguageSelector />
            <Link href="/diagnostic" className="site-action-diagnostic">{t("freeDiagnostic")}</Link>
            <Link href="/connexion" className="site-action-login" aria-label={t("connection")} title={t("connection")}>
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21a8 8 0 0 0-16 0" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <span>{t("connection")}</span>
            </Link>
            <Link href="/inscription" className="site-action-primary">{t("joinUs")}</Link>
          </div>

          <button
            className="site-menu-toggle"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </header>

      {/* Mobile menu — rendered outside <header> so backdrop-blur doesn't break `fixed` */}
      {open && (
        <nav className="site-mobile-menu" aria-label="Menu mobile">
          <Link href="/" onClick={closeMobile} className={`${mobileRow} ${isActiveLink("/") ? "text-white" : ""}`}>
            {t("home")}
          </Link>

          <button
            type="button"
            onClick={() => setMobileBusinessOpen((v) => !v)}
            aria-expanded={mobileBusinessOpen}
            className={`${mobileRow} flex w-full items-center justify-between text-left`}
          >
            {t("businessUnit")}
            <Chevron open={mobileBusinessOpen} />
          </button>

          {mobileBusinessOpen && (
            <div className="border-b border-white/10 pb-2">
              <Link
                href="/business-units"
                onClick={closeMobile}
                className="block border-b border-white/10 py-3 pl-3 text-sm font-extrabold text-white"
              >
                {language === "en" ? "All business units" : "Toutes les unités"}
              </Link>
              {businessUnits.map((unit) => (
                <Link
                  key={unit.slug}
                  href={`/business-units#${unit.slug}`}
                  onClick={closeMobile}
                  className="flex items-center gap-3 border-b border-white/10 py-3 pl-3 text-sm font-semibold text-white/90"
                >
                  <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-white/20 bg-slate-100">
                    <Image src={unit.image} alt={unit.name} fill sizes="32px" className="object-cover" />
                  </span>
                  <span>{unit.name}</span>
                </Link>
              ))}
            </div>
          )}

          {navLinks.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              onClick={closeMobile}
              className={`${mobileRow} ${isActiveLink(href) ? "text-white" : ""}`}
            >
              {label}
            </Link>
          ))}

          <button
            type="button"
            onClick={() => setMobileContactOpen((v) => !v)}
            aria-expanded={mobileContactOpen}
            className={`${mobileRow} flex w-full items-center justify-between text-left`}
          >
            {t("contact")}
            <Chevron open={mobileContactOpen} />
          </button>

          {mobileContactOpen && (
            <div className="border-b border-white/10 pb-4">
              <Link href="/#contact" onClick={closeMobile} className="block py-3 pl-3 text-sm font-semibold text-white/90">
                {t("contact")}
              </Link>
              <div className="flex items-center gap-3 pl-3 pt-1">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white/10"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-col gap-3">
            <LanguageSelector tone="dark" />
            <Link href="/diagnostic" onClick={closeMobile} className="rounded-md border border-white/40 px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-white/10">
              {t("freeDiagnostic")}
            </Link>
            <Link
              href="/inscription"
              onClick={closeMobile}
              className="rounded-md bg-[#d32f3c] px-4 py-3 text-center text-sm font-bold text-white"
            >
              {t("joinUs")}
            </Link>
            <Link
              href="/connexion"
              onClick={closeMobile}
              className="rounded-md border border-white/40 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-white/10"
            >
              {t("connection")}
            </Link>
          </div>
        </nav>
      )}
    </>
  );
}