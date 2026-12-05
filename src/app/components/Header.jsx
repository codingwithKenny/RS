
"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="relative z-50 border-b border-[#E8E5DE] bg-[#FAF8F5]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">

        {/* LOGO */}
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="font-serif text-2xl font-semibold tracking-tight text-[#0B1F3A]"
        >
          RS<span className="text-[#C2A15C]">.</span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-9 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`text-[11px] font-medium transition hover:text-[#8B6B2E] ${
                pathname === item.href
                  ? "text-[#8B6B2E]"
                  : "text-[#51606E]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* LET'S TALK BUTTON */}
        <Link
          href="/contact"
          className="hidden border border-[#0B1F3A] px-5 py-3 text-[10px] font-medium uppercase tracking-[0.12em] text-[#0B1F3A] transition hover:bg-[#0B1F3A] hover:text-white sm:block"
        >
          Let's talk
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center border border-[#DDE2E6] text-lg text-[#0B1F3A] md:hidden"
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      {menuOpen && (
        <nav className="border-t border-[#E8E5DE] bg-[#FAF8F5] px-6 py-5 md:hidden">
          <div className="flex flex-col gap-5">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`text-sm transition hover:text-[#8B6B2E] ${
                  pathname === item.href
                    ? "text-[#8B6B2E]"
                    : "text-[#51606E]"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 w-fit border-b border-[#C2A15C] pb-2 text-xs font-medium text-[#0B1F3A]"
            >
              Let's talk ↗
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
