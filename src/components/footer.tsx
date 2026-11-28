"use client";

import React from "react";
import { BrandLogo } from "./brand-logo";

export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 dark:border-slate-800 bg-white/60 dark:bg-[#040811] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <BrandLogo />

        <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-600 dark:text-slate-400">
          <a href="#home" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
            Home
          </a>
          <a href="#how-it-works" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
            How It Works
          </a>
          <a href="#pricing" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
            Pricing
          </a>
          <a href="#about" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
            About Us
          </a>
          <a href="#contact" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
            Contact
          </a>
        </nav>

        <p className="font-mono text-xs text-slate-500 dark:text-slate-500">
          © {new Date().getFullYear()} PerishIQ. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
