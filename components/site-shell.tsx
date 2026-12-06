"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Mail, MapPin, Menu, MessageCircle, Moon, Phone, ShieldCheck, Sun, X } from "lucide-react";
import type { SocialLink } from "@/lib/social-links";
import { currentNavItem } from "@/lib/navigation";
import { digitalMarketingPath, paidAdsPath, socialMediaPath } from "@/lib/marketing-services";
import { pricingPath } from "@/lib/pricing";
import { PricingLinks } from "@/components/pricing";
import { themeStorageKey } from "@/lib/site-theme";
import { websiteTemplatesPath } from "@/lib/website-templates";
import { BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_HREF, whatsappUrl } from "@/lib/whatsapp";

const navigation = [
  { label: "Work", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: pricingPath },
  { label: "Locations", href: "/locations" },
  { label: "Guides", href: "/guides" },
  { label: "Tools", href: "/tools" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function toggleTheme() {
  const { dataset } = document.documentElement;
  const isDark = dataset.theme ? dataset.theme === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = isDark ? "light" : "dark";
  dataset.theme = theme;

  try {
    localStorage.setItem(themeStorageKey, theme);
  } catch {
    // The current tab can still switch modes when storage is unavailable.
  }
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    const progressBar = header?.querySelector<HTMLElement>(".site-progress");
    const update = () => {
      const scrollTop = window.scrollY;
      const available =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        available > 0 ? Math.min(1, scrollTop / available) : 0;
      if (header) {
        header.toggleAttribute(
          "data-stuck",
          scrollTop > 0 && header.getBoundingClientRect().top <= 0,
        );
      }
      progressBar?.style.setProperty("--progress", String(progress));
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
    <>
      <a className="site-skip" href="#main-content">Skip to main content</a>
      <div className="site-tools-banner">
        <Link href="/tools" onClick={() => setMenuOpen(false)}>
          <span>Not sure what your business needs?</span>
          <strong>Try our free tools <ArrowUpRight size={15} aria-hidden="true" /></strong>
        </Link>
      </div>
      <header className="site-header" ref={headerRef}>
        <div className="site-header-inner">
          <Link
            className="site-logo"
            href="/"
            onClick={() => setMenuOpen(false)}
            aria-label="AuraKode home"
            aria-current={currentNavItem(pathname, "/")}
          >
            <Image
              src="/brand/aurakode-lockup.svg"
              alt="AuraKode Business Solutions"
              width={190}
              height={45}
              loading="eager"
            />
          </Link>
          <Link className="site-phone-contact" href="/contact">
            <MessageCircle size={16} aria-hidden="true" /> Let’s talk
          </Link>
          <nav className="site-desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} aria-current={currentNavItem(pathname, item.href)}>
                {item.label}
              </Link>
            ))}
          </nav>
          <Link className="site-header-cta" href="/contact">
            Start a project
          </Link>
          <button type="button" className="site-theme-toggle" aria-label="Switch colour theme" data-tooltip="Switch theme" onClick={toggleTheme}>
            <Moon className="site-theme-moon" size={19} aria-hidden="true" />
            <Sun className="site-theme-sun" size={19} aria-hidden="true" />
          </button>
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
                aria-current={currentNavItem(pathname, item.href)}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/privacy-policy" aria-current={currentNavItem(pathname, "/privacy-policy")} onClick={() => setMenuOpen(false)}>
              Privacy policy
            </Link>
            <Link href="/terms-and-conditions" aria-current={currentNavItem(pathname, "/terms-and-conditions")} onClick={() => setMenuOpen(false)}>
              Terms &amp; conditions
            </Link>
          </nav>
        )}
      </header>
    </>
  );
}

export function SiteSideDock({ children }: { children: ReactNode }) {
  return (
    <aside className="site-side-dock" aria-label="Quick actions">
      {children}
      <a href={BUSINESS_PHONE_HREF} aria-label="Call AuraKode" data-tooltip="Call">
        <Phone size={17} aria-hidden="true" />
      </a>
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        data-tooltip="WhatsApp"
      >
        <MessageCircle size={17} aria-hidden="true" />
      </a>
      <a href="mailto:admin@aurakode.in" aria-label="Email AuraKode" data-tooltip="Email">
        <Mail size={17} aria-hidden="true" />
      </a>
      <Link href="/locations" aria-label="Service areas" data-tooltip="Service areas">
        <MapPin size={17} aria-hidden="true" />
      </Link>
    </aside>
  );
}

function SocialIcons({ profiles, dock = false }: { profiles: SocialLink[]; dock?: boolean }) {
  return profiles.map(({ label, href, icon }) => {
    const graphic = (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d={icon} fillRule="evenodd" />
      </svg>
    );

    return href ? (
      <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`AuraKode on ${label}`} data-tooltip={dock ? label : undefined}>
        {graphic}
      </a>
    ) : (
      <span key={label} className="site-social-pending" role="img" aria-label={`${label} link coming soon`} title={`${label} link coming soon`}>
        {graphic}
      </span>
    );
  });
}

export function SiteSocialDock({ profiles }: { profiles: SocialLink[] }) {
  return (
    <nav className="site-social-dock" aria-label="AuraKode social links">
      <SocialIcons profiles={profiles} dock />
    </nav>
  );
}

export function SiteFooter({ profiles }: { profiles: SocialLink[] }) {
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
            Siliguri-based web design, custom software, branding and digital marketing
            studio serving North Bengal, West Bengal, India and global clients.
          </p>
          <nav className="site-footer-socials" aria-label="AuraKode social profiles">
            <SocialIcons profiles={profiles} />
          </nav>
          <PricingLinks placement="footer" />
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
          <Link href={digitalMarketingPath}>Digital marketing services</Link>
          <Link href={socialMediaPath}>Social media marketing</Link>
          <Link href={paidAdsPath}>Meta &amp; Google Ads</Link>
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
          <Link href={websiteTemplatesPath}>Website templates</Link>
          <Link href="/guides">Business and website guides</Link>
          <Link href="/projects">All projects</Link>
          <Link href="/about">About us</Link>
          <Link href="/contact">Contact us</Link>
          <Link href="/privacy-policy">Privacy policy</Link>
          <Link href="/terms-and-conditions">Terms &amp; conditions</Link>
          <a href={BUSINESS_PHONE_HREF}>{BUSINESS_PHONE_DISPLAY}</a>
          <a href="mailto:admin@aurakode.in">admin@aurakode.in</a>
        </div>
      </div>

      <div className="site-shell site-footer-bottom">
        <span>© {new Date().getFullYear()} AuraKode Business Solutions</span>
        <Link className="site-footer-registration" href="/about#udyam-registration">
          <ShieldCheck size={15} aria-hidden="true" />
          Udyam-Registered MSME
        </Link>
        <span>
          Siliguri, West Bengal · Serving North Bengal, India &amp; Global
        </span>
      </div>
    </footer>
  );
}
