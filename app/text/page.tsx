"use client";

import { useState } from "react";
import Link from "next/link";

export default function TextTranslation() {
  const [sourceText, setSourceText] = useState("");
  const [targetText, setTargetText] = useState("");
  const [sourceLang, setSourceLang] = useState("en");
  const [targetLang, setTargetLang] = useState("ha");

  const languages = [
    { code: "en", name: "English" },
    { code: "ha", name: "Hassaniya" }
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

  // Effacer tout (les deux cartes)
  const clearAll = () => {
    setSourceText("");
    setTargetText("");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#0a0a0a] to-[#1a1a1a] text-white p-4 md:p-6">

      {/* --- NAVBAR --- */}
      <header className="max-w-7xl mx-auto bg-white/5 backdrop-blur-xl border border-white/10 rounded-full px-6 py-3 md:px-10 md:py-4 shadow-2xl flex justify-between items-center mb-8 md:mb-12">
        <Link href="/" className="flex items-center font-bold gap-1">
          <span className="text-white text-5xl md:text-7xl drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
            T
          </span>
          <div className="relative flex items-center mx-1">
            <div className="w-10 h-10 md:w-14 md:h-14 bg-red-500 rounded-full shadow-[0_0_25px_rgba(239,68,68,0.4)]"></div>
            <div className="absolute bottom-0 right-0 w-0 h-0 border-l-[8px] md:border-l-[12px] border-l-transparent border-t-[8px] md:border-t-[12px] border-t-red-500 rotate-[10deg]"></div>
          </div>
          <span className="text-white text-5xl md:text-7xl drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
            rjemli
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="text-gray-400 hover:text-white transition-colors text-sm md:text-base">
            Dashboard
          </Link>
          <Link href="/text" className="text-red-500 hover:text-red-400 transition-colors text-sm md:text-base font-medium">
            Text
          </Link>
          <Link href="/voice" className="text-gray-400 hover:text-white transition-colors text-sm md:text-base">
            Voice
          </Link>
        </div>
      </header>

      {/* --- HERO SECTION --- */}
      <section className="max-w-5xl mx-auto text-center py-8 md:py-12">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black bg-gradient-to-r from-white via-white to-gray-300 bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(239,68,68,0.15)]">
          Text <span className="bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">Translation</span>
        </h1>
        <p className="text-xl md:text-2xl mt-4 text-gray-300 font-light tracking-wide">
          Translate English ↔ Hassaniya 
        </p>
      </section>

      {/* --- TRANSLATION BOX --- */}
      <section className="max-w-5xl mx-auto">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-10">

          {/* Language Selectors */}
          <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
            <div className="flex-1 w-full">
              <label className="block text-gray-400 text-sm font-medium mb-2">From</label>
              <select
                value={sourceLang}
                onChange={(e) => setSourceLang(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors"
              >
                {languages.map((lang) => (
                  <option key={lang.code} value={lang.code} className="bg-[#1a1a1a]">
                    {lang.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={handleSwapLanguages}
              className="mt-6 md:mt-8 px-4 py-3 bg-red-500/20 hover:bg-red-500 border border-red-500/30 hover:border-red-500 rounded-xl text-white font-medium transition-all duration-300 hover:shadow-[0_0_30px_rgba(239,68,68,0.2)]"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
            </button>

            <div className="flex-1 w-full">
              <label className="block text-gray-400 text-sm font-medium mb-2">To</label>
              <select
                value={targetLang}
                onChange={(e) => setTargetLang(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors"
              >
                {languages.map((lang) => (
                  <option key={lang.code} value={lang.code} className="bg-[#1a1a1a]">
                    {lang.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Text Areas avec icône ✕ */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Source Text */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-gray-400 text-sm font-medium">Source Text</label>
                {(sourceText || targetText) && (
                  <button
                    onClick={clearAll}
                    className="text-gray-500 hover:text-red-500 transition-colors duration-300 p-1"
                    title="Effacer tout"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
              <textarea
                value={sourceText}
                onChange={(e) => setSourceText(e.target.value)}
                placeholder="Enter text to translate..."
                className="w-full h-48 bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors resize-none"
              />
            </div>

            {/* Target Text */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-gray-400 text-sm font-medium">Translated Text</label>
                {targetText && (
                  <button
                    onClick={() => navigator.clipboard.writeText(targetText)}
                    className="text-gray-500 hover:text-blue-400 transition-colors duration-300 p-1"
                    title="Copier la traduction"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                    </svg>
                  </button>
                )}
              </div>
              <div className="relative">
                <textarea
                  value={targetText}
                  readOnly
                  placeholder="Translation will appear here..."
                  className="w-full h-48 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-gray-300 placeholder-gray-500 resize-none"
                />
              </div>
            </div>
          </div>

          {/* Translate Button */}
          <div className="mt-6 flex justify-center">
            <button
              onClick={handleTranslate}
              className="px-10 py-3 bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 rounded-xl text-white font-medium text-lg transition-all duration-300 hover:shadow-[0_0_40px_rgba(239,68,68,0.3)] hover:-translate-y-0.5"
            >
              Translate →
            </button>
          </div>

        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="max-w-7xl mx-auto border-t border-white/5 py-8 text-center mt-12">
        <p className="text-gray-500 text-sm md:text-base tracking-wide">
          Made with <span className="text-red-500 inline-block hover:scale-125 transition-transform duration-300">❤️</span> for the Hassaniya community
        </p>
      </footer>

    </main>
  );
}