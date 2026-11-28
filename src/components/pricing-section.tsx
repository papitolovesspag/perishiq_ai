"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Sparkles, ArrowRight } from "lucide-react";

const TIERS = [
  {
    name: "Pilot / Regional",
    tagline: "For regional 3PLs & specialty produce shippers launching live RSL tracking.",
    perPallet: "$2.95",
    monthlySaas: "$0",
    monthlyLabel: "No platform base fee",
    volumeCap: "Up to 500 pallets / mo",
    highlighted: false,
    cta: "Start Regional Pilot",
    features: [
      "Real-time BLE & cellular logger ingestion",
      "Dynamic Residual Shelf-Life (RSL) API & alerts",
      "3PL dispatch & webhook notifications",
      "30-day thermal excursion audit trail",
      "Standard email & onboarding support",
    ],
  },
  {
    name: "Growth Fleet",
    tagline: "For mid-market cold-chain networks & grocery chains protecting 1–3% net margins.",
    perPallet: "$1.95",
    monthlySaas: "$499",
    monthlyLabel: "/ mo Enterprise Analytics Dashboard",
    volumeCap: "Up to 5,000 pallets / mo",
    highlighted: true,
    cta: "Deploy Growth Fleet",
    features: [
      "Everything in Pilot / Regional",
      "Automated Grocery POS dynamic shelf-tag markdowns",
      "Carrier lane performance & shrink benchmarking",
      "Food-bank partner rescue API routing",
      "Multi-DC category manager analytics suite",
    ],
  },
  {
    name: "Enterprise Network",
    tagline: "For national grocers & global cold-chain operators running multi-DC fleets.",
    perPallet: "$1.50",
    monthlySaas: "$1,899",
    monthlyLabel: "/ mo Multi-DC Command Suite",
    volumeCap: "5,000+ pallets / mo (volume floor)",
    highlighted: false,
    cta: "Contact Enterprise Sales",
    features: [
      "Everything in Growth Fleet",
      "Custom SKU biochemical decay model calibration",
      "Bi-directional ERP, WMS & TMS integrations",
      "Dedicated cloud-isolated inference cluster",
      "99.95% uptime SLA & 24/7 engineering support",
    ],
  },
];

export function PricingSection() {
  const [palletsPerMonth, setPalletsPerMonth] = useState(1500);

  const estimatedUnitRate =
    palletsPerMonth <= 500 ? 2.95 : palletsPerMonth <= 5000 ? 1.95 : 1.5;
  const estimatedSaas =
    palletsPerMonth <= 500 ? 0 : palletsPerMonth <= 5000 ? 499 : 1899;
  const estimatedTotal = Math.round(palletsPerMonth * estimatedUnitRate + estimatedSaas);

  return (
    <section
      id="pricing"
      className="relative py-20 sm:py-28 border-t border-slate-200/80 dark:border-slate-800/80 telemetry-grid"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-mono uppercase tracking-widest text-emerald-700 dark:text-emerald-300">
            Transparent Hybrid Pricing
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
            Pay Per Tracked Pallet, Scale With{" "}
            <span className="text-cyan-600 dark:text-cyan-400">Retail Analytics</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Simple micro-fees per tracked pallet trip ($1.50–$2.95) paired with optional
            distribution center and category-level analytics subscriptions.
          </p>
        </div>

        {/* Interactive Pallet Estimator */}
        <div className="mt-10 max-w-3xl mx-auto hud-panel rounded-2xl p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Monthly Volume Estimator
              </div>
              <div className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white tabular-nums">
                {palletsPerMonth.toLocaleString()} pallet trips / month
              </div>
            </div>
            <div className="text-left sm:text-right">
              <div className="font-mono text-xs text-slate-500 dark:text-slate-400">
                Est. Monthly Investment (${estimatedUnitRate.toFixed(2)}/pallet + ${estimatedSaas}/mo)
              </div>
              <div className="font-mono text-2xl font-bold text-cyan-600 dark:text-cyan-400 tabular-nums">
                ${estimatedTotal.toLocaleString()}{" "}
                <span className="text-xs font-normal text-slate-500">/ mo</span>
              </div>
            </div>
          </div>

          <input
            type="range"
            min={100}
            max={10000}
            step={100}
            value={palletsPerMonth}
            onChange={(e) => setPalletsPerMonth(Number(e.target.value))}
            aria-label="Estimated monthly pallet trips"
            className="mt-4 w-full accent-cyan-500 cursor-pointer"
          />
          <div className="flex justify-between font-mono text-[11px] text-slate-400 mt-1">
            <span>100 pallets</span>
            <span>2,500 pallets</span>
            <span>5,000 pallets</span>
            <span>10,000+ pallets</span>
          </div>
        </div>

        {/* 3-Tier Cards */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {TIERS.map((tier, idx) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`relative rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all ${
                tier.highlighted
                  ? "hud-panel glow-cyan border-2 border-cyan-500/60 dark:border-cyan-400/60 shadow-2xl"
                  : "hud-panel"
              }`}
            >
              {tier.highlighted && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500 px-3.5 py-1 text-xs font-mono font-bold uppercase tracking-wider text-slate-950 shadow">
                  <Sparkles className="h-3.5 w-3.5" />
                  Most Popular
                </div>
              )}

              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                  {tier.volumeCap}
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {tier.name}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {tier.tagline}
                </p>

                <div className="mt-6 pb-6 border-b border-slate-200/80 dark:border-slate-800">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-mono text-4xl font-bold text-slate-900 dark:text-white tabular-nums">
                      {tier.perPallet}
                    </span>
                    <span className="text-sm text-slate-500 dark:text-slate-400">
                      / pallet trip
                    </span>
                  </div>
                  <div className="mt-1.5 font-mono text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                    + {tier.monthlySaas} {tier.monthlyLabel}
                  </div>
                </div>

                <ul className="mt-6 space-y-3">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                      <Check className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                className={`mt-8 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all ${
                  tier.highlighted
                    ? "bg-cyan-600 dark:bg-cyan-500 text-white dark:text-[#040811] hover:bg-cyan-700 dark:hover:bg-cyan-400 shadow-lg shadow-cyan-500/20"
                    : "border border-slate-300 dark:border-cyan-500/30 bg-white/70 dark:bg-[#060D1A] text-slate-900 dark:text-white hover:border-cyan-500"
                }`}
              >
                {tier.cta}
                <ArrowRight className="h-4 w-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
