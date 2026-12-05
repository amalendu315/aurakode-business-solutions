# AuraKode service catalogue for Meta

`aurakode-meta-services-feed.csv` follows Meta's **Appointments (Services)** CSV sample, including its exact column names. It contains 14 services: 10 with starting prices and 4 with custom quotes. Starting prices use Meta's `MINIMUM` price type. Custom quotes use `VARIES` and leave the price blank. Unknown service durations are `VARIES` without a made-up time.

## Sources and checks (5 December 2026)

- Service names, descriptions and prices: local website `lib/pricing.ts` and `app/pricing/page.tsx`; local `public/downloads/aurakode-business-services-brochure.pdf` corroborates the main prices and package terms.
- Service pages: local `lib/service-pages.ts`. The live website, contact page, website service page, branding service page and SEO service page responded successfully.
- The three image URLs used in the feed responded successfully as JPEGs on `aurakode.in`. Blank image cells mean that no matching public JPEG/GIF/PNG URL was verified for that entry.
- The local pricing page is not published yet: `https://aurakode.in/pricing` and the brochure download path returned 404. The local site is the pricing authority for this file at the owner's request.
- Meta's service feed sample: https://developers.facebook.com/resources/fbe_services_feed.csv
- Meta's supported service fields: https://developers.facebook.com/docs/facebook-business-extension/fbe/reference/

## Import and platform limits

This is an **appointments/service vertical** feed, not a retail product feed. If your Commerce Manager account offers an Appointments or Services catalogue or a partner integration for that vertical, upload the CSV there and review Meta's diagnostics. The normal ecommerce product feed requires retail fields such as product availability and a product image; inserting these project services into a retail Shop may be rejected or misrepresent them. Meta's service feed documentation describes partner/Meta Business Extension onboarding, so a self-service upload option is not guaranteed for every account.

The service format requires a URL where a customer can book a service. AuraKode's current URLs lead to service information or a contact/enquiry page, not a timed booking checkout. Confirm that Meta accepts an enquiry flow for the service vertical before using this feed. For WhatsApp Business, a catalogue can be managed in the app or connected through Commerce Manager where available, but visibility and approval are subject to Meta's commerce policies. Meta Business Suite is the business-management entry point; Commerce Manager handles catalogue data. A service feed will not restore lost leads or automatically populate Instagram profile services.

For WhatsApp Business app entry, use these same names and descriptions manually. Show the starting price as such where the app allows, and leave custom-quote prices unset if offered. Review monthly fees and package scope with the customer before sending a final quote.
