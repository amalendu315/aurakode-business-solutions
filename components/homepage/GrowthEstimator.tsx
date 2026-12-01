"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, TrendingUp } from "lucide-react";
import { estimatorIndustries } from "@/lib/home-data";

export function GrowthEstimator() {
  const [industryId, setIndustryId] = useState(estimatorIndustries[0].id);
  const [monthlyVisitors, setMonthlyVisitors] = useState(1200);
  const [months, setMonths] = useState<6 | 12>(12);

  const industry =
    estimatorIndustries.find((item) => item.id === industryId) ??
    estimatorIndustries[0];

  const projection = useMemo(() => {
    const stepCount = months;
    const targetFactor =
      months === 12
        ? industry.organicMultiplier
        : 1 + (industry.organicMultiplier - 1) * 0.55;

    const points = Array.from({ length: stepCount }, (_, idx) => {
      const progress = idx / (stepCount - 1);
      // Smooth compounding SEO curve
      const eased = Math.pow(progress, 1.35);
      const visits = Math.round(
        monthlyVisitors * (1 + (targetFactor - 1) * eased),
      );
      const leads = Math.max(
        1,
        Math.round((visits * industry.conversionRate) / 100),
      );
      return { month: idx + 1, visits, leads };
    });

    const finalPoint = points[points.length - 1];
    const estimatedMonthlyValue = finalPoint.leads * industry.avgOrderValue;
    const maxVisits = Math.max(...points.map((p) => p.visits), 1);

    // SVG coordinate space: 520 x 210
    const width = 520;
    const height = 210;
    const padX = 18;
    const padY = 20;

    const coords = points.map((pt, i) => {
      const x = padX + (i / (points.length - 1)) * (width - padX * 2);
      const y =
        height - padY - (pt.visits / (maxVisits * 1.12)) * (height - padY * 2);
      return { ...pt, x, y };
    });

    const linePath = coords
      .map(
        (c, i) => `${i === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`,
      )
      .join(" ");

    const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(
      1,
    )} ${(height - padY).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(
      height - padY
    ).toFixed(1)} Z`;

    return {
      points,
      coords,
      linePath,
      areaPath,
      finalPoint,
      estimatedMonthlyValue,
    };
  }, [industry, monthlyVisitors, months]);

  const formatINR = (amount: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <div className="ak-estimator-shell" data-reveal>
      <div className="ak-estimator-controls">
        <div className="ak-field">
          <label htmlFor="ak-industry-select">Business Model</label>
          <select
            id="ak-industry-select"
            value={industryId}
            onChange={(e) => setIndustryId(e.target.value)}
          >
            {estimatorIndustries.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <div className="ak-field">
          <div className="ak-field-row">
            <label htmlFor="ak-traffic-range">
              Target Monthly Search Traffic
            </label>
            <strong>{monthlyVisitors.toLocaleString("en-IN")} / mo</strong>
          </div>
          <input
            id="ak-traffic-range"
            type="range"
            min={400}
            max={10000}
            step={200}
            value={monthlyVisitors}
            onChange={(e) => setMonthlyVisitors(Number(e.target.value))}
          />
        </div>

        <div className="ak-field">
          <span className="ak-field-label">SEO Horizon</span>
          <div
            className="ak-horizon-toggle"
            role="group"
            aria-label="Growth timeframe"
          >
            <button
              type="button"
              className={months === 6 ? "is-active" : ""}
              onClick={() => setMonths(6)}
            >
              6 Months
            </button>
            <button
              type="button"
              className={months === 12 ? "is-active" : ""}
              onClick={() => setMonths(12)}
            >
              12 Months
            </button>
          </div>
        </div>

        <div className="ak-estimator-kpis">
          <div>
            <span>Projected Leads / Mo</span>
            <strong>{projection.finalPoint.leads}</strong>
          </div>
          <div>
            <span>Est. Pipeline Potential</span>
            <strong>{formatINR(projection.estimatedMonthlyValue)}</strong>
          </div>
        </div>

        <Link className="ak-primary ak-estimator-cta" href="/contact">
          Get a Real SEO Roadmap <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>

      <div className="ak-estimator-chart">
        <div className="ak-chart-head">
          <div>
            <span className="ak-eyebrow">ORGANIC COMPOUNDING MODEL</span>
            <h3>
              Projected Traffic:{" "}
              <em>{projection.finalPoint.visits.toLocaleString("en-IN")}/mo</em>
            </h3>
          </div>
          <span className="ak-chart-pill">
            <TrendingUp size={14} aria-hidden="true" /> +
            {Math.round(
              ((projection.finalPoint.visits - monthlyVisitors) /
                monthlyVisitors) *
                100,
            )}
            % growth
          </span>
        </div>

        <svg
          className="ak-chart-svg"
          viewBox="0 0 520 210"
          role="img"
          aria-label={`Projected organic traffic curve over ${months} months`}
        >
          <defs>
            <linearGradient id="akChartFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#66dce9" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#66dce9" stopOpacity="0.02" />
            </linearGradient>
            <linearGradient id="akChartLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#20799e" />
              <stop offset="60%" stopColor="#35b7c8" />
              <stop offset="100%" stopColor="#7f78e8" />
            </linearGradient>
          </defs>

          {[45, 95, 145, 190].map((y) => (
            <line
              key={y}
              x1="18"
              y1={y}
              x2="502"
              y2={y}
              stroke="#126e9122"
              strokeDasharray="4 4"
            />
          ))}

          <path d={projection.areaPath} fill="url(#akChartFill)" />
          <path
            d={projection.linePath}
            fill="none"
            stroke="url(#akChartLine)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {projection.coords.map((pt, idx) =>
            idx === 0 ||
            idx === projection.coords.length - 1 ||
            idx === Math.floor(projection.coords.length / 2) ? (
              <g key={pt.month}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="5.5"
                  fill="#071526"
                  stroke="#a6f5ef"
                  strokeWidth="2.5"
                />
                <text
                  x={pt.x}
                  y="204"
                  textAnchor="middle"
                  fontSize="10"
                  fill="#426075"
                  fontWeight="700"
                >
                  M{pt.month}
                </text>
              </g>
            ) : null,
          )}
        </svg>

        <p className="ak-chart-note">
          Illustrative organic model based on fast technical SEO foundations and{" "}
          {industry.conversionRate}% average enquiry conversion—no mandatory ad
          spend.
        </p>
      </div>
    </div>
  );
}
