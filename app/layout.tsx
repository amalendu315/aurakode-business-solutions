// import type { Metadata } from "next";
// import Script from "next/script";
// import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
// import { MessageCircle } from "lucide-react";
// import { whatsappUrl } from "@/lib/whatsapp";
// import { SiteFooter, SiteHeader } from "@/components/site-shell";
// import "./globals.css";
// import "./site-shell.css";
// import "./info.css";

// const display = Plus_Jakarta_Sans({
//   subsets: ["latin"],
//   variable: "--font-display",
//   display: "swap",
// });
// const body = Inter({
//   subsets: ["latin"],
//   variable: "--font-body",
//   display: "swap",
// });
// const mono = JetBrains_Mono({
//   subsets: ["latin"],
//   variable: "--font-mono",
//   display: "swap",
// });

// export const metadata: Metadata = {
//   metadataBase: new URL("https://aurakode.in"),
//   title: "AuraKode | Branding, Websites & SEO Across India",
//   description:
//     "AuraKode helps businesses across India with distinctive branding, useful websites, business systems and search visibility. Based in Siliguri and open to international projects.",
//   keywords: [
//     "AuraKode Business Solutions",
//     "website design India",
//     "branding agency India",
//     "SEO services India",
//     "Siliguri web design",
//     "Siliguri branding agency",
//     "Google Ads Siliguri",
//     "SEO Siliguri",
//     "business systems",
//   ],
//   icons: {
//     icon: [
//       { url: "/icon.svg", type: "image/svg+xml" },
//       { url: "/favicon.ico", sizes: "any" },
//     ],
//   },
//   alternates: { canonical: "/" },
//   openGraph: {
//     title: "AuraKode | Branding, Websites & SEO Across India",
//     description:
//       "Brand identity, websites, business systems and search visibility across India. Based in Siliguri and open to international projects.",
//     url: "https://aurakode.in",
//     siteName: "AuraKode Business Solutions",
//     type: "website",
//     locale: "en_IN",
//   },
//   twitter: {
//     card: "summary_large_image",
//     title: "AuraKode | Branding, Websites & SEO Across India",
//     description: "Brand, websites and business systems that work together.",
//   },
//   robots: { index: true, follow: true },
// };

// export default function RootLayout({
//   children,
// }: Readonly<{ children: React.ReactNode }>) {
//   return (
//     <html lang="en">

//       <body className={`${display.variable} ${body.variable} ${mono.variable}`}>
//         <SiteHeader />
//         {children}
//         <SiteFooter />
//         <a className="site-whatsapp" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
//           <MessageCircle size={22} aria-hidden="true" />
//           <span>Chat on WhatsApp</span>
//         </a>
//         <Script id="google-tag-manager" strategy="afterInteractive">
//           {`
//             (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
//             new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
//             j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
//             'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
//             })(window,document,'script','dataLayer','GTM-KVBZ2BK4');
//           `}
//         </Script>
//       </body>
//     </html>
//   );
// }
import type { Metadata } from "next";
import Script from "next/script";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/whatsapp";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";
import "./site-shell.css";
import "./info.css";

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
    "Siliguri-based web development, custom business software, branding, and technical SEO studio building high-converting Next.js websites and systems for businesses across North Bengal and India.",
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
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// Inside src/app/layout.tsx (replace the jsonLd object)
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#business`,
      name: SITE_NAME,
      alternateName: "AuraKode",
      url: SITE_URL,
      logo: `${SITE_URL}/brand/aurakode-lockup.svg`, // Consider adding a PNG version too for widest rich-result support
      image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
      description:
        "Siliguri-based website design, custom business software, brand identity, and technical SEO studio serving businesses across North Bengal, India, and international clients.",
      email: "admin@aurakode.in",
      telephone: "+91 63782 81761",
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
        telephone: "+91 63782 81761",
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "AuraKode Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Website Design & Business Systems in Siliguri",
              url: `${SITE_URL}/services/website-design-siliguri`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Brand Identity & Logo Design in Siliguri",
              url: `${SITE_URL}/services/branding-siliguri`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "SEO & Google Search Visibility in Siliguri",
              url: `${SITE_URL}/services/seo-siliguri`,
            },
          },
        ],
      },
      sameAs: [
        // Add your verified Instagram, Facebook, LinkedIn, GitHub URLs here
        "https://www.instagram.com/aurakode.in?cnvx=MXhrbWY0cmV1OTBjYg==",
        "https://www.facebook.com/share/1FVuve2fFR/",
      ],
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

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <body className={`${display.variable} ${body.variable} ${mono.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <SiteHeader />
        {children}
        <SiteFooter />
        <a
          className="site-whatsapp"
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle size={22} aria-hidden="true" />
          <span>Chat on WhatsApp</span>
        </a>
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