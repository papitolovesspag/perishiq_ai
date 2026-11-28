"use client";

import React from "react";
import { motion } from "framer-motion";
import { Target, Sparkles } from "lucide-react";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 border-t border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Mission Statement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-mono uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
              <Target className="h-3.5 w-3.5" />
              Our Mission
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Eliminating Cold-Chain Waste Through{" "}
              <span className="text-emerald-600 dark:text-emerald-400">
                Biochemical Intelligence
              </span>
            </h2>

            <div className="space-y-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              <p>
                PerishIQ exists to close the blind spot between refrigerated freight and the retail
                grocery shelf. Every year, roughly one-third of all perishable food is lost before
                it reaches a table—not because logistics teams lack effort, but because they rely
                on static printed dates and reactive post-trip data dumps.
              </p>
              <p>
                Our platform unifies pallet-level IoT sensor fusion, kinetic Arrhenius decay
                modeling, and automated 3PL rerouting with point-of-sale dynamic markdowns. Our
                objective is simple: protect razor-thin grocer margins, slash preventable food
                shrinkage, and ensure fresh food reaches consumers or community food banks before
                it spoils.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="hud-panel rounded-xl p-4">
                <div className="font-mono text-xs uppercase text-slate-500 dark:text-slate-400">
                  Core Focus
                </div>
                <div className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                  Reefer-to-POS AI
                </div>
              </div>
              <div className="hud-panel rounded-xl p-4">
                <div className="font-mono text-xs uppercase text-slate-500 dark:text-slate-400">
                  Data Advantage
                </div>
                <div className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                  SKU Decay Network Effects
                </div>
              </div>
            </div>
          </motion.div>

          {/* Single Founder / CEO Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="hud-panel glow-cyan rounded-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between pb-5 border-b border-slate-200/80 dark:border-slate-800">
                <span className="font-mono text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
                  Founder &amp; Leadership
                </span>
                <Sparkles className="h-4 w-4 text-emerald-500" />
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-6 items-start">
                {/* Founder Portrait */}
                <div className="relative h-40 w-36 shrink-0 rounded-2xl overflow-hidden border border-cyan-500/30 shadow-lg bg-slate-100 dark:bg-[#060D1A]">
                  <img
                    src="/founder.jpg"
                    alt="Chukwubuikem — Founder and CEO of PerishIQ"
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                {/* Founder Biography */}
                <div className="space-y-3 flex-1">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                      Chukwubuikem
                    </h3>
                    <p className="font-mono text-xs text-cyan-600 dark:text-cyan-400 mt-0.5">
                      Founder &amp; CEO • PerishIQ
                    </p>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Chukwubuikem is a software engineer and AI systems builder focused on applying
                    real-time telemetry and machine learning to physical supply-chain bottlenecks.
                    Seeing how micro-temperature excursions silently destroy perishable inventory
                    while grocers operate on razor-thin margins, he founded PerishIQ to replace
                    static expiration dates with dynamic biochemical shelf-life intelligence—connecting
                    refrigerated freight directly to retail point-of-sale decisions.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
