"use client";

import { MessagesSquare, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import type { ServicePage } from "@/lib/service-pages";
import { whatsappUrl } from "@/lib/whatsapp";
import styles from "./site-guide.module.css";

type GuideLink = { label: string; href: string; newTab?: boolean };
type Answer = { question: string; reply: string; links: GuideLink[] };
type GuideView =
  | { screen: "home" }
  | { screen: "services" }
  | { screen: "answer"; answer: Answer; backTo: "home" | "services" };

const topics: Answer[] = [
  {
    question: "What does AuraKode do?",
    reply: "AuraKode is a digital studio based in Siliguri. We design websites and online stores, build custom business software, create brand identities, and help businesses get found through organic search.",
    links: [
      { label: "Explore all services", href: "/services" },
      { label: "Meet the team", href: "/about" },
    ],
  },
  {
    question: "Can I see examples of your work?",
    reply: "You can explore a searchable B2B parts catalog, an online parts lookup, and an e-commerce storefront. Each case study explains what the project needed and how it was built.",
    links: [
      { label: "ConEquiparts", href: "/projects/conequiparts" },
      { label: "Online Parts", href: "/projects/online-parts" },
      { label: "Shift.Store", href: "/projects/shift-store" },
    ],
  },
  {
    question: "How do pricing and timelines work?",
    reply: "Pricing and timelines depend on what you need, such as the number of pages, content, and integrations. Share a short brief so the team can confirm scope, timing, and pricing before work begins.",
    links: [
      { label: "Plan your website scope", href: "/tools/website-scope-planner" },
      { label: "Ask for an estimate", href: "/contact" },
    ],
  },
  {
    question: "Where do you work?",
    reply: "We’re based in Siliguri, West Bengal, and work with businesses across North Bengal, India, and internationally. The team can meet and deliver the project remotely.",
    links: [{ label: "See service areas", href: "/locations" }],
  },
  {
    question: "Can I plan a project before getting in touch?",
    reply: "Yes. Use the free planning tools to define your website scope, check launch readiness, or create a project brief. The guides cover website costs, SEO, and other common decisions.",
    links: [
      { label: "Open the planning tools", href: "/tools" },
      { label: "Read the guides", href: "/guides" },
    ],
  },
  {
    question: "How do I talk to the team?",
    reply: "Tell us what you want to build or improve. A few sentences and a link to your current website, if you have one, are enough to get started.",
    links: [
      {
        label: "Message the team on WhatsApp",
        href: whatsappUrl(),
        newTab: true,
      },
      { label: "See contact options", href: "/contact" },
    ],
  },
];

const serviceQuestion = "Which service fits my project?";

export function SiteGuide({
  services,
}: {
  services: Pick<ServicePage, "slug" | "name" | "summary">[];
}) {
  const id = useId();
  const [view, setView] = useState<GuideView>({ screen: "home" });
  const dialog = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const reply = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (dialog.current?.open) {
      reply.current?.focus({ preventScroll: true });
      body.current?.scrollTo({ top: 0 });
    }
  }, [view]);

  return (
    <>
      <button
        className={styles.launcher}
        type="button"
        aria-label="Open the AuraKode site guide"
        aria-haspopup="dialog"
        aria-controls={id}
        data-tooltip="Site guide"
        onClick={() => {
          dialog.current?.showModal();
          reply.current?.focus({ preventScroll: true });
        }}
      >
        <MessagesSquare size={17} aria-hidden="true" />
        <span>Guide</span>
      </button>

      <dialog
        className={styles.dialog}
        id={id}
        ref={dialog}
        aria-labelledby={`${id}-title`}
      >
        <div className={styles.panel}>
          <header className={styles.header}>
            <div className={styles.icon}>
              <MessagesSquare size={20} aria-hidden="true" />
            </div>
            <div>
              <h2 id={`${id}-title`}>AuraKode site guide</h2>
              <p>Quick answers about AuraKode</p>
            </div>
            <button
              className={styles.close}
              type="button"
              aria-label="Close site guide"
              onClick={() => dialog.current?.close()}
            >
              <X size={21} aria-hidden="true" />
            </button>
          </header>

          <div className={styles.body} ref={body}>
            {view.screen !== "home" && (
              <p className={styles.question}>
                {view.screen === "services"
                  ? serviceQuestion
                  : view.answer.question}
              </p>
            )}

            <div className={styles.reply}>
              <h3 ref={reply} tabIndex={-1} aria-describedby="aura-guide-reply">
                {view.screen === "home" && "Hi! What would you like to know?"}
                {view.screen === "services" && "Choose what you’re working on"}
                {view.screen === "answer" && "Here’s what to know"}
              </h3>
              <p id="aura-guide-reply">
                {view.screen === "home" &&
                  "Pick a question about our services, past work, or getting started."}
                {view.screen === "services" &&
                  "Select a service for a quick overview and a link to the details."}
                {view.screen === "answer" && view.answer.reply}
              </p>
            </div>

            {view.screen === "home" && (
              <div className={styles.choices}>
                <button
                  type="button"
                  onClick={() => setView({ screen: "services" })}
                >
                  {serviceQuestion}
                </button>
                {topics.map((answer) => (
                  <button
                    key={answer.question}
                    type="button"
                    onClick={() =>
                      setView({ screen: "answer", answer, backTo: "home" })
                    }
                  >
                    {answer.question}
                  </button>
                ))}
              </div>
            )}

            {view.screen === "services" && (
              <div className={styles.choices}>
                {services.map((service) => (
                  <button
                    key={service.slug}
                    type="button"
                    onClick={() =>
                      setView({
                        screen: "answer",
                        backTo: "services",
                        answer: {
                          question: service.name,
                          reply: service.summary,
                          links: [
                            {
                              label: "Read service details",
                              href: `/services/${service.slug}`,
                            },
                            { label: "Compare all services", href: "/services" },
                          ],
                        },
                      })
                    }
                  >
                    {service.name}
                  </button>
                ))}
              </div>
            )}

            {view.screen === "answer" && (
              <div className={styles.choices}>
                {view.answer.links.map(({ href, label, newTab }) => (
                  <Link
                    key={href}
                    href={href}
                    target={newTab ? "_blank" : undefined}
                    rel={newTab ? "noopener noreferrer" : undefined}
                    onClick={newTab ? undefined : () => dialog.current?.close()}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {view.screen !== "home" && (
            <div className={styles.footer}>
              {view.screen === "answer" && view.backTo === "services" && (
                <button
                  type="button"
                  onClick={() => setView({ screen: "services" })}
                >
                  Back to services
                </button>
              )}
              <button type="button" onClick={() => setView({ screen: "home" })}>
                All questions
              </button>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
