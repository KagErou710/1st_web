"use client";

import React, { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { Calendar, User, ArrowLeft, ArrowRight, Share2, Sparkles, BookOpen } from "lucide-react";

export default function BlogPage() {
  const { t, language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [readingPostId, setReadingPostId] = useState<string | null>(null);

  // Get index category labels map depending on active language
  const categoryMap: Record<string, string[]> = {
    ja: ["すべて", "ホームページ制作", "SEO", "AI活用", "起業・タイビジネス"],
    en: ["All", "Web Design", "SEO", "AI Tools", "Business in Thailand"],
    th: ["ทั้งหมด", "ทำเว็บไซต์", "SEO", "เครื่องมือ AI", "ธุรกิจในประเทศไทย"],
  };

  const currentCategories = categoryMap[language] || categoryMap.en;

  // Map categories to untranslated filter keys
  const getFilterCategoryKey = (categoryName: string) => {
    const idx = currentCategories.indexOf(categoryName);
    if (idx <= 0) return "All";
    const keys = ["All", "Web Design", "SEO", "AI Tools", "Business in Thailand"];
    return keys[idx];
  };

  const activeFilterKey = getFilterCategoryKey(selectedCategory);

  // Filter posts based on matching category key
  const filteredPosts = t.blog.posts.filter((post) => {
    if (activeFilterKey === "All") return true;

    // Check translation category equivalence
    const originalKeys = ["All", "Web Design", "SEO", "AI Tools", "Business in Thailand"];
    const postCatIdx = t.blog.categories.indexOf(post.category);
    const postFilterKey = originalKeys[postCatIdx] || "";
    return postFilterKey === activeFilterKey;
  });

  const activeReadingPost = t.blog.posts.find((p) => p.id === readingPostId);

  // Share Simulation
  const handleShare = (title: string) => {
    if (navigator.share) {
      navigator.share({ title, url: window.location.href }).catch(() => {});
    } else {
      alert(language === "ja" ? "リンクをコピーしました！" : "Link copied to clipboard!");
    }
  };

  if (activeReadingPost) {
    return (
      <div className="py-16 md:py-24 px-6 md:px-12 max-w-4xl mx-auto min-h-[80vh]">
        {/* Back Button */}
        <button
          onClick={() => setReadingPostId(null)}
          className="inline-flex items-center gap-2 text-xs font-bold text-gold hover:text-white uppercase tracking-wider mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === "ja" ? "記事一覧に戻る" : "Back to Articles"}</span>
        </button>

        {/* Article Meta */}
        <article className="glass-panel p-8 md:p-12 rounded-3xl border-gold/15 shadow-[0_15px_40px_-20px_rgba(2,12,27,0.9)] relative overflow-hidden">
          {/* Subtle Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

          <header className="mb-8 border-b border-slate-text/10 pb-8">
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-text mb-4">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-gold/60" />
                <span>{activeReadingPost.date}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <User className="w-4 h-4 text-gold/60" />
                <span>Editor</span>
              </span>
              <span className="bg-gold/10 text-gold px-2.5 py-0.5 rounded-full border border-gold/20 font-medium">
                {activeReadingPost.category}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight mb-4">
              {activeReadingPost.title}
            </h1>

            <p className="text-xs text-slate-text italic">
              Estimated read: 4 mins • Written for Web & System Solution Global
            </p>
          </header>

          {/* Article Content */}
          <div className="text-slate-bright text-sm leading-relaxed whitespace-pre-line flex flex-col gap-6">
            {activeReadingPost.content}
          </div>

          {/* Footer Share */}
          <footer className="mt-12 border-t border-slate-text/10 pt-8 flex items-center justify-between">
            <button
              onClick={() => setReadingPostId(null)}
              className="text-xs text-slate-light hover:text-gold transition-colors font-semibold"
            >
              ← {language === "ja" ? "前のアページへ" : "Go Back"}
            </button>
            <button
              onClick={() => handleShare(activeReadingPost.title)}
              className="inline-flex items-center gap-1.5 text-xs text-gold hover:text-white transition-colors"
            >
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </button>
          </footer>
        </article>
      </div>
    );
  }

  return (
    <div className="py-16 md:py-24 px-6 md:px-12 max-w-7xl mx-auto min-h-[80vh]">
      {/* Page Header */}
      <div className="text-center mb-16 flex flex-col gap-4 max-w-2xl mx-auto">
        <span className="text-xs uppercase font-extrabold tracking-widest text-gold">{t.nav.blog}</span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
          <span className="text-gradient-gold">{t.blog.title}</span>
        </h1>
        <p className="text-sm text-slate-text leading-relaxed">
          {t.blog.subtitle}
        </p>
        <div className="w-16 h-1 bg-gold mx-auto mt-2 rounded" />
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
        {currentCategories.map((category, idx) => {
          const isSelected = selectedCategory === category;
          return (
            <button
              key={idx}
              onClick={() => setSelectedCategory(category)}
              className={`text-xs font-semibold px-4 py-2 rounded-full border transition-all duration-300 ${
                isSelected
                  ? "bg-gold text-navy-dark border-gold shadow-[0_2px_10px_rgba(212,175,55,0.3)]"
                  : "bg-navy-card/85 text-slate-light border-slate-text/10 hover:border-gold/30 hover:text-white"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Blog Cards Grid */}
      {filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="glass-panel glass-panel-hover p-6 rounded-2xl flex flex-col justify-between group cursor-pointer"
              onClick={() => setReadingPostId(post.id)}
            >
              <div>
                <div className="flex items-center justify-between text-[11px] text-slate-text mb-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-gold/50" />
                    <span>{post.date}</span>
                  </span>
                  <span className="bg-gold/10 text-gold px-2 py-0.5 rounded border border-gold/15 font-medium">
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
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setReadingPostId(post.id);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-gold uppercase tracking-wider group-hover:text-white transition-colors pt-4 border-t border-slate-text/5 text-left w-full focus:outline-none"
              >
                <span>{t.blog.readMore}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </article>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 glass-panel rounded-2xl border-slate-text/10 max-w-xl mx-auto">
          <BookOpen className="w-10 h-10 text-gold/40 mx-auto mb-4 animate-pulse" />
          <p className="text-sm text-slate-text">
            {language === "ja" ? "該当する記事が見つかりませんでした。" : "No articles found in this category."}
          </p>
        </div>
      )}

      {/* Info Notice */}
      <div className="mt-20 max-w-2xl mx-auto text-center border-t border-slate-text/5 pt-10">
        <div className="inline-flex items-center gap-2 text-xs text-slate-text bg-navy-card/45 px-4 py-2 rounded-full border border-slate-text/10">
          <Sparkles className="w-3.5 h-3.5 text-gold" />
          <span>
            {language === "ja"
              ? "私たちは定期的に技術発信を行っています。お気に入り登録して最新情報をご確認ください。"
              : "We post standard code reviews and business analyses monthly. Bookmark to stay updated."}
          </span>
        </div>
      </div>
    </div>
  );
}
