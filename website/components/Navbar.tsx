"use client";

import Link from "next/link";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <nav
      className="sticky top-0 z-50 flex items-center justify-between px-10 h-16"
      style={{
        background: "var(--navy)",
        borderBottom: "2px solid var(--gold)",
      }}
    >
      {/* Logo */}
      <span
        className="font-playfair text-xl font-semibold tracking-wide text-white"
      >
        Meet{" "}
        <span style={{ color: "var(--gold-light)" }}>Patel</span>
      </span>

      {/* Links */}
      <div className="flex gap-7">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="text-[#CBD5E1] text-xs uppercase tracking-widest font-normal hover:text-[#E8C97A] transition-colors"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
