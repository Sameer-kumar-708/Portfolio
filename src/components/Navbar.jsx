import React, { useState, useEffect } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS, SITE_META, EASE_EDITORIAL } from "../data/portfolioData";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <Motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#09090b]/85 backdrop-blur-md border-b border-white/10 py-3.5"
          : "bg-transparent py-5"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between"
      >
        {/* Brand */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-md"
        >
          <span className="font-serif font-bold text-2xl tracking-tight text-[#f4f4f0] transition-colors">
            SK<span className="text-emerald-400">dev.</span>
          </span>
          <span className="hidden sm:inline-block font-mono text-[11px] uppercase tracking-widest text-zinc-500 border-l border-white/15 pl-2.5">
            {SITE_META.name}
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="group relative flex items-center gap-1.5 text-sm text-zinc-400 hover:text-[#f4f4f0] transition-colors py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded"
              >
                <span className="font-mono text-[10px] text-emerald-400/70 group-hover:text-emerald-400 transition-colors">
                  {item.index}
                </span>
                <span>{item.label}</span>
                <span className="absolute bottom-0 left-0 w-0 h-px bg-emerald-400 transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <a
            href={SITE_META.resumeUrl}
            download
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/[0.03] hover:bg-emerald-400 hover:text-[#09090b] hover:border-emerald-400 text-xs font-mono uppercase tracking-wider text-[#f4f4f0] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <span>Resume</span>
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 4v12m0 0l-4-4m4 4l4-4M4 20h16"
              />
            </svg>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden p-2 rounded-lg border border-white/10 bg-white/[0.03] text-[#f4f4f0] hover:border-white/25 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <div className="w-5 h-4 flex flex-col justify-between">
              <span
                className={`block h-px w-full bg-current transition-transform duration-300 ${
                  isOpen ? "translate-y-[7.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-px w-full bg-current transition-opacity duration-200 ${
                  isOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`block h-px w-full bg-current transition-transform duration-300 ${
                  isOpen ? "-translate-y-[7.5px] -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <Motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
            className="lg:hidden overflow-hidden bg-[#09090b]/95 backdrop-blur-xl border-b border-white/10"
          >
            <div className="max-w-7xl mx-auto px-5 py-6 flex flex-col gap-2">
              {NAV_LINKS.map((item, idx) => (
                <Motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04, duration: 0.25 }}
                  className="flex items-center justify-between py-3 px-3 rounded-lg text-zinc-300 hover:text-[#f4f4f0] hover:bg-white/[0.04] transition-colors"
                >
                  <span className="font-serif text-2xl">{item.label}</span>
                  <span className="font-mono text-xs text-emerald-400">
                    {item.index}
                  </span>
                </Motion.a>
              ))}
              <a
                href={SITE_META.resumeUrl}
                download
                onClick={() => setIsOpen(false)}
                className="mt-3 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-emerald-400 text-[#09090b] font-mono text-xs uppercase tracking-wider font-medium"
              >
                Download Resume
              </a>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </Motion.header>
  );
};

export default Navbar;
