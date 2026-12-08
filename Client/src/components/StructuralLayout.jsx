import React, { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import ArrowIcon from "./ArrowIcon.jsx";

const navigation = [
  { label: "About us", href: "/about" },
  { label: "What we do", href: "/services" },
  { label: "Our projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

function Brand({ footer = false }) {
  return (
    <Link className={footer ? "brand brand--footer" : "brand"} to="/" aria-label="Zowa Civil & Infrastructure home">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 36 36" fill="none">
          <path d="M5 29V8l13 11L31 8v21" />
          <path d="M11 29V18m14 11V18" />
        </svg>
      </span>
      <span className="brand-copy">
        <strong>ZOWA</strong>
        <span>CIVIL &amp; INFRASTRUCTURE</span>
      </span>
    </Link>
  );
}

function SiteHeader({ activePath }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <Brand />
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span />
        <span />
      </button>
      <nav className={menuOpen ? "main-nav main-nav--open" : "main-nav"} aria-label="Main navigation">
        {navigation.map((item) => (
          <Link
            to={item.href}
            key={item.href}
            aria-current={activePath === item.href ? "page" : undefined}
            onClick={closeMenu}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <Link className="header-cta" to="/contact">
        Let&apos;s talk <ArrowIcon diagonal />
      </Link>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main page-width">
        <Brand footer />
        <p>Building a better way forward.<br />Proudly South African.</p>
        <div className="footer-links">
          {navigation.map((item) => <Link to={item.href} key={item.href}>{item.label}</Link>)}
        </div>
        <a className="back-top" href="#top" aria-label="Back to top">
          <ArrowIcon diagonal />
        </a>
      </div>
      <div className="footer-bottom page-width">
        <span>© {new Date().getFullYear()} Zowa Civil &amp; Infrastructure</span>
        <span>Built on trust. Built to last.</span>
      </div>
    </footer>
  );
}

export default function StructuralLayout() {
  const { pathname } = useLocation();
  const pageTitles = {
    "/": "Home",
    "/about": "About us",
    "/services": "What we do",
    "/projects": "Our projects",
    "/contact": "Contact",
  };

  useEffect(() => {
    document.title = `${pageTitles[pathname] || "Page not found"} | Zowa Civil & Infrastructure`;
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div id="top" />
      <SiteHeader activePath={pathname === "/" ? null : pathname} />
      <main id="main-content"><Outlet /></main>
      <SiteFooter />
    </>
  );
}
