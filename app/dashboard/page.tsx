// app/dashboard/page.tsx
"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Dashboard() {
  const { t, language } = useLanguage();

  return (
    <main 
      className="min-h-screen bg-gradient-page text-page p-4 md:p-6"
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      {/* Navbar réduite - padding plus petit */}
      <header className="max-w-7xl mx-auto bg-glass backdrop-blur-xl border border-page rounded-full px-4 py-2 md:px-6 md:py-2.5 shadow-2xl flex justify-center items-center mb-6 md:mb-8">
        <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet" />
        {/* Logo avec dir="ltr" pour forcer l'écriture anglaise - taille réduite */}
        <div className="flex items-center font-bold gap-1" dir="ltr">
          <span className="text-page text-3xl md:text-5xl drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">T</span>
          <div className="relative flex items-center mx-1">
            <div className="w-7 h-7 md:w-10 md:h-10 bg-red-500 rounded-full shadow-[0_0_25px_rgba(239,68,68,0.4)]"></div>
            <div className="absolute bottom-0 right-0 w-0 h-0 border-l-[6px] md:border-l-[8px] border-l-transparent border-t-[6px] md:border-t-[8px] border-t-red-500 rotate-[10deg]"></div>
          </div>
          <span className="text-page text-3xl md:text-5xl drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">rjemli</span>
        </div>
      </header>

      <section className="max-w-5xl mx-auto text-center py-6 md:py-10">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-page drop-shadow-[0_0_40px_rgba(239,68,68,0.15)]">
          {t.dashboardTarjemli} <span className="text-red-500 text-3xl md:text-5xl lg:text-6xl">AI</span>
        </h1>
        <p className="text-xl md:text-3xl mt-3 text-page-secondary font-light tracking-wide">
          {t.dashboardSubtitle}
        </p>
        <p className="max-w-3xl mx-auto mt-6 text-base md:text-lg text-page-secondary leading-relaxed bg-glass backdrop-blur-sm border border-page rounded-3xl px-6 py-4 md:px-10 md:py-5">
          {t.dashboardDescription}
        </p>
      </section>

      <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 md:gap-8 pb-10 md:pb-14">
        {[
          {
            icon: 'edit_note',
            title: t.dashboardTextTranslation,
            desc: t.dashboardTextDesc,
            link: '/text',
          },
          {
            icon: 'keyboard_voice',
            title: t.dashboardVoiceTranslation,
            desc: t.dashboardVoiceDesc,
            link: '/voice',
          },
        ].map((feature) => (
          <div
            key={feature.title}
            className="group bg-glass backdrop-blur-xl border border-page rounded-3xl p-6 md:p-8 hover:bg-page/5 hover:border-red-500/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_-15px_rgba(239,68,68,0.15)]"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-red-500 to-red-700 rounded-2xl flex items-center justify-center shadow-[0_8px_30px_rgba(239,68,68,0.3)] group-hover:shadow-[0_8px_40px_rgba(239,68,68,0.5)] transition-all duration-300">
                <span className="material-icons text-white text-2xl md:text-3xl">{feature.icon}</span>
              </div>
              <h2 className="text-xl md:text-2xl font-bold text-page">{feature.title}</h2>
            </div>
            <p className="mt-4 text-page-secondary text-base md:text-lg leading-relaxed">{feature.desc}</p>
            <Link href={feature.link}>
              <button className="mt-6 px-6 py-2.5 md:px-8 md:py-3 bg-red-500/20 hover:bg-red-500 border border-red-500/30 hover:border-red-500 rounded-xl text-page font-medium transition-all duration-300 hover:shadow-[0_0_30px_rgba(239,68,68,0.2)] hover:-translate-y-0.5 text-sm md:text-base">
                {t.dashboardTryNow}
              </button>
            </Link>
          </div>
        ))}
      </section>

      <footer className="max-w-7xl mx-auto border-t border-page py-6 text-center">
        <p className="text-page-secondary text-xs md:text-sm tracking-wide flex items-center justify-center gap-2">
          <span>{t.flower}</span>
          <span>{t.dashboardFooter}</span>
          <span>{t.flower}</span>
        </p>
      </footer>
    </main>
  );
}