"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useLanguage } from "../../context/LanguageContext";
import { Mail, MessageSquare, Phone, ShieldCheck, CheckCircle2, AlertTriangle, X } from "lucide-react";

// Wrap form in Suspense to prevent build issues with useSearchParams
function ContactFormContent() {
  const { t, language } = useLanguage();
  const searchParams = useSearchParams();

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    tel: "",
    service: "",
    budget: "",
    content: "",
  });

  // Validation States
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Sync with URL params
  useEffect(() => {
    const serviceParam = searchParams.get("service");
    const planParam = searchParams.get("plan");

    let selectedService = "";
    let selectedBudget = "";

    if (serviceParam) {
      if (serviceParam === "web") selectedService = "web";
      if (serviceParam === "system") selectedService = "system";
      if (serviceParam === "seo") selectedService = "seo";
      if (serviceParam === "maintenance") selectedService = "maintenance";
    }

    if (planParam) {
      if (planParam === "starter") {
        selectedService = "web";
        selectedBudget = "starter";
      }
      if (planParam === "standard") {
        selectedService = "web";
        selectedBudget = "standard";
      }
      if (planParam === "maintenance") {
        selectedService = "maintenance";
        selectedBudget = "starter";
      }
    }

    setFormData((prev) => ({
      ...prev,
      service: selectedService || prev.service,
      budget: selectedBudget || prev.budget,
    }));
  }, [searchParams]);

  // Handle Input Changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error label when user types
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  // Form Validation
  const validateForm = () => {
    const nextErrors: Record<string, string> = {};

    if (!formData.name.trim()) nextErrors.name = t.contact.reqName;

    if (!formData.email.trim()) {
      nextErrors.email = t.contact.reqEmail;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = t.contact.invalidEmail;
    }

    if (!formData.tel.trim()) nextErrors.tel = t.contact.reqTel;
    if (!formData.service) nextErrors.service = t.contact.reqService;
    if (!formData.budget) nextErrors.budget = t.contact.reqBudget;
    if (!formData.content.trim()) nextErrors.content = t.contact.reqContent;

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  // Form Submit Action
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate Server API Call (1.5 seconds)
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccessModal(true);
      // Reset form
      setFormData({
        name: "",
        company: "",
        email: "",
        tel: "",
        service: "",
        budget: "",
        content: "",
      });
    }, 1500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      {/* Left Block: FAQ details & Social Contacts */}
      <div className="lg:col-span-5 flex flex-col gap-8 lg:sticky lg:top-28">
        <div className="glass-panel p-8 rounded-3xl border-gold/15 flex flex-col gap-6">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <span>{language === "ja" ? "他の窓口" : "Direct Channels"}</span>
            <span className="w-8 h-[1px] bg-gold" />
          </h2>

          <p className="text-xs text-slate-text leading-relaxed">
            {language === "ja"
              ? "フォーム送信のほか、公式LINEアカウントや電子メールでも直接ご相談、お問い合わせを受け付けております。"
              : "In addition to the contact form, you can reach out directly via official chat or write to our support email."}
          </p>

          <div className="flex flex-col gap-4">
            {/* LINE CTA */}
            <a
              href="https://line.me"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-[#06C755]/10 hover:bg-[#06C755]/20 border border-[#06C755]/30 p-4 rounded-xl transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-full bg-[#06C755] flex items-center justify-center text-white shrink-0 group-hover:scale-105 transition-transform">
                <MessageSquare className="w-5 h-5 fill-white" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">LINE Official</h3>
                <p className="text-[11px] text-[#06C755] font-semibold mt-0.5">@websystem-th</p>
              </div>
            </a>

            {/* Email CTA */}
            <a
              href="mailto:info@websystem-th.com"
              className="flex items-center gap-4 bg-navy-card/80 hover:bg-navy-light border border-slate-text/10 p-4 rounded-xl transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/25 flex items-center justify-center text-gold shrink-0 group-hover:scale-105 transition-transform">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">Email Inquiry</h3>
                <p className="text-[11px] text-slate-text mt-0.5">info@websystem-th.com</p>
              </div>
            </a>

            {/* Support hours */}
            <div className="flex items-start gap-3 text-xs text-slate-text bg-navy-card/30 p-4 rounded-xl border border-slate-text/5 mt-2">
              <Phone className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <div className="flex flex-col gap-1">
                <span className="font-semibold text-slate-light">
                  {language === "ja" ? "無料相談ご予約（オンライン）" : "Online Consultations Open"}
                </span>
                <span>
                  {language === "ja"
                    ? "営業時間: 日本時間 11:00 〜 20:00 (平日)\nZoomまたはGoogle Meetにて対応可能です。"
                    : "Hours: 09:00 ~ 18:00 ICT (Mon-Fri)\nSupporting online reviews via Zoom/Google Meet."}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Security / Quality Check badges */}
        <div className="glass-panel p-6 rounded-2xl border-gold/10 flex items-start gap-4">
          <ShieldCheck className="w-8 h-8 text-gold shrink-0 mt-0.5" />
          <div className="flex flex-col gap-1">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              {language === "ja" ? "セキュリティ保護標準" : "Enterprise Security"}
            </h3>
            <p className="text-[10px] text-slate-text leading-relaxed">
              {t.contact.securityNotice}
            </p>
          </div>
        </div>
      </div>

      {/* Right Block: Interactive Form */}
      <div className="lg:col-span-7">
        <form
          onSubmit={handleSubmit}
          className="glass-panel p-8 md:p-10 rounded-3xl border-slate-text/10 shadow-[0_15px_40px_-20px_rgba(2,12,27,0.85)] flex flex-col gap-6"
          noValidate
        >
          {/* Form field: Name */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-slate-light flex items-center justify-between">
              <span>{t.contact.name}</span>
              <span className="text-[10px] text-gold lowercase">{language === "ja" ? "*必須" : "*required"}</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder={language === "ja" ? "山田 太郎" : "John Doe"}
              className={`w-full bg-navy-dark border rounded-lg px-4 py-3 text-xs text-white focus:outline-none focus:border-gold transition-colors ${
                errors.name ? "border-red-500/60" : "border-slate-text/20"
              }`}
            />
            {errors.name && (
              <span className="text-[11px] text-red-400 flex items-center gap-1 mt-0.5">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>{errors.name}</span>
              </span>
            )}
          </div>

          {/* Form field: Company (Optional) */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="company" className="text-xs font-bold uppercase tracking-wider text-slate-light">
              {t.contact.company}
            </label>
            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder={language === "ja" ? "株式会社〇〇" : "Company Ltd."}
              className="w-full bg-navy-dark border border-slate-text/20 rounded-lg px-4 py-3 text-xs text-white focus:outline-none focus:border-gold transition-colors"
            />
          </div>

          {/* Grid fields: Email & Tel */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-slate-light flex items-center justify-between">
                <span>{t.contact.email}</span>
                <span className="text-[10px] text-gold lowercase">{language === "ja" ? "*必須" : "*required"}</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="example@domain.com"
                className={`w-full bg-navy-dark border rounded-lg px-4 py-3 text-xs text-white focus:outline-none focus:border-gold transition-colors ${
                  errors.email ? "border-red-500/60" : "border-slate-text/20"
                }`}
              />
              {errors.email && (
                <span className="text-[11px] text-red-400 flex items-center gap-1 mt-0.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>{errors.email}</span>
                </span>
              )}
            </div>

            {/* Tel */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="tel" className="text-xs font-bold uppercase tracking-wider text-slate-light flex items-center justify-between">
                <span>{t.contact.tel}</span>
                <span className="text-[10px] text-gold lowercase">{language === "ja" ? "*必須" : "*required"}</span>
              </label>
              <input
                type="tel"
                id="tel"
                name="tel"
                value={formData.tel}
                onChange={handleChange}
                placeholder="090-0000-0000 / 080-000-0000"
                className={`w-full bg-navy-dark border rounded-lg px-4 py-3 text-xs text-white focus:outline-none focus:border-gold transition-colors ${
                  errors.tel ? "border-red-500/60" : "border-slate-text/20"
                }`}
              />
              {errors.tel && (
                <span className="text-[11px] text-red-400 flex items-center gap-1 mt-0.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>{errors.tel}</span>
                </span>
              )}
            </div>
          </div>

          {/* Grid fields: Service & Budget */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Service */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="service" className="text-xs font-bold uppercase tracking-wider text-slate-light flex items-center justify-between">
                <span>{t.contact.service}</span>
                <span className="text-[10px] text-gold lowercase">{language === "ja" ? "*必須" : "*required"}</span>
              </label>
              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                className={`w-full bg-navy-dark border rounded-lg px-4 py-3 text-xs text-white focus:outline-none focus:border-gold transition-colors appearance-none ${
                  errors.service ? "border-red-500/60" : "border-slate-text/20"
                }`}
              >
                <option value="">{t.contact.servicePlaceholder}</option>
                <option value="web">{t.contact.serviceWeb}</option>
                <option value="system">{t.contact.serviceSystem}</option>
                <option value="seo">{t.contact.serviceSeo}</option>
                <option value="maintenance">{t.contact.serviceMaintenance}</option>
              </select>
              {errors.service && (
                <span className="text-[11px] text-red-400 flex items-center gap-1 mt-0.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>{errors.service}</span>
                </span>
              )}
            </div>

            {/* Budget */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="budget" className="text-xs font-bold uppercase tracking-wider text-slate-light flex items-center justify-between">
                <span>{t.contact.budget}</span>
                <span className="text-[10px] text-gold lowercase">{language === "ja" ? "*必須" : "*required"}</span>
              </label>
              <select
                id="budget"
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                className={`w-full bg-navy-dark border rounded-lg px-4 py-3 text-xs text-white focus:outline-none focus:border-gold transition-colors appearance-none ${
                  errors.budget ? "border-red-500/60" : "border-slate-text/20"
                }`}
              >
                <option value="">{t.contact.budgetPlaceholder}</option>
                <option value="starter">{t.contact.budgetStarter}</option>
                <option value="standard">{t.contact.budgetStandard}</option>
                <option value="custom">{t.contact.budgetCustom}</option>
              </select>
              {errors.budget && (
                <span className="text-[11px] text-red-400 flex items-center gap-1 mt-0.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>{errors.budget}</span>
                </span>
              )}
            </div>
          </div>

          {/* Form field: Content */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="content" className="text-xs font-bold uppercase tracking-wider text-slate-light flex items-center justify-between">
              <span>{t.contact.content}</span>
              <span className="text-[10px] text-gold lowercase">{language === "ja" ? "*必須" : "*required"}</span>
            </label>
            <textarea
              id="content"
              name="content"
              rows={6}
              value={formData.content}
              onChange={handleChange}
              placeholder={
                language === "ja"
                  ? "制作したいホームページの要件や目的、ご相談内容などを入力してください。"
                  : "Please describe your website objectives or management software needs..."
              }
              className={`w-full bg-navy-dark border rounded-lg p-4 text-xs text-white focus:outline-none focus:border-gold transition-colors resize-none ${
                errors.content ? "border-red-500/60" : "border-slate-text/20"
              }`}
            />
            {errors.content && (
              <span className="text-[11px] text-red-400 flex items-center gap-1 mt-0.5">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>{errors.content}</span>
              </span>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-2 py-4 rounded-full bg-gold hover:bg-gold-hover text-navy-dark font-bold text-xs uppercase tracking-widest transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer shadow-[0_4px_15px_rgba(212,175,55,0.25)]"
          >
            {isSubmitting ? (
              <>
                <div className="w-4 h-4 border-2 border-navy-dark border-t-transparent rounded-full animate-spin" />
                <span>{t.contact.sending}</span>
              </>
            ) : (
              <span>{t.contact.submit}</span>
            )}
          </button>
        </form>
      </div>

      {/* 4. High-Fidelity Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-navy-dark/85 backdrop-blur-md animate-fade-in">
          <div className="glass-panel p-8 md:p-10 rounded-3xl border-gold/30 max-w-xl w-full text-center relative overflow-hidden shadow-[0_20px_50px_rgba(2,12,27,0.95)]">
            {/* Close button */}
            <button
              onClick={() => setShowSuccessModal(false)}
              className="absolute top-6 right-6 text-slate-text hover:text-white transition-colors focus:outline-none"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="flex flex-col items-center gap-5 mt-2">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <h3 className="text-xl font-bold text-white tracking-wide">
                {t.contact.successTitle}
              </h3>

              <p className="text-xs text-slate-light leading-relaxed whitespace-pre-line max-w-md">
                {t.contact.successDesc}
              </p>

              <div className="border-t border-slate-text/10 pt-5 w-full flex flex-col gap-2.5 text-left text-[11px] text-slate-text">
                <div className="flex justify-between">
                  <span className="font-semibold text-slate-light">Mock Notification Status:</span>
                  <span className="text-emerald-400 font-bold">✔ Sent</span>
                </div>
                <div className="flex justify-between">
                  <span>- Customer Auto-Responder Email:</span>
                  <span>Delivered to entered address</span>
                </div>
                <div className="flex justify-between">
                  <span>- Operator Admin System Alert:</span>
                  <span>Dispatched to info@websystem-th.com</span>
                </div>
              </div>

              <button
                onClick={() => setShowSuccessModal(false)}
                className="mt-4 px-8 py-2.5 rounded-full bg-gold hover:bg-gold-hover text-navy-dark text-xs font-bold uppercase tracking-wider transition-colors shadow-md cursor-pointer"
              >
                {t.contact.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ContactPage() {
  const { t } = useLanguage();
  return (
    <div className="py-16 md:py-24 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-20 flex flex-col gap-4 max-w-2xl mx-auto">
        <span className="text-xs uppercase font-extrabold tracking-widest text-gold">{t.nav.contact}</span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
          <span className="text-gradient-gold">{t.contact.title}</span>
        </h1>
        <p className="text-sm text-slate-text leading-relaxed">
          {t.contact.subtitle}
        </p>
        <div className="w-16 h-1 bg-gold mx-auto mt-2 rounded" />
      </div>

      {/* Form Content suspended for client-side search parameter safety */}
      <Suspense fallback={
        <div className="flex justify-center items-center py-20">
          <div className="w-8 h-8 border-4 border-gold border-t-transparent rounded-full animate-spin" />
        </div>
      }>
        <ContactFormContent />
      </Suspense>
    </div>
  );
}
