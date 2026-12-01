"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Gauge, Layers, ShieldCheck, Zap } from "lucide-react";

interface AnimatedMetric {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  icon: "speed" | "code" | "verticals" | "uptime";
}

const METRICS: AnimatedMetric[] = [
  {
    target: 1.1,
    decimals: 1,
    prefix: "< ",
    suffix: "s",
    label: "Target Page Load Speed",
    icon: "speed",
  },
  {
    target: 100,
    suffix: "%",
    label: "Custom Coded Architecture",
    icon: "code",
  },
  {
    target: 6,
    suffix: "+",
    label: "North Bengal Verticals",
    icon: "verticals",
  },
  {
    target: 99.9,
    decimals: 1,
    suffix: "%",
    label: "Production VPS Uptime",
    icon: "uptime",
  },
];

function MetricIcon({ type }: { type: AnimatedMetric["icon"] }) {
  if (type === "speed") return <Zap size={18} aria-hidden="true" />;
  if (type === "code") return <ShieldCheck size={18} aria-hidden="true" />;
  if (type === "verticals") return <Layers size={18} aria-hidden="true" />;
  return <Gauge size={18} aria-hidden="true" />;
}

export function AnimatedStatsBar() {
  const ref = useRef<HTMLElement | null>(null);
  const [started, setStarted] = useState(false);
  const [values, setValues] = useState<number[]>(() => METRICS.map(() => 0));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) {
      setValues(METRICS.map((m) => m.target));
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const duration = 1400;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      // Smooth easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValues(METRICS.map((m) => m.target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setValues(METRICS.map((m) => m.target));
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [started]);

  return (
    <section
      ref={ref}
      className="ak-stats-strip"
      aria-label="AuraKode engineering metrics"
    >
      <div className="ak-container ak-stats-grid">
        {METRICS.map((item, idx) => {
          const val = values[idx];
          const formatted = item.decimals
            ? val.toFixed(item.decimals)
            : Math.round(val).toString();
          return (
            <div className="ak-stat-item" key={item.label}>
              <div className="ak-stat-icon">
                <MetricIcon type={item.icon} />
              </div>
              <div>
                <strong>
                  {item.prefix ?? ""}
                  {formatted}
                  {item.suffix ?? ""}
                </strong>
                <span>{item.label}</span>
              </div>
            </div>
          );
        })}

        <Link className="ak-stat-cta" href="/contact">
          Book Free Audit <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
