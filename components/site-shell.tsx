"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Menu, MessageCircle, Phone, X } from "lucide-react";
import { socialLinks } from "@/lib/social-links";
import { whatsappUrl } from "@/lib/whatsapp";

const navigation = [
  { label: "Work", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Locations", href: "/locations" },
  { label: "Guides", href: "/guides" },
  { label: "Tools", href: "/tools" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const update = () => {
      const available =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        available > 0 ? Math.min(1, window.scrollY / available) : 0;
      document
        .querySelector<HTMLElement>(".site-progress")
        ?.style.setProperty("--progress", String(progress));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <a className="site-skip" href="#main-content">
        Skip to main content
      </a>
      <div className="site-header-inner">
        <Link
          className="site-logo"
          href="/"
          onClick={() => setMenuOpen(false)}
          aria-label="AuraKode home"
        >
          <Image
            src="/brand/aurakode-lockup.svg"
            alt="AuraKode Business Solutions"
            width={190}
            height={45}
            priority
          />
        </Link>
        <nav className="site-desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link className="site-header-cta" href="/contact">
          Start a project
        </Link>
        <button
          className="site-menu-button"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="site-mobile-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <X size={22} aria-hidden="true" />
          ) : (
            <Menu size={22} aria-hidden="true" />
          )}
        </button>
      </div>
      <div className="site-progress" aria-hidden="true" />
      {menuOpen && (
        <nav
          id="site-mobile-nav"
          className="site-mobile-nav"
          aria-label="Mobile navigation"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/privacy-policy" onClick={() => setMenuOpen(false)}>
            Privacy policy
          </Link>
          <Link href="/terms-and-conditions" onClick={() => setMenuOpen(false)}>
            Terms &amp; conditions
          </Link>
        </nav>
      )}
    </header>
  );
}

export function SiteSideDock({ children }: { children: ReactNode }) {
  return (
    <aside className="site-side-dock" aria-label="Quick actions">
      {children}
      <a className="site-dock-secondary" href="tel:+916378281761" aria-label="Call AuraKode">
        <Phone size={17} aria-hidden="true" />
        <span>Call</span>
      </a>
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={17} aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
      <a className="site-dock-secondary" href="mailto:admin@aurakode.in" aria-label="Email AuraKode">
        <Mail size={17} aria-hidden="true" />
        <span>Email</span>
      </a>
      <Link className="site-dock-secondary" href="/locations" aria-label="Service areas">
        <MapPin size={17} aria-hidden="true" />
        <span>Map</span>
      </Link>
    </aside>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-shell site-footer-main">
        <div className="site-footer-brand">
          <Link href="/" aria-label="AuraKode home">
            <Image
              src="/brand/aurakode-lockup.svg"
              alt="AuraKode Business Solutions"
              width={190}
              height={45}
            />
          </Link>
          <p>
            Siliguri-based web design, custom software, branding and organic SEO
            studio serving North Bengal, West Bengal, India and global clients.
          </p>
          <nav className="site-footer-socials" aria-label="AuraKode social profiles">
            {socialLinks.map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`AuraKode on ${label}`}
                title={label}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d={icon} fillRule="evenodd" />
                </svg>
              </a>
            ))}
          </nav>
        </div>

        <div>
          <strong>Services</strong>
          <Link href="/services">All services</Link>
          <Link href="/services/website-design-siliguri">
            Website design Siliguri
          </Link>
          <Link href="/services/ecommerce-website-siliguri">
            E-commerce websites
          </Link>
          <Link href="/services/custom-software-west-bengal">
            Custom software
          </Link>
          <Link href="/services/seo-siliguri">SEO &amp; Google ranking</Link>
          <Link href="/services/branding-siliguri">
            Brand &amp; logo design
          </Link>
          <Link href="/services/hotel-homestay-website-darjeeling-sikkim">
            Hotel &amp; homestay sites
          </Link>
        </div>

        <div>
          <strong>Locations</strong>
          <Link href="/locations">All service areas</Link>
          <Link href="/locations/darjeeling-kalimpong">
            Darjeeling &amp; Kalimpong
          </Link>
          <Link href="/locations/gangtok-sikkim">Gangtok &amp; Sikkim</Link>
          <Link href="/locations/kolkata-west-bengal">
            Kolkata &amp; South Bengal
          </Link>
          <Link href="/locations/jalpaiguri-cooch-behar">
            Jalpaiguri &amp; Dooars
          </Link>
        </div>

        <div>
          <strong>Company</strong>
          <Link href="/tools">Free planning tools</Link>
          <Link href="/projects">All projects</Link>
          <Link href="/about">About us</Link>
          <Link href="/contact">Contact us</Link>
          <Link href="/privacy-policy">Privacy policy</Link>
          <Link href="/terms-and-conditions">Terms &amp; conditions</Link>
          <a href="tel:+916378281761">+91 63782 81761</a>
          <a href="mailto:admin@aurakode.in">admin@aurakode.in</a>
        </div>
      </div>

      <div className="site-shell site-footer-bottom">
        <span>© {new Date().getFullYear()} AuraKode Business Solutions</span>
        <span>
          Siliguri, West Bengal · Serving North Bengal, India &amp; Global
        </span>
      </div>
    </footer>
  );
}
