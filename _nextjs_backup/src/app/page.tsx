"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";
import CanvasParticles from "../components/CanvasParticles";
import ScrollReveal from "../components/ScrollReveal";
import {
  Layout,
  Cpu,
  TrendingUp,
  ShieldCheck,
  ArrowRight,
  Check,
  ChevronRight,
  MessageSquare,
  Sparkles,
  Heart,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

export default function TopPage() {
  const { t, language } = useLanguage();

  // Pick service icons
  const getServiceIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Layout className="w-6 h-6 text-gold" />;
      case 1:
        return <Cpu className="w-6 h-6 text-gold" />;
      case 2:
        return <TrendingUp className="w-6 h-6 text-gold" />;
      case 3:
        return <ShieldCheck className="w-6 h-6 text-gold" />;
      default:
        return <Layout className="w-6 h-6 text-gold" />;
    }
  };

  return (
    <div className="relative w-full">
      {/* 1. Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden border-b border-gold/10 px-6 py-24 md:py-32">
        {/* Interactive Canvas Background */}
        <CanvasParticles />

        {/* Ambient Glows */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-navy-light/40 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-5xl mx-auto text-center z-10 flex flex-col items-center gap-6 animate-fade-in-up">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-navy-card/80 border border-gold/20 text-xs font-semibold uppercase tracking-wider text-gold shadow-[0_4px_12px_rgba(212,175,55,0.08)] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.hero.badge}</span>
          </div>

          {/* Catchphrase */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
            {language === "ja" ? (
              <>
                あなたのビジネスを
                <br className="sm:hidden" />
                <span className="text-gradient-gold">世界へ。</span>
              </>
            ) : (
              <span className="text-gradient-gold">{t.hero.title}</span>
            )}
          </h1>

          {/* Subcopy */}
          <p className="max-w-2xl text-base sm:text-lg text-slate-light leading-relaxed font-normal">
            {t.hero.subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-6 w-full sm:w-auto">
            <Link
              href="/contact"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gold hover:bg-gold-hover text-navy-dark font-semibold text-sm tracking-wide transition-all duration-300 text-center shadow-[0_4px_25px_rgba(212,175,55,0.35)] hover:shadow-[0_4px_30px_rgba(212,175,55,0.5)] transform hover:-translate-y-0.5"
            >
              {t.hero.ctaContact}
            </Link>
            <a
              href="https://line.me"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#06C755] hover:bg-[#05b04b] text-white font-semibold text-sm tracking-wide transition-all duration-300 text-center flex items-center justify-center gap-2 shadow-[0_4px_25px_rgba(6,199,85,0.2)] hover:shadow-[0_4px_30px_rgba(6,199,85,0.35)] transform hover:-translate-y-0.5"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              {t.hero.ctaLine}
            </a>
            <Link
              href="/contact?service=consultation"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-navy-card/80 hover:bg-navy-light text-white border border-slate-text/25 hover:border-gold/50 font-semibold text-sm tracking-wide transition-all duration-300 text-center transform hover:-translate-y-0.5"
            >
              {t.hero.ctaFree}
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Small Business Support & Problem Checklist Section */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-b border-gold/10 relative">
        {/* Decorative background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-gold/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Support Message */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <ScrollReveal>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/10 border border-gold/20 text-xs font-semibold tracking-wider text-gold shadow-sm">
                <Heart className="w-3.5 h-3.5 fill-gold text-gold" />
                <span>{t.support.badge}</span>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={100}>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                {t.support.title}
              </h2>
            </ScrollReveal>

            <ScrollReveal delayMs={200}>
              <p className="text-sm sm:text-base text-slate-light leading-relaxed font-normal">
                {t.support.description}
              </p>
            </ScrollReveal>

            <ScrollReveal delayMs={300} className="mt-2">
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="px-6 py-2.5 rounded-full bg-gold hover:bg-gold-hover text-navy-dark font-semibold text-xs tracking-wider transition-all duration-300 shadow-[0_4px_15px_rgba(212,175,55,0.25)]"
                >
                  {t.hero.ctaContact}
                </Link>
                <Link
                  href="/company"
                  className="px-6 py-2.5 rounded-full bg-navy-card/85 hover:bg-navy-light text-white border border-slate-text/20 font-semibold text-xs tracking-wider transition-all duration-300"
                >
                  {t.company.missionTitle}
                </Link>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Problem Checklist */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <ScrollReveal>
              <div className="flex flex-col gap-2">
                <h3 className="text-2xl font-bold text-white tracking-tight">
                  {t.support.problemsTitle}
                </h3>
                <p className="text-sm text-slate-text">
                  {t.support.problemsSubtitle}
                </p>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {t.support.items.map((item, index) => (
                <ScrollReveal key={index} delayMs={index * 100} durationMs={800}>
                  <div className="glass-panel glass-panel-hover p-6 rounded-2xl flex flex-col gap-4 border-slate-text/10 hover:border-gold/30 transition-all duration-300 h-full group">
                    {/* Problem Section */}
                    <div className="flex gap-3 items-start border-b border-slate-text/10 pb-4">
                      <div className="w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0">
                        <AlertCircle className="w-4 h-4 text-red-400" />
                      </div>
                      <p className="text-xs sm:text-[13px] text-slate-light font-medium leading-relaxed">
                        {item.problem}
                      </p>
                    </div>

                    {/* Solution Section */}
                    <div className="flex flex-col gap-2 pt-1">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                        <h4 className="text-xs sm:text-[13px] font-bold text-white group-hover:text-gold transition-colors duration-300">
                          {item.solutionTitle}
                        </h4>
                      </div>
                      <p className="text-xs text-slate-text leading-relaxed font-normal">
                        {item.solutionDesc}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services Section */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16 flex flex-col gap-3">
            <h2 className="text-xs uppercase font-extrabold tracking-widest text-gold">{t.services.title}</h2>
            <p className="text-2xl sm:text-3xl font-bold text-white">{t.services.subtitle}</p>
            <div className="w-12 h-1 bg-gold mx-auto mt-2 rounded" />
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              title: t.services.web,
              desc: t.services.webDesc,
              subs: t.services.webSub,
            },
            {
              title: t.services.system,
              desc: t.services.systemDesc,
              subs: t.services.systemSub,
            },
            {
              title: t.services.seo,
              desc: t.services.seoDesc,
              subs: t.services.seoSub,
            },
            {
              title: t.services.maintenance,
              desc: t.services.maintenanceDesc,
              subs: t.services.maintenanceSub,
            },
          ].map((service, index) => (
            <ScrollReveal key={index} delayMs={index * 150} durationMs={800} className="h-full">
              <div className="glass-panel glass-panel-hover p-8 rounded-2xl flex flex-col justify-between h-full group">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                    {getServiceIcon(index)}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-gold transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-text leading-relaxed mb-6 min-h-[80px]">
                    {service.desc}
                  </p>
                  <ul className="flex flex-col gap-2.5 mb-8 border-t border-slate-text/10 pt-5">
                    {service.subs.map((sub, sIdx) => (
                      <li key={sIdx} className="flex items-center gap-2 text-xs text-slate-light">
                        <Check className="w-3.5 h-3.5 text-gold shrink-0" />
                        <span>{sub}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-gold uppercase tracking-wider hover:text-white transition-colors"
                >
                  <span>{t.services.ctaDetail}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 4. Why Choose Us Section */}
      <section className="py-24 bg-navy-card/30 border-y border-gold/10 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16 flex flex-col gap-3">
              <h2 className="text-xs uppercase font-extrabold tracking-widest text-gold">{t.whyUs.title}</h2>
              <p className="text-2xl sm:text-3xl font-bold text-white">{t.whyUs.subtitle}</p>
              <div className="w-12 h-1 bg-gold mx-auto mt-2 rounded" />
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {[
              { title: t.whyUs.reason1Title, desc: t.whyUs.reason1Desc, number: "01" },
              { title: t.whyUs.reason2Title, desc: t.whyUs.reason2Desc, number: "02" },
              { title: t.whyUs.reason3Title, desc: t.whyUs.reason3Desc, number: "03" },
              { title: t.whyUs.reason4Title, desc: t.whyUs.reason4Desc, number: "04" },
            ].map((reason, index) => (
              <ScrollReveal key={index} delayMs={index * 150} distancePx={20} className="w-full">
                <div className="flex gap-6 items-start group">
                  <span className="text-4xl md:text-5xl font-light text-gold/20 font-mono tracking-tighter group-hover:text-gold/60 transition-colors duration-300">
                    {reason.number}
                  </span>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-lg font-bold text-white group-hover:text-gold transition-colors duration-300">
                      {reason.title}
                    </h3>
                    <p className="text-sm text-slate-text leading-relaxed">{reason.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Timeline Production Flow */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16 flex flex-col gap-3">
            <h2 className="text-xs uppercase font-extrabold tracking-widest text-gold">{t.flow.title}</h2>
            <p className="text-2xl sm:text-3xl font-bold text-white">{t.flow.subtitle}</p>
            <div className="w-12 h-1 bg-gold mx-auto mt-2 rounded" />
          </div>
        </ScrollReveal>

        <div className="relative timeline-line max-w-4xl mx-auto">
          {t.flow.steps.map((step, index) => (
            <div
              key={index}
              className={`relative flex flex-col md:flex-row md:justify-between items-start md:items-center mb-12 md:mb-16 last:mb-0 ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Timeline marker */}
              <div className="absolute left-[20px] md:left-1/2 w-8 h-8 rounded-full bg-navy-dark border-[2px] border-gold flex items-center justify-center -translate-x-[15px] md:-translate-x-1/2 z-10 shadow-[0_0_15px_rgba(212,175,55,0.3)]">
                <span className="text-[10px] font-bold text-gold">{index + 1}</span>
              </div>

              {/* Empty spacer on desktop to balance */}
              <div className="hidden md:block w-5/12" />

              {/* Content Panel */}
              <div className="w-full md:w-5/12 pl-12 md:pl-0">
                <ScrollReveal delayMs={100} distancePx={20}>
                  <div className="glass-panel p-6 rounded-xl hover:border-gold/35 transition-all duration-300">
                    <h3 className="text-base font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-xs text-slate-text leading-relaxed">{step.desc}</p>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Pricing Preview Section */}
      <section className="py-24 bg-navy-card/25 border-y border-gold/10 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16 flex flex-col gap-3">
              <h2 className="text-xs uppercase font-extrabold tracking-widest text-gold">{t.pricing.title}</h2>
              <p className="text-2xl sm:text-3xl font-bold text-white">{t.pricing.subtitle}</p>
              <div className="w-12 h-1 bg-gold mx-auto mt-2 rounded" />
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
            {/* Starter Plan */}
            <ScrollReveal delayMs={0} durationMs={800} className="h-full">
              <div className="glass-panel p-8 rounded-2xl flex flex-col justify-between border-slate-text/10 hover:border-gold/25 transition-all duration-300 h-full">
                <div>
                  <h3 className="text-base font-bold text-white mb-2">{t.pricing.starterTitle}</h3>
                  <p className="text-xs text-slate-text leading-relaxed mb-6">{t.pricing.starterDesc}</p>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-3xl font-bold text-gold">{t.pricing.starterPrice}</span>
                    <span className="text-xs text-slate-text">{t.pricing.starterPeriod}</span>
                  </div>
                  <ul className="flex flex-col gap-3 pt-6 border-t border-slate-text/5">
                    {t.pricing.starterFeatures.slice(0, 3).map((f, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-xs text-slate-light">
                        <Check className="w-4 h-4 text-gold shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/pricing"
                  className="mt-8 block w-full text-center py-2.5 rounded-lg border border-gold text-gold hover:bg-gold hover:text-navy-dark text-xs font-semibold uppercase tracking-wider transition-all duration-300"
                >
                  {t.pricing.ctaMore}
                </Link>
              </div>
            </ScrollReveal>

            {/* Standard Plan (Highlighted) */}
            <ScrollReveal delayMs={150} durationMs={800} className="h-full">
              <div className="glass-panel p-8 rounded-2xl flex flex-col justify-between border-gold/45 relative shadow-[0_15px_40px_-20px_rgba(212,175,55,0.2)] bg-[#112240]/80 h-full">
                {/* Popular badge */}
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gold text-navy-dark text-[10px] font-bold tracking-widest px-4 py-1 rounded-full uppercase shadow-md">
                  Popular
                </span>

                <div>
                  <h3 className="text-base font-bold text-white mb-2">{t.pricing.standardTitle}</h3>
                  <p className="text-xs text-slate-text leading-relaxed mb-6">{t.pricing.standardDesc}</p>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-3xl font-bold text-gold">{t.pricing.standardPrice}</span>
                    <span className="text-xs text-slate-text">{t.pricing.standardPeriod}</span>
                  </div>
                  <ul className="flex flex-col gap-3 pt-6 border-t border-slate-text/5">
                    {t.pricing.standardFeatures.slice(0, 3).map((f, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-xs text-slate-light">
                        <Check className="w-4 h-4 text-gold shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/pricing"
                  className="mt-8 block w-full text-center py-2.5 rounded-lg bg-gold hover:bg-gold-hover text-navy-dark text-xs font-semibold uppercase tracking-wider transition-all duration-300"
                >
                  {t.pricing.ctaMore}
                </Link>
              </div>
            </ScrollReveal>

            {/* Maintenance Plan */}
            <ScrollReveal delayMs={300} durationMs={800} className="h-full">
              <div className="glass-panel p-8 rounded-2xl flex flex-col justify-between border-slate-text/10 hover:border-gold/25 transition-all duration-300 h-full">
                <div>
                  <h3 className="text-base font-bold text-white mb-2">{t.pricing.maintenanceTitle}</h3>
                  <p className="text-xs text-slate-text leading-relaxed mb-6">{t.pricing.maintenanceDesc}</p>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-3xl font-bold text-gold">{t.pricing.maintenancePrice}</span>
                    <span className="text-xs text-slate-text">{t.pricing.maintenancePeriod}</span>
                  </div>
                  <ul className="flex flex-col gap-3 pt-6 border-t border-slate-text/5">
                    {t.pricing.maintenanceFeatures.slice(0, 3).map((f, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-xs text-slate-light">
                        <Check className="w-4 h-4 text-gold shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/pricing"
                  className="mt-8 block w-full text-center py-2.5 rounded-lg border border-gold text-gold hover:bg-gold hover:text-navy-dark text-xs font-semibold uppercase tracking-wider transition-all duration-300"
                >
                  {t.pricing.ctaMore}
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 7. Recent Blog Posts Section */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16 flex flex-col gap-3">
            <h2 className="text-xs uppercase font-extrabold tracking-widest text-gold">{t.blog.title}</h2>
            <p className="text-2xl sm:text-3xl font-bold text-white">{t.blog.recentTitle}</p>
            <div className="w-12 h-1 bg-gold mx-auto mt-2 rounded" />
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {t.blog.posts.map((post, index) => (
            <ScrollReveal key={post.id} delayMs={index * 150} durationMs={800} className="h-full">
              <article className="glass-panel glass-panel-hover p-6 rounded-2xl flex flex-col justify-between h-full group cursor-pointer">
                <div>
                  <div className="flex items-center justify-between text-[11px] text-slate-text mb-4">
                    <span>{post.date}</span>
                    <span className="bg-gold/10 text-gold px-2 py-0.5 rounded border border-gold/15">
                      {post.category}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white mb-3 group-hover:text-gold transition-colors duration-300 leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-xs text-slate-text leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                </div>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-gold uppercase tracking-wider group-hover:text-white transition-colors pt-4 border-t border-slate-text/5"
                >
                  <span>{t.blog.readMore}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 border border-slate-text/30 hover:border-gold px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider text-slate-light hover:text-gold transition-all duration-300"
          >
            <span>{t.nav.blog}</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 8. CTA / Contact Footer Section */}
      <section className="relative py-24 bg-gradient-to-b from-navy-dark to-[#020c1b] border-t border-gold/15 px-6 text-center overflow-hidden">
        {/* Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[150px] pointer-events-none" />

        <div className="relative max-w-4xl mx-auto z-10 flex flex-col items-center gap-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            {language === "ja" ? "ビジネスの可能性を、今すぐ広げましょう。" : "Let's expand your business potential today."}
          </h2>
          <p className="max-w-xl text-sm text-slate-light leading-relaxed">
            {t.contact.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 w-full sm:w-auto">
            <Link
              href="/contact"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gold hover:bg-gold-hover text-navy-dark font-semibold text-sm tracking-wide transition-all duration-300 text-center shadow-[0_4px_25px_rgba(212,175,55,0.3)]"
            >
              {t.nav.contact}
            </Link>
            <a
              href="https://line.me"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#06C755] hover:bg-[#05b04b] text-white font-semibold text-sm tracking-wide transition-all duration-300 text-center flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              {t.hero.ctaLine}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
