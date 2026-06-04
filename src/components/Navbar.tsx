"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const navLinks = [
  { href: "/ireland", label: "目的地" },
  { href: "/inspiration", label: "旅行灵感" },
  { href: "/golf", label: "高尔夫" },
  { href: "/trust", label: "关于我们" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-shadow duration-300 glass-nav ${
        scrolled ? "shadow-green-sm" : ""
      }`}
    >
      <div className="container-site flex items-center justify-between h-16 md:h-18">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span
            className="material-symbols-outlined text-2xl"
            style={{ color: "var(--color-primary)", fontVariationSettings: "'FILL' 1, 'wght' 600" }}
          >
            local_activity
          </span>
          <span
            className="text-xl font-bold tracking-tight"
            style={{ fontFamily: "var(--font-serif)", color: "var(--color-primary)" }}
          >
            Eire Elite
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium transition-colors hover:text-[var(--color-primary)]"
              style={{ color: "var(--color-on-surface-variant)" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/planner"
            className="px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 hover:scale-[1.02]"
            style={{
              background: "var(--color-primary)",
              color: "var(--color-on-primary)",
            }}
          >
            定制我的行程
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-lg"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="菜单"
        >
          <span
            className="material-symbols-outlined"
            style={{ color: "var(--color-primary)" }}
          >
            {mobileOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className="md:hidden border-t px-4 py-4 flex flex-col gap-1"
          style={{
            background: "rgba(255,255,255,0.97)",
            borderColor: "var(--color-outline-variant)",
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-3 px-2 text-base font-medium rounded-lg hover:bg-[var(--color-surface-container-low)] transition-colors"
              style={{ color: "var(--color-on-surface)" }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/planner"
            onClick={() => setMobileOpen(false)}
            className="mt-2 py-3 text-center rounded-full text-sm font-semibold"
            style={{
              background: "var(--color-primary)",
              color: "var(--color-on-primary)",
            }}
          >
            定制我的行程
          </Link>
        </div>
      )}
    </header>
  );
}
