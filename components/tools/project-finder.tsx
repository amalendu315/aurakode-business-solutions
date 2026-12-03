"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronRight, CircleHelp, Play } from "lucide-react";
import { serviceDemoIcons } from "./service-demo-icons";
import { serviceDemos, type ServiceDemo } from "@/lib/service-demos";
import { recommendationHref, recommendations } from "@/lib/project-recommendations";

const startingPoints = [
  { situation: "I rely on referrals or social media", goal: "website" },
  { situation: "I have a website, but people struggle to find me", goal: "seo" },
  { situation: "Customers message me to order products", goal: "shop" },
  { situation: "Guests keep asking about rooms and prices", goal: "hotel" },
  { situation: "My team tracks work in chats or spreadsheets", goal: "software" },
  { situation: "My business looks different everywhere", goal: "brand" },
] as const satisfies readonly { situation: string; goal: ServiceDemo["id"] }[];

export function ProjectFinder() {
  const [selected, setSelected] = useState<ServiceDemo | null>(null);
  const [choosing, setChoosing] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const selectedButton = useRef<HTMLButtonElement>(null);
  const recommendation = selected && recommendations[selected.id];

  useEffect(() => {
    if (!selected && !choosing) return;
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "nearest" });
  }, [selected, choosing]);

  function chooseGoal(id: ServiceDemo["id"]) {
    const demo = serviceDemos.find((item) => item.id === id);
    if (!demo) return;
    setChoosing(false);
    setSelected(demo);
    if (demo === selected) heading.current?.focus();
  }

  return (
    <section className="project-finder site-shell" id="project-finder" aria-labelledby="finder-title">
      <div className="finder-shell">
        <div className="finder-input">
          <h2 id="finder-title">What do you want to do?</h2>
          <p>Pick what you want to improve. Get a starting plan and try an example for free.</p>
          <div className="finder-goals" role="group" aria-label="Business goal">
            {serviceDemos.map((demo) => {
              const Icon = serviceDemoIcons[demo.id];
              const active = selected?.id === demo.id;

              return (
                <button
                  type="button"
                  ref={active ? selectedButton : undefined}
                  aria-pressed={active}
                  key={demo.id}
                  onClick={() => chooseGoal(demo.id)}
                >
                  <span><Icon size={23} aria-hidden="true" /></span>
                  {recommendations[demo.id].goal}
                  <ChevronRight size={15} aria-hidden="true" />
                </button>
              );
            })}
          </div>
          <button
            className="finder-help"
            type="button"
            aria-expanded={choosing}
            aria-controls="finder-starting-points"
            onClick={() => {
              setSelected(null);
              setChoosing((open) => !open);
            }}
          >
            <CircleHelp size={19} aria-hidden="true" /> I’m not sure where to start
          </button>
        </div>
        <div className="finder-result" id="finder-starting-points" hidden={!choosing}>
          {choosing && (
            <>
              <h3 ref={heading} tabIndex={-1}>What sounds most like your business?</h3>
              <div className="finder-situations" role="group" aria-label="What your business is dealing with">
                {startingPoints.map(({ situation, goal }) => (
                  <button type="button" key={goal} onClick={() => chooseGoal(goal)}>
                    {situation} <ChevronRight size={16} aria-hidden="true" />
                  </button>
                ))}
              </div>
              <Link className="finder-service" href="/contact">Talk it through with AuraKode <ChevronRight size={15} aria-hidden="true" /></Link>
            </>
          )}
        </div>
        {selected && recommendation && (
          <div className="finder-result">
            <div className="finder-result-bar">
              <span>Your suggested starting point</span>
              <button type="button" onClick={() => selectedButton.current?.focus()}>Pick another goal</button>
            </div>
            <h3 ref={heading} tabIndex={-1}>{recommendation.title}</h3>
            <p className="finder-reason">{recommendation.why}</p>
            <h4>Three things you can do now</h4>
            <ul>
              {recommendation.steps.map((step) => (
                <li key={step}><Check size={16} aria-hidden="true" />{step}</li>
              ))}
            </ul>
            <div className="finder-next">
              <Link href={recommendationHref(selected.id)}>
                {recommendation.action} <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link href={`/tools/${selected.slug}`}><Play size={16} aria-hidden="true" /> Try a sample</Link>
            </div>
            <Link className="finder-service" href={`/services/${selected.serviceSlug}`}>See how AuraKode can help <ChevronRight size={15} aria-hidden="true" /></Link>
          </div>
        )}
        {!selected && !choosing && (
          <div className="finder-empty">
            <strong>Take the next step</strong>
            <Link href="/contact">Can someone help me decide? <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link href="#project-planners">My website is almost ready. What should I check? <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        )}
      </div>
    </section>
  );
}
