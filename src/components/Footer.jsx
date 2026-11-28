import React from "react";
import { NAV_LINKS, SITE_META, SOCIAL_LINKS } from "../data/portfolioData";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#09090b] py-12 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <a
            href="#home"
            className="font-serif font-bold text-2xl tracking-tight text-[#f4f4f0] hover:opacity-90 transition-opacity"
          >
            SK<span className="text-emerald-400">dev.</span>
          </a>
          <p className="font-mono text-xs text-zinc-500 mt-1.5">
            © {currentYear} {SITE_META.name}. Built with React, Tailwind CSS
            &amp; Framer Motion.
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs uppercase tracking-wider text-zinc-400 hover:text-[#f4f4f0] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          {SOCIAL_LINKS.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-zinc-400 hover:text-emerald-400 transition-colors"
            >
              {social.name} ↗
            </a>
          ))}
          <a
            href="#home"
            aria-label="Back to top"
            className="font-mono text-xs px-3 py-1.5 rounded-full border border-white/10 text-zinc-300 hover:border-emerald-400/50 hover:text-emerald-400 transition-colors"
          >
            Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
