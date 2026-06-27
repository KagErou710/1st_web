"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "../context/LanguageContext";
import { Language } from "../locales/translations";
import { Menu, X, Globe, MessageSquare } from "lucide-react";

export const Header: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Monitor scroll for header background styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/services", label: t.nav.services },
    { href: "/pricing", label: t.nav.pricing },
    { href: "/works", label: t.nav.works },
    { href: "/blog", label: t.nav.blog },
    { href: "/company", label: t.nav.company },
  ];

  const handleLangChange = (lang: Language) => {
    setLanguage(lang);
  };

  const isLinkActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "py-3 bg-navy-dark/85 backdrop-blur-md shadow-[0_10px_30px_-10px_rgba(2,12,27,0.8)] border-b border-gold/10"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="group flex items-center gap-2" onClick={() => setIsOpen(false)}>
          <span className="text-xl font-bold tracking-wider text-white">
            WEB<span className="text-gold font-light">&</span>SYSTEM
          </span>
          <span className="text-xs bg-gold/10 text-gold px-2 py-0.5 rounded border border-gold/25 hidden sm:inline">
            GLOBAL
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`text-sm font-medium tracking-wide transition-colors duration-300 relative py-1 group ${
                    isLinkActive(link.href)
                      ? "text-gold"
                      : "text-slate-light hover:text-white"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 w-full h-[1.5px] bg-gold origin-left transition-transform duration-300 ${
                      isLinkActive(link.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              </li>
            ))}
          </ul>

          {/* Vertical Separator */}
          <div className="h-5 w-[1px] bg-slate-text/30" />

          {/* Language Selector (Pills) */}
          <div className="flex items-center gap-1.5 bg-navy-card/85 p-1 rounded-full border border-slate-text/10">
            {(["ja", "en", "th"] as Language[]).map((lang) => (
              <button
                key={lang}
                onClick={() => handleLangChange(lang)}
                className={`text-[11px] font-semibold tracking-wider px-3 py-1 rounded-full uppercase transition-all duration-300 ${
                  language === lang
                    ? "bg-gold text-navy-dark shadow-[0_2px_8px_rgba(212,175,55,0.4)]"
                    : "text-slate-light hover:text-white hover:bg-navy-light/50"
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          {/* CTA Contact Button */}
          <Link
            href="/contact"
            className="flex items-center gap-1.5 bg-transparent hover:bg-gold text-gold hover:text-navy-dark border border-gold hover:border-gold px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 hover:shadow-[0_4px_20px_rgba(212,175,55,0.25)]"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            {t.nav.contact}
          </Link>
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-4 lg:hidden">
          {/* Mobile Language Switches */}
          <div className="flex items-center gap-1 bg-navy-card/80 p-0.5 rounded-full border border-slate-text/10">
            {(["ja", "en", "th"] as Language[]).map((lang) => (
              <button
                key={lang}
                onClick={() => handleLangChange(lang)}
                className={`text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-full uppercase transition-all duration-300 ${
                  language === lang ? "bg-gold text-navy-dark" : "text-slate-light"
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          {/* Hamburger Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-slate-light hover:text-white focus:outline-none p-1 rounded hover:bg-navy-card border border-transparent hover:border-slate-text/10 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6 text-gold" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <div
        className={`fixed inset-0 top-[57px] bg-navy-dark/95 backdrop-blur-lg z-40 transition-all duration-300 lg:hidden flex flex-col justify-between ${
          isOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full pointer-events-none"
        }`}
      >
        <div className="px-8 py-8 flex flex-col gap-6">
          <ul className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`text-lg font-medium block py-2 border-b border-slate-text/10 transition-colors ${
                    isLinkActive(link.href) ? "text-gold" : "text-slate-bright hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className={`text-lg font-medium block py-2 border-b border-slate-text/10 transition-colors ${
                  isLinkActive("/contact") ? "text-gold" : "text-slate-bright hover:text-white"
                }`}
              >
                {t.nav.contact}
              </Link>
            </li>
          </ul>
        </div>

        {/* Mobile Drawer Footer */}
        <div className="p-8 border-t border-slate-text/10 bg-navy-card/40 flex flex-col gap-4 text-center">
          <p className="text-xs text-slate-text">{t.footer.desc}</p>
          <div className="flex justify-center gap-4 text-xs text-slate-light font-medium">
            <a href="https://facebook.com" className="hover:text-gold transition-colors">Facebook</a>
            <span>•</span>
            <a href="https://instagram.com" className="hover:text-gold transition-colors">Instagram</a>
            <span>•</span>
            <a href="https://line.me" className="hover:text-gold transition-colors text-emerald-400">LINE Official</a>
          </div>
        </div>
      </div>
    </header>
  );
};
export default Header;
