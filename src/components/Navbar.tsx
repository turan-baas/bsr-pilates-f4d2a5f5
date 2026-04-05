"use client";

import { useState, useEffect } from "react";

const links = [
  { href: "#anasayfa", label: "Ana Sayfa" },
  { href: "#hakkimizda", label: "Hakkımızda" },
  { href: "#hizmetler", label: "Hizmetler" },
  { href: "#yorumlar", label: "Yorumlar" },
  { href: "#iletisim", label: "İletişim" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/90 backdrop-blur-xl shadow-sm"
            : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <a
            href="#anasayfa"
            className="font-[family-name:var(--font-heading)] text-xl font-bold tracking-tight"
          >
            <span className="text-[var(--color-accent)]">BSR</span>{" "}
            <span className={scrolled ? "text-[var(--color-primary)]" : "text-white"}>
              Pilates
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`nav-link text-[0.8rem] font-medium uppercase tracking-[0.15em] transition-colors ${
                  scrolled
                    ? "text-[var(--color-primary)]"
                    : "text-white/90 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#iletisim"
              className="rounded-full bg-[var(--color-accent)] px-6 py-2.5 text-[0.8rem] font-medium uppercase tracking-[0.12em] text-white transition-all duration-300 hover:scale-[1.03] hover:shadow-lg"
            >
              İletişim
            </a>
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="relative z-50 flex h-8 w-8 flex-col items-center justify-center gap-1.5 md:hidden"
            aria-label="Menü"
          >
            <span
              className={`block h-[2px] w-6 transition-all duration-300 ${
                mobileOpen
                  ? "translate-y-[5px] rotate-45 bg-white"
                  : scrolled
                  ? "bg-[var(--color-primary)]"
                  : "bg-white"
              }`}
            />
            <span
              className={`block h-[2px] w-6 transition-all duration-300 ${
                mobileOpen
                  ? "opacity-0"
                  : scrolled
                  ? "bg-[var(--color-primary)]"
                  : "bg-white"
              }`}
            />
            <span
              className={`block h-[2px] w-6 transition-all duration-300 ${
                mobileOpen
                  ? "-translate-y-[5px] -rotate-45 bg-white"
                  : scrolled
                  ? "bg-[var(--color-primary)]"
                  : "bg-white"
              }`}
            />
          </button>
        </nav>
      </header>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[var(--color-primary)]/95 backdrop-blur-md">
          {links.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`stagger-${i + 1} mb-8 text-2xl font-medium uppercase tracking-[0.15em] text-white/90 transition-colors hover:text-[var(--color-accent)]`}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
