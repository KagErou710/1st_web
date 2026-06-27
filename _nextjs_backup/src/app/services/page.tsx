"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "../../context/LanguageContext";
import { Layout, Cpu, TrendingUp, ShieldCheck, CheckCircle2, ArrowRight, MessageSquare } from "lucide-react";

export default function ServicesPage() {
  const { t, language } = useLanguage();

  const servicesList = [
    {
      id: "web",
      icon: <Layout className="w-8 h-8 text-gold" />,
      title: t.services.web,
      desc: t.services.webDesc,
      subItems: t.services.webSub,
      accentText: language === "ja" ? "デザインからSEOまでワンストップで対応" : "Complete end-to-end design & optimization",
      details: language === "ja"
        ? "お客様の強みやブランドイメージを正確に表現し、集客や問い合わせ獲得に繋がるホームページを制作します。スマートフォン表示の完全最適化や表示スピード高速化、セキュリティ対策など、現代のWebサイトに必要な要素をすべて標準搭載しています。特に日本語・英語・タイ語を切り替えられる多言語サイト制作においては、スムーズなユーザー体験と高いSEO効果を両立します。"
        : "We build websites that reflect your unique value and drive inbound leads. Every project includes responsive styling, page speed compression, and basic SEO meta setups. For companies operating across borders, our translation modules support smooth switching between English, Japanese, and Thai while preserving search engine indexing rankings."
    },
    {
      id: "system",
      icon: <Cpu className="w-8 h-8 text-gold" />,
      title: t.services.system,
      desc: t.services.systemDesc,
      subItems: t.services.systemSub,
      accentText: language === "ja" ? "将来のビジネス拡大を見据えたカスタム開発" : "Tailored software for operational scaling",
      isFutureCore: true,
      details: language === "ja"
        ? "手作業で行われているデータ管理や、Excelでの転記作業など、業務上の「ムダ」を削減するオリジナルのWebシステムを開発します。顧客情報管理(CRM)や見積管理、発注・在庫の連携、そして見積依頼(RFQ)のステータス管理など、お客様独自の業務フローに完全にフィットするシステムを構築。クラウドシステムとして公開するため、スマホやタブレットからどこでも瞬時にアクセス可能です。"
        : "Reduce manual bookkeeping and duplicate Excel sheets with custom, secure cloud pipelines. Whether you need customer tracking, automated quotations, RFQ management, or warehouse inventory logs, we model software around your specific company workflows. Accessible from any mobile or desktop screen securely."
    },
    {
      id: "seo",
      icon: <TrendingUp className="w-8 h-8 text-gold" />,
      title: t.services.seo,
      desc: t.services.seoDesc,
      subItems: t.services.seoSub,
      accentText: language === "ja" ? "Google検索順位と流入数を最大化" : "Organic growth through search engines",
      details: language === "ja"
        ? "ホームページは作られただけでは見つかりません。狙うべきターゲットが検索するキーワードを徹底的に調査し、検索エンジンのロボットが巡回・評価しやすい構造（内部SEO）を設計します。また、サイト表示速度の向上や構造化データの設定を行い、Lighthouseスコア90%以上をクリア。安定した検索順位の上昇を支援します。"
        : "A website is only valuable if clients can find it. We perform deep competitor keyword research and align your website code to follow search engine guidelines. By optimizing file compression, image responsive scales, and structural schemas, we aim to achieve Lighthouse performance scores of 90+ to elevate organic rankings."
    },
    {
      id: "maintenance",
      icon: <ShieldCheck className="w-8 h-8 text-gold" />,
      title: t.services.maintenance,
      desc: t.services.maintenanceDesc,
      subItems: t.services.maintenanceSub,
      accentText: language === "ja" ? "24時間安全で快適な稼働を保証" : "Peace of mind operational coverage",
      details: language === "ja"
        ? "システムの不具合やサーバーの突然のダウン、セキュリティ脅威からサイトを守るための保守サポートを行います。定期的なデータバックアップはもちろん、WordPressなどのCMSを利用している場合のプラグインやコアのアップデート、ドメインやSSL証明書の期限管理などを代行。画像差し替えや文言変更といった軽微な修正作業もカバーします。"
        : "Keep your critical website or system running around the clock. We handle weekly backups, security patches, plugin renewals, domain tracking, and SSL certificate maintenance. In addition, our plans include a dedicated bucket of hours for minor copy updates and image changes to keep your content fresh."
    }
  ];

  return (
    <div className="py-16 md:py-24 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="text-center mb-20 flex flex-col gap-4 max-w-2xl mx-auto">
        <span className="text-xs uppercase font-extrabold tracking-widest text-gold">{t.nav.services}</span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
          <span className="text-gradient-gold">{language === "ja" ? "提供サービス詳細" : "Our Service Details"}</span>
        </h1>
        <p className="text-sm text-slate-text leading-relaxed">
          {language === "ja"
            ? "確かな技術と豊富な経験を活かし、ホームページ制作から業務システムの構築、SEO対策、公開後の保守管理まで一貫して高品質なWebソリューションを提供します。"
            : "From landing page design to custom database engineering, search indexing, and routine hosting maintenance, we offer comprehensive services to build and maintain your online workspace."}
        </p>
        <div className="w-16 h-1 bg-gold mx-auto mt-2 rounded" />
      </div>

      {/* Services List */}
      <div className="flex flex-col gap-24">
        {servicesList.map((service, index) => (
          <section
            key={service.id}
            id={service.id}
            className={`flex flex-col lg:flex-row gap-12 lg:gap-16 items-start justify-between scroll-mt-28 ${
              index % 2 === 1 ? "lg:flex-row-reverse" : ""
            }`}
          >
            {/* Left Block: Visual Card & Sub items */}
            <div className="w-full lg:w-5/12 flex flex-col gap-6">
              <div className="glass-panel p-8 rounded-2xl border-gold/15 relative overflow-hidden group">
                {/* Visual Accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full blur-3xl pointer-events-none group-hover:bg-gold/10 transition-colors" />

                <div className="w-14 h-14 rounded-2xl bg-gold/10 border border-gold/25 flex items-center justify-center mb-6">
                  {service.icon}
                </div>

                {service.isFutureCore && (
                  <span className="absolute top-6 right-6 bg-gold/20 text-gold border border-gold/30 text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded">
                    {language === "ja" ? "主力開発分野" : "Key Focal Service"}
                  </span>
                )}

                <h2 className="text-xl font-bold text-white mb-2">{service.title}</h2>
                <p className="text-xs text-gold font-semibold tracking-wide uppercase mb-6">
                  {service.accentText}
                </p>

                <p className="text-xs text-slate-text leading-relaxed mb-6">
                  {service.desc}
                </p>

                <div className="border-t border-slate-text/10 pt-6">
                  <h3 className="text-xs uppercase font-extrabold tracking-wider text-slate-light mb-4">
                    {language === "ja" ? "対応内容・スキル" : "Scope of Coverage"}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.subItems.map((item, sIdx) => (
                      <div key={sIdx} className="flex items-center gap-2 text-xs text-slate-bright">
                        <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Block: Deep description & CTA */}
            <div className="w-full lg:w-6/12 flex flex-col gap-6 pt-2">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <span>{service.title}</span>
                <span className="w-8 h-[1px] bg-gold" />
              </h3>
              <p className="text-sm text-slate-light leading-relaxed whitespace-pre-line">
                {service.details}
              </p>

              <div className="mt-4 flex flex-wrap gap-4">
                <Link
                  href={`/contact?service=${service.id}`}
                  className="inline-flex items-center gap-2 bg-gold hover:bg-gold-hover text-navy-dark px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-[0_4px_15px_rgba(212,175,55,0.2)]"
                >
                  <span>{language === "ja" ? "このサービスを相談する" : "Consult for this Service"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 border border-slate-text/30 hover:border-gold px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-slate-light hover:text-gold transition-colors duration-300"
                >
                  <span>{language === "ja" ? "プラン・料金を見る" : "View Pricing"}</span>
                </Link>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* CTA Box */}
      <section className="mt-32 glass-panel p-8 md:p-12 rounded-3xl border-gold/15 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center gap-6">
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            {language === "ja" ? "まずはお気軽にご相談ください" : "Let's align on your project details"}
          </h2>
          <p className="text-xs text-slate-text leading-relaxed">
            {language === "ja"
              ? "「ホームページを立ち上げたいけれど、何から始めればいいか分からない」「既存システムのUI・動作が重いのでリニューアルしたい」など、丁寧にお答えします。"
              : "Not sure which service fits your current target? Want to analyze if a custom system can reduce your operational bottleneck? Contact our team for a free quote."}
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
            <Link
              href="/contact"
              className="px-8 py-3 rounded-full bg-gold hover:bg-gold-hover text-navy-dark font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-[0_4px_15px_rgba(212,175,55,0.2)]"
            >
              {t.nav.contact}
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
