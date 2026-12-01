// import { AgencyHomeCompact } from "@/components/agency-home-compact";
// import { buildMetadata } from "@/lib/seo";
// import "./compact.css";

// export const metadata = buildMetadata({
//   title: "Website Design, Business Systems & SEO Agency in Siliguri",
//   description:
//     "AuraKode builds fast Next.js websites, e-commerce catalogs, custom business systems, brand identity, and organic SEO for businesses in Siliguri, North Bengal, and across India.",
//   path: "/",
// });

// export default function Home() {
//   return <>
//     {/* <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replace(/</g, "\\u003c") }} /> */}
//     <AgencyHomeCompact />
//   </>;
// }
import {
  AgencyHomeCompact,
} from "@/components/agency-home-compact";
import { buildMetadata } from "@/lib/seo";
import { homeQuestions } from "@/lib/home-faqs";
import "./compact.css";

export const metadata = buildMetadata({
  title: "Website Design, Business Systems & SEO Agency in Siliguri",
  description:
    "AuraKode builds fast Next.js websites, e-commerce catalogs, custom business systems, brand identity, and organic SEO for businesses in Siliguri, North Bengal, and across India.",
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
      <AgencyHomeCompact />
    </>
  );
}