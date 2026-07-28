"use client";

import { useEffect, useState } from "react";
import { CloseIcon, MenuIcon, WhatsAppIcon } from "@/components/icons";
import { createWhatsAppUrl } from "@/lib/site";

const links = [
  { label: "Home", href: "#home" },
  { label: "Products", href: "#products" },
  { label: "Clothing", href: "#clothing" },
  { label: "About", href: "#about" },
  { label: "Delivery", href: "#delivery" },
  { label: "Contact", href: "#contact" },
];

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#home" aria-label="Fabulous Hajja Enterprise home">
          <span className="monogram" aria-hidden="true">
            FH
          </span>
          <span className="brand-copy">
            <strong>Fabulous Hajja</strong>
            <small>Enterprise</small>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <a
          className="button button-small header-order"
          href={createWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon width={19} height={19} />
          Order now
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      <nav
        id="mobile-navigation"
        className={`mobile-nav ${isOpen ? "is-open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!isOpen}
      >
        <div className="container mobile-nav-inner">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu} tabIndex={isOpen ? 0 : -1}>
              {link.label}
            </a>
          ))}
          <a
            className="button"
            href={createWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            tabIndex={isOpen ? 0 : -1}
          >
            <WhatsAppIcon width={20} height={20} />
            Enquire on WhatsApp
          </a>
        </div>
      </nav>
    </header>
  );
}
