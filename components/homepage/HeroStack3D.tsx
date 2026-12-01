"use client";

import { type MouseEvent, useEffect, useRef, useState } from "react";
import { Activity, Layers, Radio, Zap } from "lucide-react";

type MapLayer = "all" | "signals" | "hubs" | "mesh";

interface Landmark {
  id: string;
  name: string;
  sub: string;
  x: number; // 0..1 relative canvas coordinate
  y: number;
  height: number; // 3D tower height
  color: string; // Front-left face
  sideColor: string; // Shaded right face
  topColor: string; // Lit top diamond cap
  glow: string;
  tag: string;
}

const LANDMARKS: Landmark[] = [
  {
    id: "hq",
    name: "AuraKode Studio HQ",
    sub: "Siliguri · Web & Cloud Core",
    x: 0.68,
    y: 0.25,
    height: 46,
    color: "#0d9488",
    sideColor: "#0f5458",
    topColor: "#99f6e4",
    glow: "rgba(13, 148, 136, 0.35)",
    tag: "HQ",
  },
  {
    id: "darjeeling-more",
    name: "Darjeeling More & Sevoke",
    sub: "Retail & Hospitality SEO",
    x: 0.26,
    y: 0.31,
    height: 36,
    color: "#ea580c",
    sideColor: "#9a3412",
    topColor: "#fed7aa",
    glow: "rgba(234, 88, 12, 0.32)",
    tag: "SEO",
  },
  {
    id: "matigara",
    name: "Matigara & City Centre",
    sub: "D2C & E-Commerce Hub",
    x: 0.22,
    y: 0.59,
    height: 34,
    color: "#7c3aed",
    sideColor: "#4c1d95",
    topColor: "#ddd6fe",
    glow: "rgba(124, 58, 237, 0.32)",
    tag: "STORE",
  },
  {
    id: "junction",
    name: "Siliguri Central Corridor",
    sub: "B2B Parts & Custom Systems",
    x: 0.49,
    y: 0.53,
    height: 40,
    color: "#0284c7",
    sideColor: "#075985",
    topColor: "#bae6fd",
    glow: "rgba(2, 132, 199, 0.34)",
    tag: "B2B",
  },
  {
    id: "hills",
    name: "Darjeeling · Gangtok Link",
    sub: "Direct-Booking Tourism",
    x: 0.77,
    y: 0.64,
    height: 32,
    color: "#db2777",
    sideColor: "#831843",
    topColor: "#fbcfe8",
    glow: "rgba(219, 39, 119, 0.32)",
    tag: "HILLS",
  },
];

const CONNECTIONS: [number, number][] = [
  [0, 1],
  [0, 3],
  [0, 4],
  [1, 2],
  [1, 3],
  [2, 3],
  [3, 4],
];

// Subtle background city parcels for cartographic texture
const CITY_PARCELS: [number, number, number, number][] = [
  [0.08, 0.14, 0.11, 0.08],
  [0.24, 0.12, 0.09, 0.07],
  [0.52, 0.13, 0.1, 0.08],
  [0.78, 0.14, 0.13, 0.09],
  [0.07, 0.42, 0.1, 0.09],
  [0.57, 0.36, 0.11, 0.07],
  [0.82, 0.39, 0.11, 0.09],
  [0.33, 0.68, 0.11, 0.07],
  [0.6, 0.69, 0.1, 0.07],
];

const LAYER_TABS: { id: MapLayer; label: string }[] = [
  { id: "all", label: "All Layers" },
  { id: "signals", label: "Traffic LEDs" },
  { id: "hubs", label: "3D Hubs" },
  { id: "mesh", label: "Cloud Mesh" },
];

