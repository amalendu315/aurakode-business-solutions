// import {
//   AgencyHomeCompact,
// } from "@/components/agency-home-compact";
import { AgencyHomeCompact } from "@/components/AgencyHomeCompact";
import { PricingSummary } from "@/components/pricing";
import { buildMetadata } from "@/lib/seo";
import { homeQuestions } from "@/lib/home-faqs";
import "./compact.css";

export const metadata = buildMetadata({
  title: "Web Design Company in Siliguri | AuraKode",
  description:
    "AuraKode is a web design company in Siliguri. We build business websites, online stores, and custom software, with organic SEO across India.",
  path: "/",
});

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeQuestions.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <AgencyHomeCompact pricing={<PricingSummary />} />
    </>
  );
}
