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
      "Web Development & Digital Marketing in Siliguri | AuraKode",
    template: "%s | AuraKode",
  },
  description:
    "AuraKode builds websites and custom software and provides branding, local SEO, social media marketing, and paid ads for businesses in Siliguri and across India.",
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
      "Web Development & Digital Marketing in Siliguri | AuraKode",
    description:
      "Next.js websites, custom business software, brand identity, local SEO, and social media marketing in Siliguri, North Bengal, and across India.",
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
    title: "Web Development & Digital Marketing in Siliguri | AuraKode",
    description:
      "Websites, custom business systems, branding, and digital marketing for businesses in Siliguri and across India.",
    images: [DEFAULT_OG_IMAGE],
  },
  robots: { "max-image-preview": "large" },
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