export function HeroSiliguriMap3D() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [layer, setLayer] = useState<MapLayer>("all");
  const [selectedId, setSelectedId] = useState<string>("hq");
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const activeLandmark =
    LANDMARKS.find((l) => l.id === selectedId) ?? LANDMARKS[0];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let rafId = 0;
    const startTime = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const drawExtrudedTower = (
      cx: number,
      cy: number,
      lm: Landmark,
      isSelected: boolean,
      pulse: number,
    ) => {
      const w = isSelected ? 15 : 12.5;
      const d = isSelected ? 8 : 6.5;
      const lift = isSelected
        ? lm.height + 6 + Math.sin(pulse * 2.6) * 2.5
        : lm.height;

      // Soft cast shadow on map surface
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(cx + 6, cy + 5, w * 1.55, d * 1.35, -0.22, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(11, 33, 53, 0.14)";
      ctx.fill();

      // Colored ambient base halo
      ctx.beginPath();
      ctx.ellipse(cx, cy + 3, w * 1.45, d * 1.45, 0, 0, Math.PI * 2);
      ctx.fillStyle = lm.glow;
      ctx.globalAlpha = isSelected ? 0.7 : 0.35;
      ctx.fill();
      ctx.restore();

      // Left face (lit)
      ctx.beginPath();
      ctx.moveTo(cx - w, cy);
      ctx.lineTo(cx, cy + d);
      ctx.lineTo(cx, cy + d - lift);
      ctx.lineTo(cx - w, cy - lift);
      ctx.closePath();
      ctx.fillStyle = lm.color;
      ctx.fill();

      // Right face (shaded for crisp 3D depth)
      ctx.beginPath();
      ctx.moveTo(cx, cy + d);
      ctx.lineTo(cx + w, cy);
      ctx.lineTo(cx + w, cy - lift);
      ctx.lineTo(cx, cy + d - lift);
      ctx.closePath();
      ctx.fillStyle = lm.sideColor;
      ctx.fill();

      // Top diamond cap
      ctx.beginPath();
      ctx.moveTo(cx, cy - d - lift);
      ctx.lineTo(cx + w, cy - lift);
      ctx.lineTo(cx, cy + d - lift);
      ctx.lineTo(cx - w, cy - lift);
      ctx.closePath();
      ctx.fillStyle = lm.topColor;
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
      ctx.lineWidth = 0.9;
      ctx.stroke();

      // Architectural floor windows on both faces
      ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
      for (let row = 6; row < lift - 6; row += 7) {
        ctx.fillRect(cx - w + 3, cy - row, w - 5, 2.2);
      }
      ctx.fillStyle = "rgba(255, 255, 255, 0.28)";
      for (let row = 6; row < lift - 6; row += 7) {
        ctx.fillRect(cx + 2.5, cy - row + 1, w - 5, 2.2);
      }
    };

    const render = (now: number) => {
      const rect = canvas.getBoundingClientRect();
      const W = rect.width;
      const H = rect.height;
      const t = reducedMotion ? 1.2 : (now - startTime) / 1000;

      ctx.clearRect(0, 0, W, H);

      // 1. Subtle architectural city parcels & light street grid
      ctx.save();
      ctx.fillStyle = "rgba(182, 214, 232, 0.28)";
      CITY_PARCELS.forEach(([px, py, pw, ph]) => {
        ctx.beginPath();
        ctx.roundRect(px * W, py * H, pw * W, ph * H, 6);
        ctx.fill();
      });

      ctx.strokeStyle = "rgba(20, 72, 104, 0.07)";
      ctx.lineWidth = 1;
      const gridStep = 28;
      for (let x = 0; x <= W; x += gridStep) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      for (let y = 0; y <= H; y += gridStep) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }

      // Mahananda River ribbon (soft ice-cyan)
      ctx.strokeStyle = "rgba(96, 196, 230, 0.34)";
      ctx.lineWidth = 10;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(W * 0.37, -10);
      ctx.bezierCurveTo(
        W * 0.43,
        H * 0.35,
        W * 0.28,
        H * 0.65,
        W * 0.41,
        H + 10,
      );
      ctx.stroke();

      // Stylized Siliguri arterial highways (casing + crisp white road surface)
      const highways: [number, number, number, number, number, number][] = [
        [0.04, 0.22, 0.4, 0.46, 0.96, 0.16],
        [0.06, 0.72, 0.48, 0.54, 0.95, 0.78],
        [0.24, 0.02, 0.46, 0.54, 0.55, 0.98],
        [0.72, 0.02, 0.68, 0.46, 0.83, 0.98],
      ];
      highways.forEach(([x1, y1, cx1, cy1, x2, y2]) => {
        ctx.strokeStyle = "rgba(130, 178, 206, 0.45)";
        ctx.lineWidth = 5.5;
        ctx.beginPath();
        ctx.moveTo(x1 * W, y1 * H);
        ctx.quadraticCurveTo(cx1 * W, cy1 * H, x2 * W, y2 * H);
        ctx.stroke();

        ctx.strokeStyle = "rgba(255, 255, 255, 0.92)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x1 * W, y1 * H);
        ctx.quadraticCurveTo(cx1 * W, cy1 * H, x2 * W, y2 * H);
        ctx.stroke();
      });
      ctx.restore();

      const showMesh = layer === "all" || layer === "mesh";
      const showSignals = layer === "all" || layer === "signals";
      const showHubs = layer === "all" || layer === "hubs";

      // 2. Cloud / Organic Search Mesh Arcs
      CONNECTIONS.forEach(([aIdx, bIdx], i) => {
        const a = LANDMARKS[aIdx];
        const b = LANDMARKS[bIdx];
        const ax = a.x * W;
        const ay = a.y * H;
        const bx = b.x * W;
        const by = b.y * H;
        const mx = (ax + bx) / 2;
        const my = (ay + by) / 2 - 22;

        if (showMesh || showSignals) {
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.quadraticCurveTo(mx, my, bx, by);
          ctx.strokeStyle = showMesh
            ? "rgba(14, 116, 144, 0.52)"
            : "rgba(14, 116, 144, 0.2)";
          ctx.lineWidth = showMesh ? 2 : 1.25;
          if (layer === "mesh") ctx.setLineDash([6, 5]);
          ctx.stroke();
          ctx.restore();
        }

        // Animated traffic / search signal LEDs traveling along curves
        if (showSignals) {
          const speed = 0.25 + (i % 3) * 0.08;
          const p = (t * speed + i * 0.19) % 1;
          const inv = 1 - p;
          const px = inv * inv * ax + 2 * inv * p * mx + p * p * bx;
          const py = inv * inv * ay + 2 * inv * p * my + p * p * by;

          ctx.save();
          ctx.beginPath();
          ctx.arc(px, py, 3.8, 0, Math.PI * 2);
          ctx.fillStyle = i % 2 === 0 ? "#0d9488" : "#6366f1";
          ctx.shadowColor = i % 2 === 0 ? "#14b8a6" : "#6366f1";
          ctx.shadowBlur = 10;
          ctx.fill();
          ctx.beginPath();
          ctx.arc(px, py, 1.5, 0, Math.PI * 2);
          ctx.fillStyle = "#ffffff";
          ctx.fill();
          ctx.restore();
        }
      });

      // 3. Expanding radar pulse around HQ
      if (showSignals || showMesh) {
        const hq = LANDMARKS[0];
        const r = ((t * 26) % 58) + 10;
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(hq.x * W, hq.y * H + 3, r, r * 0.52, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(13, 148, 136, ${Math.max(0, 0.5 - r / 120)})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.restore();
      }

      // 4. Draw 3D Extruded Towers (sorted back-to-front by Y)
      if (showHubs) {
        [...LANDMARKS]
          .sort((a, b) => a.y - b.y)
          .forEach((lm) => {
            drawExtrudedTower(lm.x * W, lm.y * H, lm, lm.id === selectedId, t);
          });
      } else {
        LANDMARKS.forEach((lm) => {
          ctx.beginPath();
          ctx.arc(lm.x * W, lm.y * H, 5.5, 0, Math.PI * 2);
          ctx.fillStyle = lm.color;
          ctx.fill();
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 2;
          ctx.stroke();
        });
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [layer, selectedId]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 6, ry: nx * 7 });
  };

  return (
    <div
      className="ak-map-card"
      role="region"
      aria-label="Interactive Siliguri and North Bengal 3D digital growth mesh"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
    >
      <div className="ak-map-top">
        <div className="ak-stack-head">
          <span className="ak-stack-dot" aria-hidden="true" />
          <span className="ak-stack-eyebrow">
            SILIGURI 3D HYPERLOCAL GROWTH MESH
          </span>
        </div>

        <div className="ak-stack-tabs" role="tablist" aria-label="Map layers">
          {LAYER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={layer === tab.id}
              className={layer === tab.id ? "is-active" : ""}
              onClick={() => setLayer(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div
        className="ak-map-viewport"
        style={{
          transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        <canvas ref={canvasRef} className="ak-map-canvas" />

        {/* Interactive Floating Frosted Landmark Pills */}
        {LANDMARKS.map((lm) => (
          <button
            key={lm.id}
            type="button"
            className={`ak-map-pin ${selectedId === lm.id ? "is-selected" : ""}`}
            style={{ left: `${lm.x * 100}%`, top: `${lm.y * 100}%` }}
            onClick={() => setSelectedId(lm.id)}
            onMouseEnter={() => setSelectedId(lm.id)}
          >
            <i style={{ background: lm.color }} aria-hidden="true" />
            <span>{lm.name}</span>
          </button>
        ))}

        {/* High-Contrast Obsidian Telemetry HUD inside Map */}
        <div className="ak-map-hud">
          <div className="ak-map-hud-row">
            <span>
              <Radio size={12} aria-hidden="true" /> {activeLandmark.name}
            </span>
            <em>{activeLandmark.sub}</em>
          </div>
          <div className="ak-map-hud-meta">
            <span>
              <Zap size={12} aria-hidden="true" /> LCP: 0.9s Edge
            </span>
            <span>
              <Activity size={12} aria-hidden="true" /> Organic Signals Live
            </span>
            <span>
              <Layers size={12} aria-hidden="true" /> 5 North Bengal Nodes
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
