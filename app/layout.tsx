import { BUSINESS_PHONE } from "@/lib/whatsapp";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { SiteGuide } from "@/components/site-guide";
import { MobileNavigation } from "@/components/mobile-navigation";
import { SiteFooter, SiteHeader, SiteSideDock, SiteSocialDock } from "@/components/site-shell";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";
import { servicePages } from "@/lib/service-pages";
import { socialLinks } from "@/lib/social-links";
import { initializeSiteTheme } from "@/lib/site-theme";
import "./globals.css";
import "./site-shell.css";
import "./info.css";
import "./mobile.css";
import "./theme.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0a1a2d",
};

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Web Development, Custom Software & SEO Company in Siliguri | AuraKode",
    template: "%s | AuraKode",
  },
  description:
    "AuraKode builds websites, custom software, brand identities, and organic SEO campaigns for businesses in Siliguri and across India.",
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
  },
  openGraph: {
    title:
      "Web Development, Custom Software & SEO Company in Siliguri | AuraKode",
    description:
      "Fast Next.js websites, custom business software, brand identity, and local SEO for businesses in Siliguri, North Bengal, and India.",
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "AuraKode Business Solutions — Web Development, Branding & SEO in Siliguri",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Development, Custom Software & SEO in Siliguri | AuraKode",
    description:
      "Fast websites, custom business systems, branding, and organic SEO built to generate leads.",
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    googleBot: {
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#business`,
      name: SITE_NAME,
      alternateName: "AuraKode",
      url: SITE_URL,
      logo: `${SITE_URL}/brand/aurakode-icon.png`,
      image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
      description:
        "Siliguri-based website design, custom business software, brand identity, and technical SEO studio serving businesses across North Bengal, India, and international clients.",
      email: "admin@aurakode.in",
      telephone: BUSINESS_PHONE,
      priceRange: "₹₹",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Siliguri",
        addressRegion: "West Bengal",
        addressCountry: "IN",
      },
      areaServed: [
        { "@type": "City", name: "Siliguri" },
        { "@type": "City", name: "Darjeeling" },
        { "@type": "City", name: "Kalimpong" },
        { "@type": "City", name: "Gangtok" },
        { "@type": "State", name: "West Bengal" },
        { "@type": "Country", name: "India" },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: BUSINESS_PHONE,
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "AuraKode Services",
        itemListElement: servicePages.map(({ name, slug }) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            "@id": `${SITE_URL}/services/${slug}#service`,
            name,
            url: `${SITE_URL}/services/${slug}`,
          },
        })),
      },
      sameAs: socialLinks.flatMap(({ label, href }) => href && label !== "GitHub" ? [href] : []),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { "@id": `${SITE_URL}/#business` },
      inLanguage: "en-IN",
    },
  ],
};

const guideServices = servicePages.map(({ slug, name, summary }) => ({
  slug,
  name,
  summary,
}));

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initializeSiteTheme }} />
      </head>
      <body className={`${display.variable} ${body.variable} ${mono.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <SiteHeader />
        {children}
        <SiteFooter profiles={socialLinks} />
        <SiteSocialDock profiles={socialLinks} />
        <SiteSideDock>
          <SiteGuide services={guideServices} />
        </SiteSideDock>
        <MobileNavigation><SiteGuide services={guideServices} /></MobileNavigation>
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-KVBZ2BK4');
          `}
        </Script>
      </body>
    </html>
  );
}
