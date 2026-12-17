"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { APPLY_PATH } from "@/lib/content";

const links = [
  { href: "/#benefits", label: "Media pass" },
  { href: "/#credentials", label: "Accreditation" },
  { href: "/#media-kit", label: "Media kit" },
  { href: "/#faq", label: "FAQ" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={solid || open ? "site-header is-solid" : "site-header"}>
      <div className="header-bar">
        <Link href="/" className="logo">
          <img src="/logos/ethconf-logo.svg" alt="ETHConf" width={175} height={64} />
        </Link>
        <nav id="site-nav" className={open ? "site-nav is-open" : "site-nav"} aria-label="Primary">
          <p className="nav-date">June 14–15, 2027 · Javits Center, NYC</p>
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="nav-link" onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
        </nav>
        {/* Mockup links to /apply. Production links to https://ethconf.com/apply/media. */}
        <Link
          href={APPLY_PATH}
          className="btn btn-primary btn-nav header-cta"
          aria-current={pathname === "/apply" ? "page" : undefined}
        >
          <span className="nav-cta-full">Apply as media</span>
          <span className="nav-cta-short">Apply</span>
        </Link>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">Toggle menu</span>
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
