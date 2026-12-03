"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { websiteCostGuide } from "@/lib/project-recommendations";
import { whatsappUrl } from "@/lib/whatsapp";
import { briefPresets } from "@/lib/tools";

const features = [
  {
    id: "catalog",
    label: "Product list",
    hint: "Let customers browse before contacting you",
    deliverable: "A product list with photos, details and a way to ask about items",
  },
  {
    id: "checkout",
    label: "Cart and online payment",
    hint: "Let customers place and pay for an order",
    deliverable: "A shopping cart, payment options and order confirmation",
  },
  {
    id: "booking",
    label: "Booking requests",
    hint: "Let customers ask for an appointment or room",
    deliverable: "A way to request an appointment or room and share preferred dates",
  },
  {
    id: "admin",
    label: "Private area for your team",
    hint: "Give staff one place to keep work up to date",
    deliverable: "A private workspace with the right access for each team member",
  },
  {
    id: "integrations",
    label: "Connect to software you already use",
    hint: "Share information with stock, billing or customer tools",
    deliverable: "A plan for sharing information with your existing tools",
  },
  {
    id: "migration",
    label: "Replace an existing website",
    hint: "Keep important content and working links",
    deliverable: "A list of pages to keep and old links to send to their new addresses",
  },
] as const;
type Feature = typeof features[number]["id"];

const websiteGoals = [
  { label: "Get calls or messages", feature: null },
  { label: "Sell products", feature: "checkout" },
  { label: "Take bookings", feature: "booking" },
  { label: "Help my team manage work", feature: "admin" },
] as const satisfies readonly { label: string; feature: Feature | null }[];

