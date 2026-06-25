"use client";

import Link from "next/link";

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#0a0a0a] to-[#1a1a1a] text-white p-4 md:p-6">

      {/* --- GLASS HEADER --- */}
      <header className="max-w-7xl mx-auto bg-white/5 backdrop-blur-xl border border-white/10 rounded-full px-6 py-3 md:px-10 md:py-4 shadow-2xl flex justify-center items-center mb-8 md:mb-12">
        <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet" />
        <div className="flex items-center font-bold gap-1">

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

        </div>
      </header>

      {/* --- HERO SECTION --- */}
      <section className="max-w-5xl mx-auto text-center py-8 md:py-16">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black bg-gradient-to-r from-white via-white to-gray-300 bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(239,68,68,0.15)]">
          Tarjemli <span className="bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">AI</span>
        </h1>

        <p className="text-2xl md:text-4xl mt-4 text-gray-300 font-light tracking-wide">
          Translate English ↔ Hassaniya
        </p>

        <p className="max-w-3xl mx-auto mt-10 text-lg md:text-xl text-gray-400 leading-relaxed bg-white/5 backdrop-blur-sm border border-white/5 rounded-3xl px-6 py-5 md:px-10 md:py-6">
          Tarjemli is an AI assistant that helps translate texts and voices between English and Hassaniya quickly and easily.
        </p>
      </section>

      {/* --- FEATURES GRID --- */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 md:gap-8 pb-12 md:pb-20">

        {[
          {
            icon: 'edit',
            title: 'Text Translation',
            desc: 'Translate written text between English and Hassaniya using AI.',
            link: '/text',
          },
          {
            icon: 'keyboard_voice',
            title: 'Voice Translation',
            desc: 'Translate your voice directly between English and Hassaniya.',
            link: '/voice',
          },
        ].map((feature) => (
          <div
            key={feature.title}
            className="group bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-10 hover:bg-white/10 hover:border-red-500/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_-15px_rgba(239,68,68,0.15)]"
          >
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-700 rounded-2xl flex items-center justify-center shadow-[0_8px_30px_rgba(239,68,68,0.3)] group-hover:shadow-[0_8px_40px_rgba(239,68,68,0.5)] transition-all duration-300">
                <span className="material-icons text-white text-3xl">
                  {feature.icon}
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-white/90">
                {feature.title}
              </h2>
            </div>

            <p className="mt-5 text-gray-400 text-lg leading-relaxed">
              {feature.desc}
            </p>

            <Link href={feature.link}>
              <button className="mt-8 px-8 py-3 bg-red-500/20 hover:bg-red-500 border border-red-500/30 hover:border-red-500 rounded-xl text-white font-medium transition-all duration-300 hover:shadow-[0_0_30px_rgba(239,68,68,0.2)] hover:-translate-y-0.5">
                Try it now →
              </button>
            </Link>
          </div>
        ))}

      </section>

      {/* --- FOOTER --- */}
      <footer className="max-w-7xl mx-auto border-t border-white/5 py-8 text-center">
        <p className="text-gray-500 text-sm md:text-base tracking-wide">
          Made with <span className="text-red-500 inline-block hover:scale-125 transition-transform duration-300">❤️</span> for the Hassaniya community
        </p>
      </footer>

    </main>
  );
}