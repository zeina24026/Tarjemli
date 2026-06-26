// app/text/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";

export default function TextTranslation() {
  const { t, language } = useLanguage();
  const [sourceText, setSourceText] = useState("");
  const [targetText, setTargetText] = useState("");
  const [sourceLang, setSourceLang] = useState("en");
  const [targetLang, setTargetLang] = useState("ha");

  const languages = [
    { code: "en", name: t.textEnglish },
    { code: "ha", name: t.textHassaniya }
  ];

  const handleTranslate = () => {
    if (sourceText.trim()) {
      setTargetText(`Traduction de: "${sourceText}"`);
    }
  };

  const handleSwapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setSourceText(targetText);
    setTargetText(sourceText);
  };

  const clearAll = () => {
    setSourceText("");
    setTargetText("");
  };

  return (
    <main 
      className="min-h-screen bg-gradient-page text-page p-4 md:p-6"
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      {/* Navbar réduite avec logo centré */}
      <header className="max-w-7xl mx-auto bg-glass backdrop-blur-xl border border-page rounded-full px-4 py-2 md:px-6 md:py-2.5 shadow-2xl flex justify-center items-center mb-6 md:mb-8">
        <Link href="/dashboard" className="flex items-center font-bold gap-1" dir="ltr">
          <span className="text-page text-3xl md:text-5xl drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">T</span>
          <div className="relative flex items-center mx-1">
            <div className="w-7 h-7 md:w-10 md:h-10 bg-red-500 rounded-full shadow-[0_0_25px_rgba(239,68,68,0.4)]"></div>
            <div className="absolute bottom-0 right-0 w-0 h-0 border-l-[6px] md:border-l-[8px] border-l-transparent border-t-[6px] md:border-t-[8px] border-t-red-500 rotate-[10deg]"></div>
          </div>
          <span className="text-page text-3xl md:text-5xl drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">rjemli</span>
        </Link>
      </header>

      <section className="max-w-5xl mx-auto text-center py-6 md:py-10">
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-page drop-shadow-[0_0_40px_rgba(239,68,68,0.15)]">
          <span className="text-page">{t.textTitlePart1}</span>
          <span className="text-red-500"> {t.textTitlePart2}</span>
        </h1>
        <p className="text-lg md:text-xl mt-3 text-page-secondary font-light tracking-wide">
          {t.textSubtitle}
        </p>
      </section>

      <section className="max-w-5xl mx-auto">
        <div className="bg-glass backdrop-blur-xl border border-page rounded-3xl p-6 md:p-8">
          <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
            <div className="flex-1 w-full">
              <label className="block text-page-secondary text-sm font-medium mb-2">{t.textFrom}</label>
              <select
                value={sourceLang}
                onChange={(e) => setSourceLang(e.target.value)}
                className="w-full bg-input border border-page rounded-xl px-4 py-2.5 text-page focus:outline-none focus:border-red-500 transition-colors text-sm md:text-base"
              >
                {languages.map((lang) => (
                  <option key={lang.code} value={lang.code} className="bg-page">
                    {lang.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={handleSwapLanguages}
              className="mt-6 md:mt-8 px-3 py-2.5 bg-red-500/20 hover:bg-red-500 border border-red-500/30 hover:border-red-500 rounded-xl text-page font-medium transition-all duration-300 hover:shadow-[0_0_30px_rgba(239,68,68,0.2)]"
              title={t.textSwap}
            >
              <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
            </button>

            <div className="flex-1 w-full">
              <label className="block text-page-secondary text-sm font-medium mb-2">{t.textTo}</label>
              <select
                value={targetLang}
                onChange={(e) => setTargetLang(e.target.value)}
                className="w-full bg-input border border-page rounded-xl px-4 py-2.5 text-page focus:outline-none focus:border-red-500 transition-colors text-sm md:text-base"
              >
                {languages.map((lang) => (
                  <option key={lang.code} value={lang.code} className="bg-page">
                    {lang.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-page-secondary text-sm font-medium">{t.textSource}</label>
                {(sourceText || targetText) && (
                  <button onClick={clearAll} className="text-page-secondary hover:text-red-500 transition-colors duration-300 p-1" title={t.textClear}>
                    <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
              <textarea
                value={sourceText}
                onChange={(e) => setSourceText(e.target.value)}
                placeholder={t.textPlaceholder}
                className="w-full h-40 md:h-48 bg-input border border-page rounded-xl px-4 py-3 text-page placeholder:text-page-secondary/50 focus:outline-none focus:border-red-500 transition-colors resize-none text-sm md:text-base"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-page-secondary text-sm font-medium">{t.textTarget}</label>
                {targetText && (
                  <button
                    onClick={() => navigator.clipboard.writeText(targetText)}
                    className="text-page-secondary hover:text-blue-400 transition-colors duration-300 p-1"
                    title={t.textCopy}
                  >
                    <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                    </svg>
                  </button>
                )}
              </div>
              <div className="relative">
                <textarea
                  value={targetText}
                  readOnly
                  placeholder={t.textTargetPlaceholder}
                  className="w-full h-40 md:h-48 bg-input border border-page rounded-xl px-4 py-3 text-page placeholder:text-page-secondary/50 resize-none text-sm md:text-base"
                />
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-center">
            <button
              onClick={handleTranslate}
              className="px-8 py-2.5 md:px-10 md:py-3 bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 rounded-xl text-white font-medium text-base md:text-lg transition-all duration-300 hover:shadow-[0_0_40px_rgba(239,68,68,0.3)] hover:-translate-y-0.5"
            >
              <span className="text-white">{t.textTranslate}</span>
              <span className="text-white ml-2">{t.textTranslateArrow}</span>
            </button>
          </div>
        </div>
      </section>

      <footer className="max-w-7xl mx-auto border-t border-page py-6 text-center mt-10">
        <p className="text-page-secondary text-xs md:text-sm tracking-wide flex items-center justify-center gap-2">
          <span>🌸</span>
          <span>{t.dashboardFooter || 'Made by Vanilla technologie for the Hassaniya community'}</span>
          <span>🌸</span>
        </p>
      </footer>
    </main>
  );
}