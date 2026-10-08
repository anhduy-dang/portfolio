"use client";

import { useEffect, useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";

const links = [
  { href: "#gioi-thieu", label: "Giới thiệu" },
  { href: "#kinh-nghiem", label: "Kinh nghiệm" },
  { href: "#vi-tri", label: "Vị trí tuyển dụng" },
  { href: "#lien-he", label: "Liên hệ" },
];

export default function Navbar({ logoSrc, name }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <div className="container nav__inner">
        <a href="#top" className="nav__brand" onClick={() => setOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} alt={`Logo ${name}`} width={36} height={36} />
          <span>{name}</span>
        </a>

        <div className="nav__actions">
          <nav className={`nav__links ${open ? "is-open" : ""}`}>
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
          </nav>

          <ThemeToggle />

          <button
            className="nav__toggle"
            aria-label={open ? "Đóng menu" : "Mở menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
