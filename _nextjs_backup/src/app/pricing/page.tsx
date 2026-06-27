"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "../../context/LanguageContext";
import { Check, X, HelpCircle, ChevronDown, ChevronUp, MessageSquare, ArrowRight } from "lucide-react";

export default function PricingPage() {
  const { t, language } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const comparisonRows = [
    { name: language === "ja" ? "制作ページ数" : "Number of Pages", starter: "最大 3 ページ", standard: "5 〜 10 ページ", custom: "無制限 (応相談)" },
    { name: language === "ja" ? "デザイン設計" : "Design Customization", starter: "テンプレートベース", standard: "セミカスタム設計", custom: "完全フルカスタム" },
    { name: language === "ja" ? "スマートフォン最適化" : "Mobile Responsiveness", starter: true, standard: true, custom: true },
    { name: language === "ja" ? "お問い合わせフォーム" : "Contact Form", starter: true, standard: true, custom: true },
    { name: language === "ja" ? "SSL暗号化 (HTTPS)" : "SSL Encryption", starter: true, standard: true, custom: true },
    { name: language === "ja" ? "基本SEOメタ設定" : "Basic SEO Config", starter: true, standard: true, custom: true },
    { name: language === "ja" ? "ブログ・お知らせ機能" : "Blog / CMS Integration", starter: false, standard: true, custom: true },
    { name: language === "ja" ? "SNS連携 (FB/LINE)" : "Social Media Links", starter: false, standard: true, custom: true },
    { name: language === "ja" ? "多言語切り替え機能" : "Multilingual Toggle", starter: false, standard: true, custom: true },
    { name: language === "ja" ? "高度な内部SEO" : "Advanced On-page SEO", starter: false, standard: "オプション", custom: true },
    { name: language === "ja" ? "顧客管理・在庫連携" : "Custom DB / Admin Systems", starter: false, standard: false, custom: true },
  ];

  return (
    <div className="py-16 md:py-24 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-20 flex flex-col gap-4 max-w-2xl mx-auto">
        <span className="text-xs uppercase font-extrabold tracking-widest text-gold">{t.nav.pricing}</span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
          <span className="text-gradient-gold">{language === "ja" ? "料金プラン・費用" : "Pricing Plans"}</span>
        </h1>
        <p className="text-sm text-slate-text leading-relaxed">
          {language === "ja"
            ? "個人事業主・中小企業のお客様が導入しやすいよう、初期費用を抑えた明朗な料金設定にしています。ご要望に応じたカスタム提案も承ります。"
            : "Transparent and competitive pricing modeled to match single startups up to expanding corporations. We also structure custom development terms."}
        </p>
        <div className="w-16 h-1 bg-gold mx-auto mt-2 rounded" />
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-24">
        {/* Starter Plan */}
        <div className="glass-panel p-8 rounded-2xl flex flex-col justify-between border-slate-text/10 hover:border-gold/25 transition-all duration-300">
          <div>
            <span className="text-xs font-bold text-slate-light tracking-wider uppercase bg-navy-light px-3 py-1 rounded">
              Starter
            </span>
            <h2 className="text-xl font-bold text-white mt-4 mb-2">{t.pricing.starterTitle}</h2>
            <p className="text-xs text-slate-text leading-relaxed mb-6">{t.pricing.starterDesc}</p>
            <div className="flex items-baseline gap-1 mb-6 border-b border-slate-text/5 pb-6">
              <span className="text-4xl font-extrabold text-gold">{t.pricing.starterPrice}</span>
              <span className="text-xs text-slate-text">{t.pricing.starterPeriod}</span>
            </div>
            <ul className="flex flex-col gap-3">
              {t.pricing.starterFeatures.map((feature, i) => (
                <li key={i} className="flex items-center gap-2.5 text-xs text-slate-light">
                  <Check className="w-4 h-4 text-gold shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          <Link
            href={`/contact?plan=starter`}
            className="mt-8 block w-full text-center py-3 rounded-lg border border-gold/50 text-gold hover:bg-gold hover:text-navy-dark text-xs font-bold uppercase tracking-wider transition-all duration-300"
          >
            {t.pricing.ctaContact}
          </Link>
        </div>

        {/* Standard Plan (Highlighted) */}
        <div className="glass-panel p-8 rounded-2xl flex flex-col justify-between border-gold/45 relative shadow-[0_20px_40px_-20px_rgba(212,175,55,0.25)] bg-[#112240]/70">
          <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gold text-navy-dark text-[10px] font-bold tracking-widest px-4 py-1 rounded-full uppercase shadow-md">
            Recommend
          </span>

          <div>
            <span className="text-xs font-bold text-gold tracking-wider uppercase bg-gold/10 px-3 py-1 rounded border border-gold/20">
              Standard
            </span>
            <h2 className="text-xl font-bold text-white mt-4 mb-2">{t.pricing.standardTitle}</h2>
            <p className="text-xs text-slate-text leading-relaxed mb-6">{t.pricing.standardDesc}</p>
            <div className="flex items-baseline gap-1 mb-6 border-b border-slate-text/5 pb-6">
              <span className="text-4xl font-extrabold text-gold">{t.pricing.standardPrice}</span>
              <span className="text-xs text-slate-text">{t.pricing.standardPeriod}</span>
            </div>
            <ul className="flex flex-col gap-3">
              {t.pricing.standardFeatures.map((feature, i) => (
                <li key={i} className="flex items-center gap-2.5 text-xs text-slate-light">
                  <Check className="w-4 h-4 text-gold shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          <Link
            href={`/contact?plan=standard`}
            className="mt-8 block w-full text-center py-3 rounded-lg bg-gold hover:bg-gold-hover text-navy-dark text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-[0_4px_15px_rgba(212,175,55,0.25)]"
          >
            {t.pricing.ctaContact}
          </Link>
        </div>

        {/* Maintenance Plan */}
        <div className="glass-panel p-8 rounded-2xl flex flex-col justify-between border-slate-text/10 hover:border-gold/25 transition-all duration-300">
          <div>
            <span className="text-xs font-bold text-slate-light tracking-wider uppercase bg-navy-light px-3 py-1 rounded">
              Support
            </span>
            <h2 className="text-xl font-bold text-white mt-4 mb-2">{t.pricing.maintenanceTitle}</h2>
            <p className="text-xs text-slate-text leading-relaxed mb-6">{t.pricing.maintenanceDesc}</p>
            <div className="flex items-baseline gap-1 mb-6 border-b border-slate-text/5 pb-6">
              <span className="text-4xl font-extrabold text-gold">{t.pricing.maintenancePrice}</span>
              <span className="text-xs text-slate-text">{t.pricing.maintenancePeriod}</span>
            </div>
            <ul className="flex flex-col gap-3">
              {t.pricing.maintenanceFeatures.map((feature, i) => (
                <li key={i} className="flex items-center gap-2.5 text-xs text-slate-light">
                  <Check className="w-4 h-4 text-gold shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          <Link
            href={`/contact?plan=maintenance`}
            className="mt-8 block w-full text-center py-3 rounded-lg border border-gold/50 text-gold hover:bg-gold hover:text-navy-dark text-xs font-bold uppercase tracking-wider transition-all duration-300"
          >
            {t.pricing.ctaContact}
          </Link>
        </div>
      </div>

      {/* Comparison Table */}
      <section className="mb-24 max-w-5xl mx-auto">
        <h2 className="text-xl font-bold text-white mb-8 text-center">{t.pricing.tableTitle}</h2>
        <div className="overflow-x-auto rounded-xl border border-gold/15 shadow-[0_10px_30px_-15px_rgba(2,12,27,0.8)]">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-navy-card/85 border-b border-gold/15">
                <th className="p-4 text-xs font-bold uppercase tracking-wider text-gold">{t.pricing.tableFeatures}</th>
                <th className="p-4 text-xs font-bold uppercase tracking-wider text-white text-center w-1/4">{t.pricing.tableStarter}</th>
                <th className="p-4 text-xs font-bold uppercase tracking-wider text-gold text-center w-1/4">{t.pricing.tableStandard}</th>
                <th className="p-4 text-xs font-bold uppercase tracking-wider text-white text-center w-1/4">
                  {language === "ja" ? "開発カスタム" : "Enterprise System"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-text/5 bg-navy-card/25">
              {comparisonRows.map((row, i) => (
                <tr key={i} className="hover:bg-navy-card/45 transition-colors">
                  <td className="p-4 text-xs font-semibold text-slate-bright">{row.name}</td>

                  {/* Starter */}
                  <td className="p-4 text-xs text-center text-slate-text">
                    {typeof row.starter === "boolean" ? (
                      row.starter ? (
                        <Check className="w-4 h-4 text-gold mx-auto" />
                      ) : (
                        <X className="w-4 h-4 text-red-500/50 mx-auto" />
                      )
                    ) : (
                      row.starter
                    )}
                  </td>

                  {/* Standard */}
                  <td className="p-4 text-xs text-center text-gold font-medium">
                    {typeof row.standard === "boolean" ? (
                      row.standard ? (
                        <Check className="w-4 h-4 text-gold mx-auto" />
                      ) : (
                        <X className="w-4 h-4 text-red-500/50 mx-auto" />
                      )
                    ) : (
                      row.standard
                    )}
                  </td>

                  {/* Custom */}
                  <td className="p-4 text-xs text-center text-white">
                    {typeof row.custom === "boolean" ? (
                      row.custom ? (
                        <Check className="w-4 h-4 text-gold mx-auto" />
                      ) : (
                        <X className="w-4 h-4 text-red-500/50 mx-auto" />
                      )
                    ) : (
                      row.custom
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-3xl mx-auto">
        <h2 className="text-xl font-bold text-white mb-8 text-center flex items-center justify-center gap-2">
          <HelpCircle className="w-5 h-5 text-gold" />
          <span>{t.pricing.faqTitle}</span>
        </h2>

        <div className="flex flex-col gap-4">
          {t.pricing.faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                className="glass-panel rounded-xl border-slate-text/10 overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full p-5 flex items-center justify-between text-left focus:outline-none hover:bg-navy-card/40 transition-colors"
                >
                  <span className="text-sm font-bold text-white pr-4">{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-gold shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-light shrink-0" />
                  )}
                </button>

                <div
                  className={`transition-all duration-300 overflow-hidden ${
                    isOpen ? "max-h-[300px] border-t border-slate-text/5" : "max-h-0"
                  }`}
                >
                  <p className="p-5 text-xs text-slate-text leading-relaxed whitespace-pre-line bg-navy-dark/30">
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Box */}
      <section className="mt-24 glass-panel p-8 md:p-12 rounded-3xl border-gold/15 text-center relative overflow-hidden max-w-4xl mx-auto">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center gap-6">
          <h2 className="text-xl font-bold text-white">
            {language === "ja" ? "お見積もり・構成提案は無料です" : "Request a detailed quotation or project proposal"}
          </h2>
          <p className="text-xs text-slate-text leading-relaxed">
            {language === "ja"
              ? "「こんな機能を入れたらいくらになる？」「予算内でどの程度制作可能？」といったお問い合わせでも結構です。まずはお気軽にご連絡ください。"
              : "Want to analyze feature scopes within a fixed budget? Contact us for a detailed breakdown quote."}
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
