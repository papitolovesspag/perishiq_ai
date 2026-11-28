"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Radio,
  Cpu,
  Route,
  Tag,
  HeartHandshake,
  AlertOctagon,
  CheckCircle2,
  Server,
  Database,
  Webhook,
  Zap,
} from "lucide-react";

type SkuKey = "berries" | "salmon" | "spinach";

const SKU_CONFIG: Record<
  SkuKey,
  {
    name: string;
    staticHours: number;
    nominalRsl: number;
    excursionRsl: number;
    nominalTemp: string;
    excursionTemp: string;
    ethyleneNominal: string;
    ethyleneExcursion: string;
    rerouteTarget: string;
    markdownPct: string;
  }
> = {
  berries: {
    name: "Organic Strawberries",
    staticHours: 120,
    nominalRsl: 118,
    excursionRsl: 54,
    nominalTemp: "2.1°C",
    excursionTemp: "8.4°C",
    ethyleneNominal: "0.42 ppm",
    ethyleneExcursion: "1.85 ppm",
    rerouteTarget: "Metro Hub DC-04 (-28 mi closer)",
    markdownPct: "-30% Digital Shelf Tag",
  },
  salmon: {
    name: "Atlantic Salmon Fillets",
    staticHours: 96,
    nominalRsl: 94,
    excursionRsl: 38,
    nominalTemp: "1.2°C",
    excursionTemp: "7.6°C",
    ethyleneNominal: "0.14 ppm",
    ethyleneExcursion: "0.68 ppm",
    rerouteTarget: "Express Urban Cold-Hub (-19 mi)",
    markdownPct: "-35% Same-Day POS Flash",
  },
  spinach: {
    name: "Baby Spinach Clamshells",
    staticHours: 144,
    nominalRsl: 140,
    excursionRsl: 68,
    nominalTemp: "1.9°C",
    excursionTemp: "9.1°C",
    ethyleneNominal: "0.31 ppm",
    ethyleneExcursion: "1.42 ppm",
    rerouteTarget: "Regional Grocery DC-02 (-15 mi)",
    markdownPct: "-25% Dynamic Produce Tag",
  },
};

const CLOUD_PRIMITIVES = [
  {
    icon: Zap,
    title: "Event-Driven Stream Ingestion",
    desc: "Sub-second ingestion of BLE & cellular pallet telemetry over fault-tolerant message brokers.",
  },
  {
    icon: Cpu,
    title: "GPU-Accelerated ML Inference",
    desc: "Continuous Arrhenius kinetic decay scoring across hundreds of perishable SKU profiles.",
  },
  {
    icon: Database,
    title: "Multi-Region Time-Series Storage",
    desc: "Immutable thermal audit trails and longitudinal carrier-lane performance indexing.",
  },
  {
    icon: Webhook,
    title: "Zero-Latency 3PL & POS Webhooks",
    desc: "REST & event webhooks that push reroutes to TMS platforms and markdowns to digital shelf tags.",
  },
];

