"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ThermometerSnowflake,
  Droplets,
  Wind,
  Activity,
  ArrowRight,
  Play,
  ShieldCheck,
  AlertTriangle,
} from "lucide-react";

const PALLETS = [
  {
    id: "PLT-4092",
    sku: "Organic Strawberries",
    route: "Salinas, CA → Chicago DC",
    temp: 2.1,
    humidity: 91,
    ethylene: 0.42,
    shock: 0.12,
    rslHours: 118,
    staticHours: 120,
    status: "OPTIMAL",
  },
  {
    id: "PLT-4108",
    sku: "Atlantic Salmon Fillets",
    route: "Boston Pier → NYC Metro",
    temp: 5.8,
    humidity: 86,
    ethylene: 0.18,
    shock: 0.34,
    rslHours: 46,
    staticHours: 96,
    status: "EXCURSION",
  },
  {
    id: "PLT-4115",
    sku: "Baby Spinach Clamshells",
    route: "Yuma, AZ → Dallas Hub",
    temp: 1.9,
    humidity: 94,
    ethylene: 0.31,
    shock: 0.09,
    rslHours: 142,
    staticHours: 144,
    status: "OPTIMAL",
  },
];

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const cycle = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PALLETS.length);
    }, 4500);
    const pulse = setInterval(() => {
      setTick((prev) => prev + 1);
    }, 1500);
    return () => {
      clearInterval(cycle);
      clearInterval(pulse);
    };
  }, []);

  const current = PALLETS[activeIndex];
  const jitter = (tick % 3 === 0 ? 0.1 : tick % 3 === 1 ? -0.1 : 0);
  const liveTemp = (current.temp + jitter).toFixed(1);
  const isExcursion = current.status === "EXCURSION";

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 telemetry-grid"
    >
      {/* Ambient radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[460px] w-[820px] rounded-full bg-cyan-500/12 dark:bg-cyan-500/15 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-6 space-y-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-mono font-medium uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              Cloud-Native Telemetry • Edge-to-POS AI
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight leading-[1.08] text-slate-900 dark:text-white">
              Dynamic Shelf-Life Intelligence from{" "}
              <span className="bg-gradient-to-r from-cyan-600 via-teal-500 to-emerald-500 dark:from-cyan-400 dark:via-teal-300 dark:to-emerald-400 bg-clip-text text-transparent">
                Reefer to Retail
              </span>
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-xl">
              Static &ldquo;Best Before&rdquo; dates and blind FIFO warehousing cost the global food
              supply chain over <span className="font-semibold text-slate-900 dark:text-white">$35B annually</span>.
              PerishIQ fuses real-time pallet IoT telemetry with kinetic biochemical decay modeling
              to predict true Residual Shelf-Life (RSL) and automate 3PL rerouting and grocery POS markdowns.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-600 dark:bg-cyan-500 px-6 py-3.5 text-sm font-semibold text-white dark:text-[#040811] hover:bg-cyan-700 dark:hover:bg-cyan-400 transition-all shadow-lg shadow-cyan-500/20"
              >
                <Play className="h-4 w-4 fill-current" />
                Launch Live Simulator
              </a>
              <a
                href="#pricing"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-cyan-500/30 bg-white/80 dark:bg-[#0B1322]/80 px-6 py-3.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-cyan-500 transition-all"
              >
                Explore Pricing
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            {/* Key KPIs */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200/80 dark:border-slate-800">
              <div>
                <div className="font-mono text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
                  1/3
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Global perishables lost before consumption
                </div>
              </div>
              <div>
                <div className="font-mono text-xl sm:text-2xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                  1–3%
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Grocer net margins protected by dynamic RSL
                </div>
              </div>
              <div>
                <div className="font-mono text-xl sm:text-2xl font-bold text-cyan-600 dark:text-cyan-400 tabular-nums">
                  &lt; 250ms
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Sensor-to-POS markdown &amp; reroute latency
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Live Telemetry HUD */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="lg:col-span-6"
          >
            <div className="hud-panel glow-cyan rounded-2xl p-5 sm:p-6 shadow-2xl">
              {/* HUD Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200/80 dark:border-cyan-500/15">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-cyan-300">
                    Live Fleet Telemetry Stream
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  {PALLETS.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`px-2.5 py-1 rounded-md font-mono text-[11px] transition-colors cursor-pointer ${
                        idx === activeIndex
                          ? "bg-cyan-600 text-white dark:bg-cyan-500 dark:text-[#040811] font-semibold"
                          : "bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 hover:text-cyan-500"
                      }`}
                    >
                      {p.id}
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Pallet Banner */}
              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-slate-50/90 dark:bg-[#060D1A]/90 border border-slate-200/70 dark:border-slate-800 p-4">
                <div>
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {current.route}
                  </div>
                  <div className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {current.sku}
                  </div>
                </div>
                <div
                  className={`inline-flex items-center gap-1.5 self-start sm:self-center rounded-full px-3 py-1 font-mono text-xs font-semibold ${
                    isExcursion
                      ? "bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30"
                      : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30"
                  }`}
                >
                  {isExcursion ? (
                    <AlertTriangle className="h-3.5 w-3.5" />
                  ) : (
                    <ShieldCheck className="h-3.5 w-3.5" />
                  )}
                  {isExcursion ? "THERMAL EXCURSION • REROUTING" : "NOMINAL • ON-SCHEDULE"}
                </div>
              </div>

              {/* 4 Sensor Fusion Cards */}
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/70 dark:bg-[#07101F] p-3">
                  <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
                    <span className="font-mono text-[11px] uppercase">Temp</span>
                    <ThermometerSnowflake
                      className={`h-4 w-4 ${
                        isExcursion ? "text-amber-500" : "text-cyan-500"
                      }`}
                    />
                  </div>
                  <div
                    className={`mt-1.5 font-mono text-xl font-bold tabular-nums ${
                      isExcursion
                        ? "text-amber-600 dark:text-amber-400"
                        : "text-slate-900 dark:text-white"
                    }`}
                  >
                    {liveTemp}°C
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/70 dark:bg-[#07101F] p-3">
                  <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
                    <span className="font-mono text-[11px] uppercase">RH %</span>
                    <Droplets className="h-4 w-4 text-cyan-500" />
                  </div>
                  <div className="mt-1.5 font-mono text-xl font-bold tabular-nums text-slate-900 dark:text-white">
                    {current.humidity}%
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/70 dark:bg-[#07101F] p-3">
                  <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
                    <span className="font-mono text-[11px] uppercase">C₂H₄</span>
                    <Wind className="h-4 w-4 text-emerald-500" />
                  </div>
                  <div className="mt-1.5 font-mono text-xl font-bold tabular-nums text-slate-900 dark:text-white">
                    {current.ethylene}
                    <span className="text-xs font-normal text-slate-500 ml-1">ppm</span>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/70 dark:bg-[#07101F] p-3">
                  <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
                    <span className="font-mono text-[11px] uppercase">Shock</span>
                    <Activity className="h-4 w-4 text-cyan-500" />
                  </div>
                  <div className="mt-1.5 font-mono text-xl font-bold tabular-nums text-slate-900 dark:text-white">
                    {current.shock}
                    <span className="text-xs font-normal text-slate-500 ml-1">G</span>
                  </div>
                </div>
              </div>

              {/* Dynamic RSL vs Static Expiry Bar */}
              <div className="mt-4 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/70 dark:bg-[#07101F] p-4 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-500 dark:text-slate-400">
                    PREDICTED RESIDUAL SHELF-LIFE (RSL)
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-white tabular-nums">
                    {current.rslHours}h remaining{" "}
                    <span className="text-slate-400 font-normal">
                      (Static label: {current.staticHours}h)
                    </span>
                  </span>
                </div>

                <div className="h-3 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <motion.div
                    key={current.id}
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.round((current.rslHours / current.staticHours) * 100)}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className={`h-full rounded-full ${
                      isExcursion
                        ? "bg-gradient-to-r from-amber-500 to-rose-500"
                        : "bg-gradient-to-r from-cyan-500 to-emerald-500"
                    }`}
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  <span>
                    {isExcursion
                      ? "Action: Rerouting to Metro DC (-22 mi) + POS -25% Dynamic Tag"
                      : "Action: Standard Store Allocation • Zero Shrinkage Risk"}
                  </span>
                  <span className="text-cyan-600 dark:text-cyan-400 font-semibold">
                    {Math.round((current.rslHours / current.staticHours) * 100)}% RSL
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
