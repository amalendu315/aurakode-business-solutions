"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { whatsappUrl } from "@/lib/whatsapp";

const features = [
  {
    id: "catalog",
    label: "Product catalog",
    hint: "Browse products and send enquiries",
  },
  {
    id: "checkout",
    label: "Online checkout",
    hint: "Cart, payments and order handling",
  },
  {
    id: "booking",
    label: "Booking enquiries",
    hint: "Rooms, appointments or availability",
  },
  {
    id: "admin",
    label: "Team workspace",
    hint: "Manage content or daily operations",
  },
  {
    id: "integrations",
    label: "Connected tools",
    hint: "CRM, stock or other integrations",
  },
  {
    id: "migration",
    label: "Existing site migration",
    hint: "Content, URLs and redirects",
  },
];
const checks = [
  {
    group: "Content & trust",
    label: "Our offer and primary customer are clear",
    action:
      "Write a short description of your offer, primary customer and main call to action.",
  },
  {
    group: "Content & trust",
    label: "Core copy, logo and approved images are ready",
    action:
      "Collect approved copy, logo files and images; name an owner for missing content.",
  },
  {
    group: "Content & trust",
    label: "Our contact details and policies are accurate",
    action:
      "Review your public contact details and the policies relevant to your business.",
  },
  {
    group: "Customer journey",
    label: "Important pages work on a phone",
    action: "Check text, navigation and touch controls on a phone.",
  },
  {
    group: "Customer journey",
    label: "Our enquiry or checkout flow has been tested",
    action:
      "Test the full enquiry or purchase journey and confirm receipt at the other end.",
  },
  {
    group: "Customer journey",
    label: "Someone owns customer enquiries and follow-up",
    action:
      "Assign a person and process for responding to customer enquiries or orders.",
  },
  {
    group: "Launch essentials",
    label: "Domain, HTTPS and account access are ready",
    action: "Confirm domain access, hosting ownership and a valid HTTPS setup.",
  },
  {
    group: "Launch essentials",
    label: "Public pages have been checked for indexing",
    action:
      "Ask your developer to check indexability, canonicals and the sitemap on production.",
  },
  {
    group: "Launch essentials",
    label: "Old URLs and recovery steps are covered",
    action:
      "Review changed URLs and redirects, and record a backup and recovery plan.",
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
          <Download size={16} /> Download .txt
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
  return <BriefBuilder />;
}
function ScopePlanner() {
  const [goal, setGoal] = useState("Enquiries");
  const [pages, setPages] = useState("5–8 pages");
  const [selected, setSelected] = useState<string[]>([]);
  const [content, setContent] = useState("Some content ready");
  const commerce = selected.includes("checkout");
  const custom =
    selected.includes("admin") || selected.includes("integrations");
  const title = custom
    ? "A connected business website"
    : commerce
      ? "An e-commerce storefront"
      : selected.includes("catalog")
        ? "A searchable product catalog"
        : selected.includes("booking")
          ? "A booking enquiry website"
          : "A focused business website";
  const service = custom
    ? "/services/custom-software-west-bengal"
    : commerce
      ? "/services/ecommerce-website-siliguri"
      : "/services/website-design-siliguri";
  const deliverables = [
    "Clear page structure and mobile layouts",
    "A visible contact route and core search metadata",
    ...selected.map(
      (id) =>
        ({
          catalog: "Catalog structure, filters and product information",
          checkout: "Cart, checkout and order workflow",
          booking: "Availability or appointment enquiry flow",
          admin: "Authenticated team workspace and access roles",
          integrations: "Integration mapping and data-flow checks",
          migration: "Content inventory, URL mapping and redirect checks",
        })[id]!,
    ),
  ];
  const summary = `WEBSITE SCOPE STARTER\n\nSuggested direction: ${title}\nPrimary goal: ${goal}\nPage range: ${pages}\nContent: ${content}\n\nDiscuss these deliverables:\n${deliverables.map((item) => `- ${item}`).join("\n")}\n\nThis is a planning outline. Scope, price and timing need a project review.`;
  return (
    <div className="workbench site-shell">
      <section className="workbench-input">
        <div className="workbench-panel-head">
          <span>01 / YOUR REQUIREMENTS</span>
          <button
            type="button"
            onClick={() => {
              setGoal("Enquiries");
              setPages("5–8 pages");
              setSelected([]);
              setContent("Some content ready");
            }}
          >
            <RotateCcw size={14} /> Reset
          </button>
        </div>
        <fieldset>
          <legend>What should the website help you do?</legend>
          <div className="workbench-options">
            {[
              "Enquiries",
              "Sell products",
              "Take bookings",
              "Support operations",
            ].map((item) => (
              <label key={item}>
                <input
                  type="radio"
                  name="goal"
                  checked={goal === item}
                  onChange={() => {
                    setGoal(item);
                    const id =
                      item === "Sell products"
                        ? "checkout"
                        : item === "Take bookings"
                          ? "booking"
                          : item === "Support operations"
                            ? "admin"
                            : null;
                    if (id)
                      setSelected((prev) =>
                        prev.includes(id) ? prev : [...prev, id],
                      );
                  }}
                />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="workbench-field-row">
          <label>
            Approximate size
            <select
              value={pages}
              onChange={(event) => setPages(event.target.value)}
            >
              {["1–4 pages", "5–8 pages", "9+ pages", "Not sure yet"].map(
                (item) => (
                  <option key={item}>{item}</option>
                ),
              )}
            </select>
          </label>
          <label>
            Content readiness
            <select
              value={content}
              onChange={(event) => setContent(event.target.value)}
            >
              {[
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
            Choose all that apply. Your outline updates as you go.
          </p>
          <div className="workbench-feature-grid">
            {features.map((feature) => (
              <label className="workbench-feature" key={feature.id}>
                <input
                  type="checkbox"
                  checked={selected.includes(feature.id)}
                  onChange={() =>
                    setSelected((prev) =>
                      prev.includes(feature.id)
                        ? prev.filter((id) => id !== feature.id)
                        : [...prev, feature.id],
                    )
                  }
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
      <aside className="workbench-result">
        <span className="workbench-result-tag">
          <Sparkles size={14} /> YOUR STARTING SCOPE
        </span>
        <h2>{title}</h2>
        <p>
          For {goal.toLowerCase()} · {pages}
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
            ? "Include copy and asset preparation before final page design."
            : "Confirm final copy and images before agreeing on the launch schedule."}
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
          Discuss this scope <ArrowUpRight size={18} />
        </a>
        <Link className="workbench-service-link" href={service}>
          Explore the relevant service →
        </Link>
        <p className="workbench-hint">
          Planning guidance. Price and timing are agreed after review.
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
          Answer from what you have checked. “Not sure” becomes a next action.
        </p>
        {["Content & trust", "Customer journey", "Launch essentials"].map(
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
      <aside className="workbench-result">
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
          This uses your answers. It does not scan a URL or measure SEO,
          security or performance.
        </p>
      </aside>
    </div>
  );
}
function BriefBuilder() {
  const empty = {
    business: "",
    audience: "",
    goal: "",
    needs: "",
    existing: "",
    timing: "",
  };
  const [form, setForm] = useState(empty);
  const fields = [
    {
      key: "business",
      label: "What does your business do?",
      placeholder: "e.g. We supply construction equipment parts",
    },
    {
      key: "audience",
      label: "Who are your customers?",
      placeholder: "e.g. Contractors and parts buyers across India",
    },
    {
      key: "goal",
      label: "What should this project improve?",
      placeholder: "e.g. Help buyers find parts and send detailed enquiries",
    },
    {
      key: "needs",
      label: "Which features or services do you need?",
      placeholder: "e.g. Searchable catalog, branding, enquiry form",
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
          Every field is optional. No personal contact details needed. Entries
          stay in this page until you copy, download or open WhatsApp. Reloading
          clears them.
        </p>
        <div className="brief-fields">
          {fields.map((field) => (
            <label key={field.key}>
              {field.label}
              <textarea
                maxLength={600}
                rows={field.key === "goal" || field.key === "needs" ? 3 : 2}
                value={form[field.key]}
                placeholder={field.placeholder}
                onChange={(event) =>
                  setForm((prev) => ({
                    ...prev,
                    [field.key]: event.target.value,
                  }))
                }
              />
            </label>
          ))}
        </div>
      </section>
      <aside className="workbench-result brief-result">
        <span className="workbench-result-tag">YOUR PROJECT, IN FOCUS</span>
        <h2>A brief worth starting with.</h2>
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
