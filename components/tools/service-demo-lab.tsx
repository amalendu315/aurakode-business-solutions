"use client";

import { useId, useState, type ReactNode } from "react";
import Image from "next/image";
import {
  ArrowRight,
  BedDouble,
  Check,
  Globe2,
  Minus,
  Plus,
  Search,
  ShoppingBag,
} from "lucide-react";
import type { ServiceDemo } from "@/lib/service-demos";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function Options<T extends string | number>({
  label,
  choices,
  value,
  onChange,
}: {
  label: string;
  choices: readonly T[];
  value: T;
  onChange: (value: T) => void;
}) {
  const name = useId();

  return (
    <fieldset className="demo-options">
      <legend>{label}</legend>
      <div>
        {choices.map((choice) => (
          <label key={choice}>
            <input
              type="radio"
              name={name}
              checked={value === choice}
              onChange={() => onChange(choice)}
            />
            <span>{choice}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Preview({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="demo-preview">
      <div className="demo-chrome">
        <i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" />
        <span>{label}</span>
      </div>
      {children}
    </div>
  );
}

const websiteGoals = {
  "Get enquiries": {
    title: "Make room for better work.",
    nav: "Services · Past projects",
    action: "Request a quote",
    note: "A service business can show its work and give visitors a clear route to request a quote.",
  },
  "Book appointments": {
    title: "Find a time for your first visit.",
    nav: "Services · Availability",
    action: "See available times",
    note: "An appointment-led site can help visitors choose a service and find a time.",
  },
  "Show past work": {
    title: "Spaces designed around you.",
    nav: "Portfolio · About the studio",
    action: "Explore the portfolio",
    note: "A portfolio-led site can put project photography and case studies first.",
  },
};

function WebsiteDemo() {
  const [goal, setGoal] = useState<keyof typeof websiteGoals>("Get enquiries");
  const { title, nav, action, note } = websiteGoals[goal];

  return (
    <>
      <Options
        label="What should customers do first?"
        choices={["Get enquiries", "Book appointments", "Show past work"]}
        value={goal}
        onChange={setGoal}
      />
      <Preview label="Sample business website">
        <div className="demo-web">
          <Image
            src="/client-work/shiftstore-interior.webp"
            alt=""
            fill
            sizes="(max-width: 900px) 90vw, 780px"
          />
          <div className="demo-web-copy" aria-live="polite">
            <div><strong>FORM STUDIO</strong><span>{nav}</span></div>
            <p>{title}</p>
            <span className="demo-faux-button">{action} <ArrowRight size={14} aria-hidden="true" /></span>
          </div>
        </div>
      </Preview>
      <p className="demo-feedback" aria-live="polite">{note}</p>
    </>
  );
}

const products = [
  { name: "Canvas tote", price: 650 },
  { name: "Desk notebook", price: 350 },
] as const;
type Product = (typeof products)[number]["name"];

function ShopDemo() {
  const [cart, setCart] = useState<Record<Product, number>>({
    "Canvas tote": 0,
    "Desk notebook": 0,
  });
  const [delivery, setDelivery] = useState<"Delivery" | "Store pickup">("Delivery");
  const [showCheckout, setShowCheckout] = useState(false);
  const subtotal = products.reduce((sum, { name, price }) => sum + cart[name] * price, 0);
  const count = products.reduce((sum, { name }) => sum + cart[name], 0);
  const fee = subtotal > 0 && delivery === "Delivery" ? 80 : 0;

  return (
    <>
      <Options label="Fulfilment" choices={["Delivery", "Store pickup"]} value={delivery} onChange={setDelivery} />
      <Preview label="Sample store checkout">
        <div className="demo-shop">
          <div>
            <strong>Everyday Goods</strong>
            {products.map(({ name, price }) => (
              <div className="demo-shop-product" key={name}>
                <div><b>{name}</b><span>{currency.format(price)}</span></div>
                <div className="demo-stepper">
                  <button type="button" aria-label={`Remove ${name}`} disabled={cart[name] === 0} onClick={() => setCart((items) => ({ ...items, [name]: Math.max(0, items[name] - 1) }))}><Minus size={16} aria-hidden="true" /></button>
                  <span aria-label={`${cart[name]} in basket`}>{cart[name]}</span>
                  <button type="button" aria-label={`Add ${name}`} onClick={() => setCart((items) => ({ ...items, [name]: items[name] + 1 }))}><Plus size={16} aria-hidden="true" /></button>
                </div>
              </div>
            ))}
          </div>
          <div className="demo-summary" aria-live="polite">
            <ShoppingBag size={22} aria-hidden="true" />
            <b>Basket · {count} {count === 1 ? "item" : "items"}</b>
            <span>{delivery} · {currency.format(fee)}</span>
            <strong>{currency.format(subtotal + fee)}</strong>
            {count > 0 && (
              <button className="demo-action" type="button" aria-expanded={showCheckout} onClick={() => setShowCheckout((visible) => !visible)}>
                {showCheckout ? "Hide checkout" : "Preview checkout"}
              </button>
            )}
          </div>
          {count > 0 && showCheckout && (
            <p className="demo-shop-checkout" aria-live="polite">
              <b>Checkout preview</b>
              {delivery === "Delivery"
                ? "Next, the customer enters a delivery address and chooses a payment method."
                : "Next, the customer selects a pickup time and confirms their order."}
            </p>
          )}
        </div>
      </Preview>
      <p className="demo-feedback">Sample prices. Add items to compare totals and preview your checkout.</p>
    </>
  );
}

const orderSteps = [
  { name: "New order", owner: "Sales", action: "Approve order", detail: "Review the order before it moves to the warehouse." },
  { name: "Approved", owner: "Warehouse", action: "Mark as sent", detail: "The warehouse can now see which items to pack and send." },
  { name: "Dispatched", owner: "Customer support", action: "Run again", detail: "Support can confirm dispatch from the same order record." },
] as const;

function SoftwareDemo() {
  const [step, setStep] = useState(0);
  const current = orderSteps[step];

  return (
    <>
      <Preview label="Sample operations dashboard">
        <div className="demo-order">
          <div className="demo-order-head"><strong>Order #1048</strong><span>12 units · Aster Supplies</span></div>
          <ol className="demo-order-track">
            {orderSteps.map(({ name }, index) => (
              <li key={name} data-done={index < step} aria-current={index === step ? "step" : undefined}>
                {index < step && <Check size={14} aria-hidden="true" />}
                {name}
              </li>
            ))}
          </ol>
          <div className="demo-order-head">
            <div aria-live="polite"><span>Assigned to</span><strong>{current.owner}</strong></div>
            <button className="demo-action" type="button" onClick={() => setStep((index) => (index + 1) % orderSteps.length)}>{current.action} <ArrowRight size={15} aria-hidden="true" /></button>
          </div>
        </div>
      </Preview>
      <p className="demo-feedback" aria-live="polite">{current.detail}</p>
    </>
  );
}

const palettes = {
  "Warm & grounded": { theme: "warm", colours: ["#3A251F", "#FFE9D5", "#B85D43"], caption: "A warm, tactile feel for a craft-led business." },
  "Clean & modern": { theme: "modern", colours: ["#172C40", "#DDF3FF", "#4A79A6"], caption: "A crisp visual direction for a modern service brand." },
  "Fresh & organic": { theme: "organic", colours: ["#14372C", "#DFEFDA", "#578654"], caption: "An earthy direction for a brand rooted in nature." },
};

function BrandDemo() {
  const [direction, setDirection] = useState<keyof typeof palettes>("Warm & grounded");
  const { theme, colours, caption } = palettes[direction];

  return (
    <>
      <Options label="Choose a visual direction" choices={["Warm & grounded", "Clean & modern", "Fresh & organic"]} value={direction} onChange={setDirection} />
      <Preview label="Sample identity board">
        <div className="demo-brand" data-theme={theme}>
          <div className="demo-brand-mark"><b>juniper</b><span>DESIGN & OBJECTS</span></div>
          <div className="demo-brand-material">
            <div className="demo-brand-card"><b>juniper</b><span>hello@juniper.example</span></div>
            <ul className="demo-swatches" aria-label="Colour palette">
              {colours.map((colour) => (
                <li key={colour}><span style={{ backgroundColor: colour }} />{colour}</li>
              ))}
            </ul>
          </div>
        </div>
      </Preview>
      <p className="demo-feedback" aria-live="polite">{caption}</p>
    </>
  );
}

function SeoDemo() {
  const [local, setLocal] = useState(false);
  const [indexable, setIndexable] = useState(true);

  return (
    <>
      <fieldset className="demo-options">
        <legend>What should the search result show?</legend>
        <div>
          <label><input type="checkbox" checked={local} onChange={(event) => setLocal(event.target.checked)} /><span>Mention the service and city</span></label>
          <label><input type="checkbox" checked={indexable} onChange={(event) => setIndexable(event.target.checked)} /><span>Allow search engines to list this page</span></label>
        </div>
      </fieldset>
      <Preview label="Illustrative search result">
        <div className="demo-search">
          <div className="demo-search-query"><Search size={16} aria-hidden="true" /> interior designer in Siliguri</div>
          <div className="demo-search-result" aria-live="polite">
            {indexable ? (
              <>
                <span><Globe2 size={15} aria-hidden="true" /> formstudio.example</span>
                <strong>{local ? "Interior Design in Siliguri | Form Studio" : "Home | Form Studio"}</strong>
                <p>{local ? "Explore residential interior design in Siliguri, view completed projects and request a consultation." : "Welcome to Form Studio. Learn more about our work and get in touch."}</p>
              </>
            ) : (
              <p>This example asks search engines to leave the page out of their results. They need to be able to open the page to read that instruction.</p>
            )}
          </div>
        </div>
      </Preview>
      <p className="demo-feedback">Example only. Google may show a different title or description.</p>
    </>
  );
}

const rooms = { "Garden room": 3200, "Hill-view suite": 4800 };

function HotelDemo() {
  const [room, setRoom] = useState<keyof typeof rooms>("Garden room");
  const [nights, setNights] = useState(2);
  const [showEnquiry, setShowEnquiry] = useState(false);
  const stay = `${nights} ${nights === 1 ? "night" : "nights"}`;

  return (
    <>
      <Options label="Pick a room" choices={["Garden room", "Hill-view suite"]} value={room} onChange={setRoom} />
      <Options label="Nights" choices={[1, 2, 3]} value={nights} onChange={setNights} />
      <Preview label="Sample hotel booking">
        <div className="demo-hotel">
          <div className="demo-hotel-hero"><span>DARJEELING</span><strong>Cloudline Stay</strong></div>
          <div className="demo-hotel-summary">
            <div aria-live="polite"><BedDouble size={20} aria-hidden="true" /><b>{room} · {stay}</b><span>{currency.format(rooms[room] * nights)} estimated room total</span></div>
            <button className="demo-action" type="button" aria-expanded={showEnquiry} onClick={() => setShowEnquiry((visible) => !visible)}>
              {showEnquiry ? "Hide enquiry" : "Preview enquiry"}
            </button>
          </div>
          {showEnquiry && <p className="demo-hotel-enquiry" aria-live="polite">Hello, do you have a {room.toLowerCase()} available for {stay}? Please share available dates and the final rate.</p>}
        </div>
      </Preview>
      <p className="demo-feedback">Sample rates and rooms. The enquiry preview uses your current choices.</p>
    </>
  );
}

const experiences = {
  website: WebsiteDemo,
  shop: ShopDemo,
  software: SoftwareDemo,
  brand: BrandDemo,
  seo: SeoDemo,
  hotel: HotelDemo,
};

export function ServiceDemoPanel({ demo }: { demo: ServiceDemo }) {
  const Experience = experiences[demo.id];

  return (
    <div className={`demo-panel demo-panel--${demo.id}`}>
      <p className="demo-try"><strong>Try this</strong> {demo.tryThis}</p>
      <Experience />
    </div>
  );
}

