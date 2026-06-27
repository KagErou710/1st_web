"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";
import { MessageCircle, Mail, MapPin } from "lucide-react";

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/services", label: t.nav.services },
    { href: "/pricing", label: t.nav.pricing },
    { href: "/works", label: t.nav.works },
    { href: "/blog", label: t.nav.blog },
    { href: "/company", label: t.nav.company },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <footer className="bg-[#020c1b] border-t border-gold/15 pt-16 pb-8 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand Info */}
        <div className="flex flex-col gap-4">
          <Link href="/" className="text-xl font-bold tracking-wider text-white">
            WEB<span className="text-gold font-light">&</span>SYSTEM
          </Link>
          <p className="text-sm text-slate-text leading-relaxed">
            {t.footer.desc}
          </p>
        </div>

        {/* Sitemap / Links */}
        <div className="flex flex-col gap-4">
          <h4 className="text-xs font-bold uppercase tracking-widest text-gold">Sitemap</h4>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-slate-text hover:text-gold transition-colors duration-300"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col gap-4">
          <h4 className="text-xs font-bold uppercase tracking-widest text-gold">Contact</h4>
          <ul className="flex flex-col gap-3">
            <li className="flex items-center gap-2.5 text-sm text-slate-text">
              <Mail className="w-4 h-4 text-gold shrink-0" />
              <a href="mailto:info@websystem-th.com" className="hover:text-gold transition-colors">
                info@websystem-th.com
              </a>
            </li>
            <li className="flex items-center gap-2.5 text-sm text-slate-text">
              <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>LINE: @websystem-th</span>
            </li>
            <li className="flex items-start gap-2.5 text-sm text-slate-text">
              <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <span>Bangkok, Thailand</span>
            </li>
          </ul>
        </div>

        {/* SNS / Connect */}
        <div className="flex flex-col gap-4">
          <h4 className="text-xs font-bold uppercase tracking-widest text-gold">{t.footer.sns}</h4>
          <div className="flex items-center gap-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-navy-card hover:bg-gold hover:text-navy-dark text-slate-light border border-slate-text/10 hover:border-gold flex items-center justify-center transition-all duration-300 group"
              aria-label="Facebook Link"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 group-hover:scale-110 transition-transform">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-navy-card hover:bg-gold hover:text-navy-dark text-slate-light border border-slate-text/10 hover:border-gold flex items-center justify-center transition-all duration-300 group"
              aria-label="Instagram Link"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 group-hover:scale-110 transition-transform">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a
              href="https://line.me"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-navy-card hover:bg-emerald-500 hover:text-white text-slate-light border border-slate-text/10 hover:border-emerald-500 flex items-center justify-center transition-all duration-300 group"
              aria-label="LINE Link"
            >
              <MessageCircle className="w-4 h-4 group-hover:scale-110 transition-transform" />
            </a>
          </div>
          <p className="text-[11px] text-slate-text font-medium mt-1">
            * We respond within 24 hours on business days.
          </p>
        </div>
      </div>

      {/* Under Footer */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 border-t border-slate-text/5 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        <p className="text-xs text-slate-text">
          {t.footer.rights}
        </p>
        <div className="flex gap-6 text-xs text-slate-text">
          <Link href="/company" className="hover:text-gold transition-colors">Privacy Policy</Link>
          <Link href="/company" className="hover:text-gold transition-colors">Security Policy</Link>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
