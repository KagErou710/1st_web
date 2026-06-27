"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "../../context/LanguageContext";
import { Shield, Sparkles, MapPin, Building, Globe, MessageSquare, ArrowRight } from "lucide-react";

export default function CompanyPage() {
  const { t, language } = useLanguage();

  return (
    <div className="py-16 md:py-24 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-20 flex flex-col gap-4 max-w-2xl mx-auto">
        <span className="text-xs uppercase font-extrabold tracking-widest text-gold">{t.nav.company}</span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
          <span className="text-gradient-gold">{t.company.title}</span>
        </h1>
        <p className="text-sm text-slate-text leading-relaxed">
          {t.company.subtitle}
        </p>
        <div className="w-16 h-1 bg-gold mx-auto mt-2 rounded" />
      </div>

      {/* Grid Layout: Profile & Info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        {/* Left Side: Mission & Values */}
        <div className="flex flex-col gap-8">
          <div className="glass-panel p-8 rounded-3xl border-gold/15 relative overflow-hidden flex flex-col gap-4 shadow-lg">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full blur-2xl pointer-events-none" />
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-gold" />
              <span>{t.company.missionTitle}</span>
            </h2>
            <p className="text-xs text-slate-light leading-relaxed whitespace-pre-line">
              {t.company.missionDesc}
            </p>
          </div>

          <div className="glass-panel p-8 rounded-3xl border-gold/15 relative overflow-hidden flex flex-col gap-4 shadow-lg">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full blur-2xl pointer-events-none" />
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Shield className="w-5 h-5 text-gold" />
              <span>{t.company.securityTitle}</span>
            </h2>
            <p className="text-xs text-slate-light leading-relaxed whitespace-pre-line">
              {t.company.securityDesc}
            </p>
          </div>
        </div>

        {/* Right Side: Corporate Table Profile */}
        <div className="glass-panel p-8 md:p-10 rounded-3xl border-slate-text/10 flex flex-col justify-between shadow-lg">
          <div>
            <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2 border-b border-slate-text/10 pb-4">
              <Building className="w-5 h-5 text-gold" />
              <span>{language === "ja" ? "概要・プロフィール" : "Business Profile"}</span>
            </h2>

            <dl className="flex flex-col gap-6">
              <div>
                <dt className="text-[10px] uppercase font-bold tracking-widest text-gold mb-1">
                  {t.company.operatorLabel}
                </dt>
                <dd className="text-xs font-semibold text-white">
                  {t.company.operatorValue}
                </dd>
              </div>

              <div>
                <dt className="text-[10px] uppercase font-bold tracking-widest text-gold mb-1">
                  {t.company.businessLabel}
                </dt>
                <dd className="text-xs text-slate-bright leading-relaxed">
                  {t.company.businessValue}
                </dd>
              </div>

              <div>
                <dt className="text-[10px] uppercase font-bold tracking-widest text-gold mb-1">
                  {t.company.addressLabel}
                </dt>
                <dd className="text-xs text-slate-bright flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gold shrink-0" />
                  <span>{t.company.addressValue}</span>
                </dd>
              </div>

              <div>
                <dt className="text-[10px] uppercase font-bold tracking-widest text-gold mb-1">
                  {t.company.contactLabel}
                </dt>
                <dd className="text-xs text-slate-bright">
                  {t.company.contactValue}
                </dd>
              </div>
            </dl>
          </div>

          <div className="border-t border-slate-text/5 pt-8 mt-8 flex flex-wrap gap-4 text-xs text-slate-text justify-between items-center">
            <span>Establishment: 2026</span>
            <span className="text-gold font-semibold">* Operating internationally in JST/ICT</span>
          </div>
        </div>
      </div>

      {/* Visual Map Section */}
      <section className="max-w-7xl mx-auto mb-20">
        <h2 className="text-xs uppercase font-extrabold tracking-widest text-gold mb-4 text-center">
          {language === "ja" ? "主要エリア" : "Operational Core Hub"}
        </h2>
        <div className="glass-panel p-2 rounded-2xl border-slate-text/10 shadow-[0_10px_35px_-15px_rgba(2,12,27,0.8)] overflow-hidden h-[300px] md:h-[400px] relative flex items-center justify-center bg-[#0d1f3d]">
          {/* Simulated Dark Google Map graphic */}
          <div className="absolute inset-0 bg-[#0c182c] flex flex-col items-center justify-center p-8 text-center bg-radial from-navy-card to-navy-dark">
            {/* Grid overlay */}
            <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#8892b0_1px,transparent_1px),linear-gradient(to_bottom,#8892b0_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

            {/* Glowing Map pin */}
            <div className="relative mb-4 flex items-center justify-center">
              <div className="absolute w-12 h-12 rounded-full bg-gold/20 border border-gold/40 animate-ping" />
              <div className="w-10 h-10 rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center relative">
                <MapPin className="w-5 h-5 text-gold" />
              </div>
            </div>

            <h3 className="text-sm font-bold text-white mb-2">Bangkok, Thailand</h3>
            <p className="max-w-md text-xs text-slate-text leading-relaxed">
              {language === "ja"
                ? "タイ国内（バンコク等）の現地ヒアリング対応はもちろん、日本国内のクライアント様ともビデオチャットを通じ、円滑に制作・開発業務を行っています。"
                : "While our physical operations core is based in Bangkok, we collaborate closely with clients across Japan and other international countries using Zoom and LINE."}
            </p>
          </div>
        </div>
      </section>

      {/* Target Audience Summary Callout */}
      <section className="glass-panel p-8 md:p-12 rounded-3xl border-gold/15 relative overflow-hidden text-center max-w-4xl mx-auto">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center gap-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Globe className="w-5 h-5 text-gold" />
            <span>{language === "ja" ? "日本とタイを繋ぐビジネスの架け橋に" : "Connecting Japan & Thailand Businesses"}</span>
          </h2>
          <p className="text-xs text-slate-text leading-relaxed">
            {language === "ja"
              ? "私たちは、個人事業主・フリーランスから小規模店舗（飲食店、美容サロン、整体院等）、士業、EC運営者、そしてタイ進出日系企業・日本とタイを跨ぐビジネス事業者の皆様をサポートします。多言語対応からSEO、セキュリティ、保守運用まで一貫して支援可能です。"
              : "We support sole proprietors, local shops (restaurants, beauty salons, health clinics), legal services, e-commerce owners, Japanese firms launching in Bangkok, and operators running bilateral trade systems between Japan & Thailand."}
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-gold hover:bg-gold-hover text-navy-dark px-8 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-[0_4px_15px_rgba(212,175,55,0.2)]"
            >
              <span>{t.nav.contact}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href="https://line.me"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 rounded-full bg-[#06C755] hover:bg-[#05b04b] text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2"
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