export function HowItWorksSection() {
  const [selectedSku, setSelectedSku] = useState<SkuKey>("berries");
  const [excursionActive, setExcursionActive] = useState(false);

  const sku = SKU_CONFIG[selectedSku];
  const rslHours = excursionActive ? sku.excursionRsl : sku.nominalRsl;
  const rslPct = Math.round((rslHours / sku.staticHours) * 100);

  // SVG Arrhenius Curve paths (viewBox 0 0 360 150)
  const nominalCurve = "M 20 28 C 110 32, 220 55, 340 124";
  const excursionCurve = "M 20 28 C 85 30, 125 65, 165 98 C 210 126, 270 134, 340 138";
  const activeCurve = excursionActive ? excursionCurve : nominalCurve;

  return (
    <section id="how-it-works" className="relative py-20 sm:py-28 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-mono uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
            Interactive Architecture Simulator
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
            How PerishIQ Bridges{" "}
            <span className="text-cyan-600 dark:text-cyan-400">Transit</span> to{" "}
            <span className="text-emerald-600 dark:text-emerald-400">Shelf</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Legacy loggers only hand you a post-trip PDF after the food has spoiled. Test our
            real-time 3-stage engine below by simulating a mid-transit refrigeration failure.
          </p>
        </div>

        {/* Interactive Simulator Control Bar */}
        <div className="mt-10 hud-panel rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mr-2">
              Select SKU:
            </span>
            {(Object.keys(SKU_CONFIG) as SkuKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedSku(key)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  selectedSku === key
                    ? "bg-cyan-600 text-white dark:bg-cyan-500 dark:text-[#040811] font-semibold shadow-sm"
                    : "bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800"
                }`}
              >
                {SKU_CONFIG[key].name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setExcursionActive((prev) => !prev)}
              className={`w-full lg:w-auto inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                excursionActive
                  ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-500/20"
                  : "bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-lg shadow-amber-500/20"
              }`}
            >
              {excursionActive ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  Restore Nominal Cold-Chain ({sku.nominalTemp})
                </>
              ) : (
                <>
                  <AlertOctagon className="h-4 w-4" />
                  Trigger Door-Open Thermal Excursion ({sku.excursionTemp})
                </>
              )}
            </button>
          </div>
        </div>

        {/* 3-Stage Animated Pipeline */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6 relative">
          {/* STAGE 1: Sensor Fusion */}
          <motion.div
            layout
            className="hud-panel rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
                  Stage 01 // Sensor Fusion
                </span>
                <div className="h-9 w-9 rounded-xl bg-cyan-500/15 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
                  <Radio className="h-5 w-5" />
                </div>
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
                Kinetic Biochemical Decay Ingestion
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Low-cost Bluetooth &amp; cellular pallet loggers continuously stream temperature,
                relative humidity, ethylene gas (<span className="font-mono">C₂H₄</span>), and
                vibration shocks.
              </p>
            </div>

            {/* Animated Telemetry Packet Stream */}
            <div className="mt-6 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/90 dark:bg-[#060D1A] p-4 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-500 dark:text-slate-400">REEFER TELEMETRY</span>
                <span
                  className={`font-semibold ${
                    excursionActive ? "text-amber-500" : "text-emerald-500"
                  }`}
                >
                  {excursionActive ? "EXCURSION DETECTED" : "STREAMING 1Hz"}
                </span>
              </div>

              {/* Animated SVG Data Flow */}
              <svg viewBox="0 0 280 48" className="w-full h-12" aria-hidden="true">
                <line
                  x1="16"
                  y1="24"
                  x2="264"
                  y2="24"
                  stroke="currentColor"
                  className="text-slate-300 dark:text-slate-700"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
                <circle cx="16" cy="24" r="6" className="fill-cyan-500" />
                <circle
                  cx="264"
                  cy="24"
                  r="6"
                  className={excursionActive ? "fill-amber-500" : "fill-emerald-500"}
                />
                {[0, 0.7, 1.4].map((delay, idx) => (
                  <motion.circle
                    key={`${idx}-${excursionActive}`}
                    r="4"
                    cy="24"
                    className={excursionActive ? "fill-amber-400" : "fill-cyan-400"}
                    initial={{ cx: 20, opacity: 0 }}
                    animate={{ cx: [20, 260], opacity: [0, 1, 1, 0] }}
                    transition={{
                      duration: excursionActive ? 1.1 : 2.0,
                      repeat: Infinity,
                      delay,
                      ease: "linear",
                    }}
                  />
                ))}
              </svg>

              <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                <div className="rounded-lg bg-white dark:bg-[#0B1322] px-2.5 py-2 border border-slate-200/70 dark:border-slate-800">
                  <div className="text-[10px] text-slate-400">TEMP</div>
                  <div
                    className={`font-bold tabular-nums ${
                      excursionActive ? "text-amber-500" : "text-slate-900 dark:text-white"
                    }`}
                  >
                    {excursionActive ? sku.excursionTemp : sku.nominalTemp}
                  </div>
                </div>
                <div className="rounded-lg bg-white dark:bg-[#0B1322] px-2.5 py-2 border border-slate-200/70 dark:border-slate-800">
                  <div className="text-[10px] text-slate-400">ETHYLENE</div>
                  <div
                    className={`font-bold tabular-nums ${
                      excursionActive ? "text-amber-500" : "text-slate-900 dark:text-white"
                    }`}
                  >
                    {excursionActive ? sku.ethyleneExcursion : sku.ethyleneNominal}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* STAGE 2: Predictive RSL Algorithm */}
          <motion.div
            layout
            className="hud-panel rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                  Stage 02 // Predictive RSL
                </span>
                <div className="h-9 w-9 rounded-xl bg-emerald-500/15 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                  <Cpu className="h-5 w-5" />
                </div>
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
                Dynamic Residual Shelf-Life
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Replaces blind static &ldquo;Best Before&rdquo; dates with real-time Arrhenius
                decay modeling, recalculating exact freshness hours remaining per pallet.
              </p>
            </div>

            {/* Animated Arrhenius Curve SVG */}
            <div className="mt-6 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/90 dark:bg-[#060D1A] p-4 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-500 dark:text-slate-400">DECAY TRAJECTORY</span>
                <span className="font-bold text-slate-900 dark:text-white tabular-nums">
                  {rslHours}h RSL ({rslPct}%)
                </span>
              </div>

              <svg viewBox="0 0 360 150" className="w-full h-32 overflow-visible">
                {/* Grid lines */}
                <line x1="20" y1="28" x2="340" y2="28" stroke="currentColor" className="text-slate-200 dark:text-slate-800" strokeDasharray="3 3" />
                <line x1="20" y1="84" x2="340" y2="84" stroke="currentColor" className="text-slate-200 dark:text-slate-800" strokeDasharray="3 3" />
                <line x1="20" y1="138" x2="340" y2="138" stroke="currentColor" className="text-slate-300 dark:text-slate-700" />

                {/* Static FIFO naive line */}
                <line
                  x1="20"
                  y1="34"
                  x2="340"
                  y2="34"
                  stroke="#94a3b8"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                />
                <text x="235" y="24" className="fill-slate-400 text-[10px] font-mono">
                  Static FIFO ({sku.staticHours}h)
                </text>

                {/* Dynamic RSL animated path */}
                <motion.path
                  key={`${selectedSku}-${excursionActive}`}
                  d={activeCurve}
                  fill="none"
                  stroke={excursionActive ? "#f59e0b" : "#10b981"}
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, ease: "easeOut" }}
                />

                {/* Excursion marker */}
                {excursionActive && (
                  <motion.g
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.35 }}
                  >
                    <circle cx="125" cy="65" r="5" className="fill-rose-500" />
                    <text x="134" y="60" className="fill-rose-500 text-[10px] font-mono font-bold">
                      Excursion Shock
                    </text>
                  </motion.g>
                )}
              </svg>
            </div>
          </motion.div>

          {/* STAGE 3: Autonomous Action Engine */}
          <motion.div
            layout
            className="hud-panel rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
                  Stage 03 // Action Engine
                </span>
                <div className="h-9 w-9 rounded-xl bg-cyan-500/15 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
                  <Route className="h-5 w-5" />
                </div>
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
                Autonomous Reroute &amp; POS Markdown
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                When thermal damage accelerates decay, PerishIQ instructs 3PL dispatchers and
                grocery POS systems before spoilage hits the shelf.
              </p>
            </div>

            <div className="mt-6 space-y-2.5">
              <motion.div
                key={`reroute-${excursionActive}-${selectedSku}`}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                className={`rounded-xl border p-3 flex items-start gap-3 ${
                  excursionActive
                    ? "border-amber-500/40 bg-amber-500/10"
                    : "border-slate-200/80 dark:border-slate-800 bg-slate-50/90 dark:bg-[#060D1A]"
                }`}
              >
                <Route
                  className={`h-4 w-4 mt-0.5 shrink-0 ${
                    excursionActive ? "text-amber-500" : "text-cyan-500"
                  }`}
                />
                <div className="text-xs">
                  <div className="font-mono font-semibold text-slate-900 dark:text-white">
                    {excursionActive ? "3PL REROUTE TRIGGERED" : "3PL ROUTE NOMINAL"}
                  </div>
                  <div className="text-slate-600 dark:text-slate-400 mt-0.5">
                    {excursionActive
                      ? `Redirecting pallet to ${sku.rerouteTarget}`
                      : "Proceeding to primary distribution center on schedule"}
                  </div>
                </div>
              </motion.div>

              <motion.div
                key={`pos-${excursionActive}-${selectedSku}`}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.08 }}
                className={`rounded-xl border p-3 flex items-start gap-3 ${
                  excursionActive
                    ? "border-emerald-500/40 bg-emerald-500/10"
                    : "border-slate-200/80 dark:border-slate-800 bg-slate-50/90 dark:bg-[#060D1A]"
                }`}
              >
                <Tag className="h-4 w-4 mt-0.5 shrink-0 text-emerald-500" />
                <div className="text-xs">
                  <div className="font-mono font-semibold text-slate-900 dark:text-white">
                    GROCERY POS SYNC
                  </div>
                  <div className="text-slate-600 dark:text-slate-400 mt-0.5">
                    {excursionActive
                      ? `Auto-applying ${sku.markdownPct} upon dock arrival`
                      : "Full-margin retail pricing preserved (0% markdown)"}
                  </div>
                </div>
              </motion.div>

              <motion.div
                key={`rescue-${excursionActive}-${selectedSku}`}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.16 }}
                className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/90 dark:bg-[#060D1A] p-3 flex items-start gap-3"
              >
                <HeartHandshake className="h-4 w-4 mt-0.5 shrink-0 text-cyan-500" />
                <div className="text-xs">
                  <div className="font-mono font-semibold text-slate-900 dark:text-white">
                    FOOD-BANK RESCUE API
                  </div>
                  <div className="text-slate-600 dark:text-slate-400 mt-0.5">
                    {excursionActive
                      ? "Standby alert queued if sell-through < 65% within 24h"
                      : "Standby — zero surplus diversion required"}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Cloud-Agnostic Architecture Strip */}
        <div className="mt-12 rounded-2xl border border-slate-200/80 dark:border-cyan-500/15 bg-white/60 dark:bg-[#0B1322]/60 p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-6 border-b border-slate-200/80 dark:border-slate-800">
            <div className="flex items-center gap-2.5">
              <Server className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Cloud-Agnostic Distributed Architecture
              </h3>
            </div>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
              Vendor-neutral deployment across any enterprise cloud or edge cluster
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CLOUD_PRIMITIVES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="space-y-2">
                  <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Market White Space Comparison */}
        <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white/70 dark:bg-[#0B1322]/70">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 font-mono text-xs uppercase text-slate-500 dark:text-slate-400">
                <th className="py-4 px-5">Capability</th>
                <th className="py-4 px-5">Legacy Data Loggers</th>
                <th className="py-4 px-5">In-Store Grocery AI</th>
                <th className="py-4 px-5 text-cyan-700 dark:text-cyan-400">PerishIQ Platform</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/70 text-sm">
              <tr>
                <td className="py-3.5 px-5 font-medium text-slate-900 dark:text-white">
                  Real-Time Transit Telemetry
                </td>
                <td className="py-3.5 px-5 text-slate-500">Post-trip PDF dump only</td>
                <td className="py-3.5 px-5 text-slate-500">Blind to transit history</td>
                <td className="py-3.5 px-5 font-semibold text-emerald-600 dark:text-emerald-400">
                  Continuous 1Hz BLE/Cellular
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-medium text-slate-900 dark:text-white">
                  Biochemical Shelf-Life (RSL)
                </td>
                <td className="py-3.5 px-5 text-slate-500">Threshold alarms only</td>
                <td className="py-3.5 px-5 text-slate-500">Static printed expiry</td>
                <td className="py-3.5 px-5 font-semibold text-emerald-600 dark:text-emerald-400">
                  Kinetic Arrhenius AI Model
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-medium text-slate-900 dark:text-white">
                  3PL Rerouting &amp; POS Sync
                </td>
                <td className="py-3.5 px-5 text-slate-500">None</td>
                <td className="py-3.5 px-5 text-slate-500">In-store markdowns only</td>
                <td className="py-3.5 px-5 font-semibold text-emerald-600 dark:text-emerald-400">
                  End-to-End Reefer-to-POS
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
