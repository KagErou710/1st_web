"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Language, TranslationDict, translations } from "../locales/translations";

interface LanguageContextProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationDict;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>("ja");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Check localStorage on mount
    const savedLang = localStorage.getItem("site-language") as Language;
    if (savedLang && (savedLang === "ja" || savedLang === "en" || savedLang === "th")) {
      setLanguageState(savedLang);
    } else {
      // Try to detect browser language
      const browserLang = navigator.language.slice(0, 2);
      if (browserLang === "ja") {
        setLanguageState("ja");
      } else if (browserLang === "th") {
        setLanguageState("th");
      } else {
        setLanguageState("en"); // Default fallback
      }
    }
    setMounted(true);
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("site-language", lang);
    // Set document lang attribute for accessibility/SEO
    document.documentElement.lang = lang;
  };

  const t = translations[language];

  // During SSR or before mounting, render with default 'ja' translations to prevent hydration mismatch,
  // but ensure we update the HTML tag attribute on mount.
  useEffect(() => {
    if (mounted) {
      document.documentElement.lang = language;
    }
  }, [language, mounted]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
