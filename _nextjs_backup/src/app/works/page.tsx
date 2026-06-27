"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "../../context/LanguageContext";
import { Lock, FileText, ArrowRight, EyeOff, Layout, Cpu, Globe } from "lucide-react";

export default function WorksPage() {
  const { t, language } = useLanguage();

  const mockPlaceholders = [
    {
      title: language === "ja" ? "タイ進出支援 多言語コーポレートサイト" : "Multilingual Corporate Portal (TH/JP/EN)",
      category: language === "ja" ? "ホームページ制作" : "Website Production",
      industry: language === "ja" ? "コンサルティング業" : "Consulting Agency",
      icon: <Globe className="w-5 h-5 text-gold" />,
    },
    {
      title: language === "ja" ? "製造業向け見積依頼(RFQ)管理システム" : "RFQ & Quotation Workflow System",
      category: language === "ja" ? "システム開発" : "System Development",
      industry: language === "ja" ? "精密機械部品メーカー" : "Precision Machining Manufacturer",
      icon: <Cpu className="w-5 h-5 text-gold" />,
    },
    {
      title: language === "ja" ? "飲食店向け店舗紹介・予約獲得LP" : "Restaurant Reservation Landing Page",
      category: language === "ja" ? "ホームページ制作" : "Website Production",
      industry: language === "ja" ? "日系飲食チェーン" : "Japanese Restaurant Chain",
      icon: <Layout className="w-5 h-5 text-gold" />,
    },
  ];

  return (
    <div className="py-16 md:py-24 px-6 md:px-12 max-w-7xl mx-auto min-h-[75vh] flex flex-col justify-center">
      {/* Header */}
      <div className="text-center mb-16 flex flex-col gap-4 max-w-2xl mx-auto">
        <span className="text-xs uppercase font-extrabold tracking-widest text-gold">{t.nav.works}</span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
          <span className="text-gradient-gold">{t.works.title}</span>
        </h1>
        <p className="text-sm text-slate-text leading-relaxed">
          {t.works.subtitle}
        </p>
        <div className="w-16 h-1 bg-gold mx-auto mt-2 rounded" />
      </div>

      {/* Main Preparing Banner Card */}
      <div className="max-w-4xl mx-auto w-full glass-panel p-8 md:p-12 rounded-3xl border-gold/20 text-center relative overflow-hidden mb-16 shadow-[0_15px_40px_-20px_rgba(2,12,27,0.9)]">
        {/* Glow */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center gap-6">
          <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/25 flex items-center justify-center animate-float">
            <Lock className="w-6 h-6 text-gold" />
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-wide">
            {t.works.preparing}
          </h2>

          <p className="text-xs text-slate-light leading-relaxed whitespace-pre-line">
            {t.works.preparingDesc}
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
            <Link
              href="/contact?subject=request_portfolio"
              className="inline-flex items-center gap-2 bg-gold hover:bg-gold-hover text-navy-dark px-8 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-[0_4px_15px_rgba(212,175,55,0.2)]"
            >
              <span>{language === "ja" ? "実績の個別開示を依頼する" : "Request Private Portfolio"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/"
              className="px-8 py-3 rounded-full border border-slate-text/30 hover:border-gold text-slate-light hover:text-gold text-xs font-bold uppercase tracking-wider transition-colors duration-300"
            >
              {t.works.ctaHome}
            </Link>
          </div>
        </div>
      </div>

      {/* Visual Placeholder Cards Grid (Blurred / Confidential concept) */}
      <div className="max-w-5xl mx-auto w-full">
        <h3 className="text-xs uppercase font-extrabold tracking-widest text-slate-text text-center mb-8 flex items-center justify-center gap-2">
          <EyeOff className="w-4 h-4 text-gold/60" />
          <span>{language === "ja" ? "実績プレビュー (非公開案件を含む)" : "Upcoming Case Studies Preview"}</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {mockPlaceholders.map((mock, idx) => (
            <div
              key={idx}
              className="glass-panel p-6 rounded-2xl border-slate-text/10 relative overflow-hidden select-none filter blur-[1.5px] hover:blur-0 transition-all duration-500 group"
            >
              {/* Blur mask overlay */}
              <div className="absolute inset-0 bg-navy-dark/40 backdrop-blur-[0.5px] z-10 flex flex-col items-center justify-center group-hover:opacity-0 transition-opacity duration-500">
                <span className="text-[10px] font-bold text-gold uppercase tracking-widest bg-navy-card px-3 py-1.5 rounded-full border border-gold/15 shadow">
                  Coming Soon
                </span>
              </div>

              <div className="relative z-0 flex flex-col justify-between h-[180px]">
                <div>
                  <div className="flex items-center justify-between text-[10px] text-slate-text mb-4">
                    <span>{mock.industry}</span>
                    <span className="bg-navy-light px-2 py-0.5 rounded text-slate-light">
                      {mock.category}
                    </span>
                  </div>
                  <div className="flex items-start gap-3 mt-2">
                    <div className="w-8 h-8 rounded-lg bg-gold/10 flex items-center justify-center shrink-0 border border-gold/15">
                      {mock.icon}
                    </div>
                    <h4 className="text-sm font-bold text-white leading-snug">
                      {mock.title}
                    </h4>
                  </div>
                </div>

                <div className="border-t border-slate-text/5 pt-4 flex items-center justify-between text-[11px] text-slate-text">
                  <span className="flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5 text-gold/40" />
                    <span>{language === "ja" ? "課題と解決策" : "Challenge & Solution"}</span>
                  </span>
                  <span className="text-gold/40">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
