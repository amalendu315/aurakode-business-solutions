import { PageHero } from "@/components/page-hero";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main-content">
      <PageHero
        currentPage="Page not found"
        eyebrow="404"
        title="Page not found"
        description="This address may have changed. Browse AuraKode’s services or return to the homepage."
        actions={[
          { href: "/services", label: "Browse services" },
          { href: "/", label: "Go to homepage" },
        ]}
      />
    </main>
  );
}
