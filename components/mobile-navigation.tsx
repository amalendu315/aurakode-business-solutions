"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight, BookOpen, BriefcaseBusiness, Compass, Ellipsis, House,
  IndianRupee, Layers3, LayoutTemplate, MapPin, MessageCircle, Users, X,
} from "lucide-react";
import { pricingPath } from "@/lib/pricing";
import { whatsappUrl } from "@/lib/whatsapp";
import { currentNavItem } from "@/lib/navigation";
import { websiteTemplatesPath } from "@/lib/website-templates";

const tabs = [
  { href: "/", label: "Home", icon: House },
  { href: "/services", label: "Services", icon: Layers3 },
  { href: "/tools", label: "Tools", icon: Compass },
  { href: "/projects", label: "Work", icon: BriefcaseBusiness },
];

const moreLinks = [
  { href: pricingPath, label: "Pricing", icon: IndianRupee },
  { href: websiteTemplatesPath, label: "Website templates", icon: LayoutTemplate },
  { href: "/contact", label: "Start a project", icon: MessageCircle },
  { href: "/guides", label: "Business guides", icon: BookOpen },
  { href: "/locations", label: "Service areas", icon: MapPin },
  { href: "/about", label: "About AuraKode", icon: Users },
];

export function MobileNavigation({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const activeMore = moreLinks.some(({ href }) => currentNavItem(pathname, href));
  const sheet = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 600px)");
    const closeOnResize = () => {
      if (mobile.matches) return;
      sheet.current?.querySelector<HTMLDialogElement>("dialog[open]")?.close();
      sheet.current?.close();
    };
    mobile.addEventListener("change", closeOnResize);
    return () => mobile.removeEventListener("change", closeOnResize);
  }, []);

  return (
    <>
      <nav className="phone-dock" aria-label="Mobile navigation">
        {tabs.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} aria-label={label} data-tooltip={label} aria-current={currentNavItem(pathname, href)}>
            <span><Icon aria-hidden="true" size={21} strokeWidth={2} /></span>
          </Link>
        ))}
        <button type="button" aria-label="More" data-tooltip="More" data-current={activeMore || undefined} aria-haspopup="dialog" aria-controls="phone-more" onClick={() => sheet.current?.showModal()}>
          <span><Ellipsis aria-hidden="true" size={21} strokeWidth={2} /></span>
        </button>
      </nav>
      <dialog
        ref={sheet}
        id="phone-more"
        className="phone-more"
        aria-labelledby="phone-more-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) sheet.current?.close();
        }}
      >
        <div className="phone-more-body">
          <header>
            <h2 id="phone-more-title">Explore AuraKode</h2>
            <button type="button" aria-label="Close menu" onClick={() => sheet.current?.close()} autoFocus>
              <X size={21} aria-hidden="true" />
            </button>
          </header>
          <nav aria-label="More AuraKode pages">
            {moreLinks.map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href} aria-current={currentNavItem(pathname, href)} onNavigate={() => sheet.current?.close()}>
                <Icon size={20} aria-hidden="true" /> {label} <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            ))}
            <div className="phone-more-guide" onClick={(event) => {
              if (event.target instanceof Element && event.target.closest('a:not([target="_blank"])')) {
                sheet.current?.close();
              }
            }}>{children}</div>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={20} aria-hidden="true" /> WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </nav>
        </div>
      </dialog>
    </>
  );
}