const checks = [
  {
    group: "Content & trust",
    label: "The site says what we do and who we help",
    action:
      "Write one sentence about what you sell and who it helps. Make the next step easy to find.",
  },
  {
    group: "Content & trust",
    label: "Our text, logo and photos are ready",
    action:
      "Gather the final text, logo and photos. Decide who will provide anything missing.",
  },
  {
    group: "Content & trust",
    label: "Our contact details and policies are accurate",
    action:
      "Review your public contact details and the policies relevant to your business.",
  },
  {
    group: "Using the site",
    label: "Important pages work on a phone",
    action: "Check text, navigation and touch controls on a phone.",
  },
  {
    group: "Using the site",
    label: "We’ve tested sending a message, booking or placing an order",
    action:
      "Try the main action as a customer and check that you receive the message, booking or order.",
  },
  {
    group: "Using the site",
    label: "Someone owns customer enquiries and follow-up",
    action:
      "Assign a person and process for responding to customer enquiries or orders.",
  },
  {
    group: "Launch essentials",
    label: "We can access our website accounts and the site opens securely",
    action: "Check who owns the website address and hosting account, and open the site over HTTPS.",
  },
  {
    group: "Launch essentials",
    label: "Google can find the pages we want customers to see",
    action:
      "Ask your developer to check your main pages in Google Search Console.",
  },
  {
    group: "Launch essentials",
    label: "Old links still work and we have a backup",
    action:
      "If replacing a site, test important old links and make sure you can restore a backup.",
  },
];
function ExportActions({ text, filename }: { text: string; filename: string }) {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Copied to clipboard.");
    } catch {
      setStatus("Copy unavailable. Use Download instead.");
    }
  }
  function download() {
    const url = URL.createObjectURL(
      new Blob([text], { type: "text/plain;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
    setStatus("Download prepared.");
  }
  return (
    <>
      <div className="workbench-export">
        <button type="button" onClick={copy}>
          <Copy size={16} /> Copy
        </button>
        <button type="button" onClick={download}>
          <Download size={16} /> Download
        </button>
      </div>
      <p className="workbench-status" role="status">
        {status}
      </p>
    </>
  );
}
export function PlanningWorkbench({ slug }: { slug: string }) {
  if (slug === "website-scope-planner") return <ScopePlanner />;
  if (slug === "website-launch-checklist") return <ReadinessCheck />;
  return (
    <Suspense fallback={<BriefBuilder />}>
      <BriefWithPreset />
    </Suspense>
  );
}
function ResultLink({ children }: { children: string }) {
  return <a className="workbench-jump" href="#your-result">{children} <ArrowDown size={16} aria-hidden="true" /></a>;
}

function ScopePlanner() {
  const [goal, setGoal] = useState<(typeof websiteGoals)[number]>(websiteGoals[0]);
  const [pages, setPages] = useState("Not sure yet");
  const [overrides, setOverrides] = useState<Partial<Record<Feature, boolean>>>({});
  const [content, setContent] = useState("Not sure yet");
  const selected = features.filter(({ id }) => overrides[id] ?? (id === goal.feature));
  const primary = selected.find(({ id }) => id === goal.feature) ?? selected[0];
  const commerce = primary?.id === "checkout" || primary?.id === "catalog";
  const custom = primary?.id === "admin" || primary?.id === "integrations";
  const title = {
    catalog: "A website that shows your products",
    checkout: "An online shop",
    booking: "A website that takes booking requests",
    admin: "A private workspace for your team",
    integrations: "A website that connects to your current tools",
    migration: "A replacement for your existing website",
  }[primary?.id ?? "migration"];
  const suggestedSite = primary ? title : "A simple business website";
  const service = custom
    ? "/services/custom-software-west-bengal"
    : commerce
      ? "/services/ecommerce-website-siliguri"
      : "/services/website-design-siliguri";
  const deliverables = [
    "A site that’s easy to read and use on a phone",
    "A clear way to contact you and page titles that explain what you do",
    ...selected.map((feature) => feature.deliverable),
  ];
  const summary = `WEBSITE SCOPE STARTER\n\nSuggested direction: ${suggestedSite}\nPrimary goal: ${goal.label}\nPage range: ${pages}\nContent: ${content}\n\nDiscuss these deliverables:\n${deliverables.map((item) => `- ${item}`).join("\n")}\n\nThis is a planning outline. Scope, price and timing need a project review.`;
  return (
    <div className="workbench site-shell">
      <section className="workbench-input">
        <div className="workbench-panel-head">
          <span>01 / YOUR REQUIREMENTS</span>
          <button
            type="button"
            onClick={() => {
              setGoal(websiteGoals[0]);
              setPages("Not sure yet");
              setOverrides({});
              setContent("Not sure yet");
            }}
          >
            <RotateCcw size={14} /> Reset
          </button>
        </div>
        <ResultLink>Jump to my website plan</ResultLink>
        <fieldset>
          <legend>What should the website help you do?</legend>
          <div className="workbench-options">
            {websiteGoals.map((item) => (
              <label key={item.label}>
                <input
                  type="radio"
                  name="goal"
                  checked={goal === item}
                  onChange={() => setGoal(item)}
                />
                <span>{item.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="workbench-field-row">
          <label>
            How many pages might you need?
            <select
              value={pages}
              onChange={(event) => setPages(event.target.value)}
            >
              {["Not sure yet", "1–4 pages", "5–8 pages", "9+ pages"].map(
                (item) => (
                  <option key={item}>{item}</option>
                ),
              )}
            </select>
          </label>
          <label>
            Are your text and photos ready?
            <select
              value={content}
              onChange={(event) => setContent(event.target.value)}
            >
              {[
                "Not sure yet",
                "Ready to use",
                "Some content ready",
                "Need help with content",
              ].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
        </div>
        <fieldset>
          <legend>What needs to be included?</legend>
          <p className="workbench-hint">
            We suggest one feature when you choose a goal. Tick or untick anything to make the plan your own.
          </p>
          <div className="workbench-feature-grid">
            {features.map((feature) => (
              <label className="workbench-feature" key={feature.id}>
                <input
                  type="checkbox"
                  checked={overrides[feature.id] ?? (feature.id === goal.feature)}
                  onChange={(event) => {
                    const checked = event.target.checked;
                    setOverrides((previous) => ({ ...previous, [feature.id]: checked }));
                  }}
                />
                <span>
                  <strong>{feature.label}</strong>
                  <small>{feature.hint}</small>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </section>
      <aside className="workbench-result" id="your-result" tabIndex={-1}>
        <span className="workbench-result-tag">
          <Sparkles size={14} /> YOUR WEBSITE PLAN
        </span>
        <h2>{suggestedSite}</h2>
        <p>
          {goal.label}{pages === "Not sure yet" ? "" : ` · ${pages}`}
        </p>
        <div className="workbench-divider" />
        <h3>Build around these essentials</h3>
        <ul>
          {deliverables.map((item) => (
            <li key={item}>
              <Check size={15} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="workbench-note">
          {content === "Need help with content"
            ? "Allow time for writing and photography before the site design is final."
            : "Start by gathering the text and photos you want customers to see."}
        </div>
        <ExportActions text={summary} filename="aurakode-website-scope.txt" />
        <a
          className="workbench-primary"
          href={whatsappUrl(
            `Hi AuraKode, I'd like to discuss this scope.\n\n${summary}`,
          )}
          target="_blank"
          rel="noopener noreferrer"
        >
          Discuss this plan on WhatsApp <ArrowUpRight size={18} />
        </a>
        <Link className="workbench-service-link" href={service}>
          See how AuraKode can help →
        </Link>
        <p className="workbench-hint">
          Pricing and timing depend on what you need. <Link href={websiteCostGuide}>See example website budgets.</Link>
        </p>
      </aside>
    </div>
  );
}
function ReadinessCheck() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const ready = checks.filter((_, index) => answers[index] === "ready").length;
  const answered = Object.keys(answers).length;
  const percent = Math.round((ready / checks.length) * 100);
  const actions = checks.filter(
    (_, index) => answers[index] && answers[index] !== "ready",
  );
  const summary = `LAUNCH READINESS SELF-CHECK\n${ready} of ${checks.length} items confirmed ready. ${answered} answered.\n\nNext actions:\n${actions.map((item) => `- ${item.action}`).join("\n")}\n${answered < checks.length ? "Review the remaining unanswered items." : ""}\nSelf-reported planning checklist; no automated website audit was performed.`;
  return (
    <div className="workbench site-shell">
      <section className="workbench-input">
        <div className="workbench-panel-head">
          <span>01 / REVIEW THE ESSENTIALS</span>
          <button type="button" onClick={() => setAnswers({})}>
            <RotateCcw size={14} /> Reset
          </button>
        </div>
        <p className="workbench-hint">
          Pick “Not sure” if you haven’t checked something yet. We’ll add it to your to-do list.
        </p>
        <ResultLink>Jump to my to-do list</ResultLink>
        {["Content & trust", "Using the site", "Launch essentials"].map(
          (group) => (
            <fieldset className="readiness-group" key={group}>
              <legend>{group}</legend>
              {checks.map(
                (item, index) =>
                  item.group === group && (
                    <div
                      className="readiness-item"
                      role="radiogroup"
                      aria-label={item.label}
                      key={item.label}
                    >
                      <p>{item.label}</p>
                      <div className="readiness-answers">
                        {["Ready", "Needs work", "Not sure"].map((answer) => {
                          const value = answer === "Ready" ? "ready" : answer;
                          return (
                            <label key={answer}>
                              <input
                                type="radio"
                                name={`check-${index}`}
                                checked={answers[index] === value}
                                onChange={() =>
                                  setAnswers((prev) => ({
                                    ...prev,
                                    [index]: value,
                                  }))
                                }
                              />
                              <span>{answer}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  ),
              )}
            </fieldset>
          ),
        )}
      </section>
      <aside className="workbench-result" id="your-result" tabIndex={-1}>
        <span className="workbench-result-tag">YOUR LAUNCH SNAPSHOT</span>
        <div className="readiness-score">
          <strong>
            {ready}
            <span> / 9</span>
          </strong>
          <span>essentials confirmed</span>
        </div>
        <div
          className="readiness-bar"
          role="progressbar"
          aria-label="Essentials confirmed ready"
          aria-valuenow={ready}
          aria-valuemin={0}
          aria-valuemax={9}
        >
          <span style={{ width: `${percent}%` }} />
        </div>
        <p>{answered} of 9 questions answered</p>
        <div className="workbench-divider" />
        <h3>
          {answered === 9 && ready === 9
            ? "Ready for a final review"
            : "Your next actions"}
        </h3>
        {actions.length ? (
          <ul>
            {actions.map((item) => (
              <li key={item.label}>
                <span className="workbench-action-dot" />
                <span>{item.action}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p>
            {ready === 9
              ? "All essentials are self-confirmed. Run a final end-to-end check on the deployed site before launch."
              : "Choose your answers to build a personalised action list."}
          </p>
        )}
        {answered < 9 && (
          <p className="workbench-note">
            {9 - answered} unanswered items still need a review.
          </p>
        )}
        <ExportActions
          text={summary}
          filename="aurakode-launch-checklist.txt"
        />
        <Link className="workbench-primary" href="/contact">
          Get help with your launch <ArrowUpRight size={18} />
        </Link>
        <p className="workbench-hint">
          Your to-do list is based on your answers.
        </p>
      </aside>
    </div>
  );
}
function BriefWithPreset() {
  const goal = useSearchParams().get("goal");
  const preset = Object.entries(briefPresets).find(([id]) => id === goal)?.[1];
  return <BriefBuilder key={preset ? goal : "empty"} preset={preset} />;
}

function BriefBuilder({ preset }: { preset?: { goal: string; needs: string } }) {
  const empty = {
    business: "",
    audience: "",
    goal: "",
    needs: "",
    existing: "",
    timing: "",
  };
  const [form, setForm] = useState({ ...empty, ...preset });
  const fields = [
    {
      key: "business",
      label: "What does your business do?",
      placeholder: "e.g. We bake cakes for birthdays and events",
    },
    {
      key: "goal",
      label: "What should this project improve?",
      placeholder: "e.g. Let customers see our cakes and request a delivery date",
    },
    {
      key: "needs",
      label: "Which features or services do you need?",
      placeholder: "e.g. A cake gallery, prices and a WhatsApp button",
    },
    {
      key: "audience",
      label: "Who are your customers?",
      placeholder: "e.g. Families within 10 km of our shop",
    },
    {
      key: "existing",
      label: "What do you already have?",
      placeholder: "e.g. Website link, logo, product spreadsheet, photos",
    },
    {
      key: "timing",
      label: "Any budget, timing or other constraints?",
      placeholder: "e.g. Launch target, budget range or decisions still open",
    },
  ] as const;
  const completed = Object.values(form).filter((value) => value.trim()).length;
  const brief = `PROJECT BRIEF\nPrepared with the AuraKode Workbench\n\n${fields.map((field) => `${field.label}\n${form[field.key].trim() || "To discuss"}`).join("\n\n")}`;
  function renderField({ key, label, placeholder }: (typeof fields)[number]) {
    return (
      <label key={key}>
        {label}
        <textarea
          maxLength={600}
          rows={2}
          value={form[key]}
          placeholder={placeholder}
          onChange={(event) => {
            const value = event.target.value;
            setForm((prev) => ({ ...prev, [key]: value }));
          }}
        />
      </label>
    );
  }

  return (
    <div className="workbench site-shell">
      <section className="workbench-input">
        <div className="workbench-panel-head">
          <span>01 / THE ROUGH IDEA</span>
          <button type="button" onClick={() => setForm(empty)}>
            <RotateCcw size={14} /> Reset
          </button>
        </div>
        <p className="workbench-hint">
          Start with whatever you know. Everything is optional. Download or copy your
          summary before leaving this page.
        </p>
        <ResultLink>Jump to my summary</ResultLink>
        <div className="brief-fields">{fields.slice(0, 3).map(renderField)}</div>
        <details className="brief-extra">
          <summary>Add customer, budget or timing details</summary>
          <div className="brief-fields">{fields.slice(3).map(renderField)}</div>
        </details>
      </section>
      <aside className="workbench-result brief-result" id="your-result" tabIndex={-1}>
        <span className="workbench-result-tag">YOUR PROJECT SUMMARY</span>
        <h2>Your project at a glance.</h2>
        <p>{completed} of 6 details added · Edit as you go</p>
        <div className="brief-preview">
          {fields.map((field) => (
            <div key={field.key}>
              <span>{field.label}</span>
              <p>{form[field.key].trim() || "To discuss"}</p>
            </div>
          ))}
        </div>
        <ExportActions text={brief} filename="aurakode-project-brief.txt" />
        <a
          className="workbench-primary"
          href={whatsappUrl(
            `Hi AuraKode, I'd like to discuss this project.\n\n${brief}`,
          )}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open brief in WhatsApp <ArrowUpRight size={18} />
        </a>
        <p className="workbench-hint">
          Opens WhatsApp with your brief. Review it there before sending.
        </p>
      </aside>
    </div>
  );
}
