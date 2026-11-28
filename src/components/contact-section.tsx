"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Send, CheckCircle2 } from "lucide-react";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 border-t border-slate-200/80 dark:border-slate-800/80 telemetry-grid"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Direct Contact Details (Strictly Email & Phone Only) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-mono uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
              Contact Us
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Ready to Cut Cold-Chain{" "}
              <span className="text-cyan-600 dark:text-cyan-400">Shrinkage?</span>
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Reach out directly to schedule a live pallet telemetry pilot or discuss integration
              with your 3PL fleet and retail POS systems.
            </p>

            <div className="space-y-4 pt-2">
              <a
                href="mailto:chukwubuikem@perishiq.site"
                className="hud-panel rounded-2xl p-4 flex items-center gap-4 hover:border-cyan-500/50 transition-colors"
              >
                <div className="h-11 w-11 rounded-xl bg-cyan-500/15 flex items-center justify-center text-cyan-600 dark:text-cyan-400 shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-mono text-xs uppercase text-slate-500 dark:text-slate-400">
                    Business Email
                  </div>
                  <div className="font-mono text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                    chukwubuikem@perishiq.site
                  </div>
                </div>
              </a>

              <a
                href="tel:+2347086259648"
                className="hud-panel rounded-2xl p-4 flex items-center gap-4 hover:border-cyan-500/50 transition-colors"
              >
                <div className="h-11 w-11 rounded-xl bg-emerald-500/15 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-mono text-xs uppercase text-slate-500 dark:text-slate-400">
                    Phone Number
                  </div>
                  <div className="font-mono text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                    +2347086259648
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Right: Interactive Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 hud-panel glow-cyan rounded-2xl p-6 sm:p-8"
          >
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="mx-auto h-14 w-14 rounded-full bg-emerald-500/15 flex items-center justify-center text-emerald-500">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                  Pilot Request Received
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                  Thank you for contacting PerishIQ. We will follow up via{" "}
                  <span className="font-mono text-cyan-600 dark:text-cyan-400">
                    chukwubuikem@perishiq.site
                  </span>{" "}
                  shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 inline-flex items-center rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-mono font-medium text-slate-700 dark:text-slate-300 hover:border-cyan-500 cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Alex Mercer"
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-[#060D1A] px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5"
                    >
                      Work Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="alex@freshchain.com"
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-[#060D1A] px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="block font-mono text-xs uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5"
                  >
                    Company / Fleet Volume
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    placeholder="e.g. Regional Grocer • 1,200 pallets/mo"
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-[#060D1A] px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    placeholder="Tell us about your perishable SKUs, reefer lanes, or POS markdown goals..."
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-[#060D1A] px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-600 dark:bg-cyan-500 px-6 py-3.5 text-sm font-semibold text-white dark:text-[#040811] hover:bg-cyan-700 dark:hover:bg-cyan-400 transition-colors shadow-lg shadow-cyan-500/20 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  Request Pilot Briefing
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
