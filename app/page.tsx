// app/page.tsx
"use client";

import Image from "next/image";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Home() {
  const router = useRouter();
  const { t, language } = useLanguage();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/dashboard");
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <main 
      className="relative min-h-screen overflow-hidden bg-gradient-page flex items-center justify-center"
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="absolute top-[-150px] left-[-150px] w-[400px] h-[400px] rounded-full bg-red-500/20 blur-3xl opacity-40" />
      <div className="absolute bottom-[-150px] right-[-150px] w-[350px] h-[350px] rounded-full bg-red-600/10 blur-3xl" />

      <div className="relative bg-card backdrop-blur-xl rounded-[40px] shadow-2xl border border-page px-20 py-16 flex flex-col items-center">
        <div className="animate-pulse">
          <Image
            src="/logo.png"
            alt="Tarjemli"
            width={220}
            height={220}
            priority
            className="object-contain drop-shadow-[0_20px_30px_rgba(255,0,0,0.3)]"
          />
        </div>

        <h1 
          className="mt-8 text-5xl font-black text-page" 
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {t.homeWelcomeTo}
          <span className="text-red-500"> {t.homeTarjemli}</span>
        </h1>

        <p 
          className="mt-5 text-center text-page-secondary text-lg max-w-lg leading-relaxed" 
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {t.homeDescription}
        </p>

        <div className="mt-12 flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500 animate-bounce" />
          <div className="w-3 h-3 rounded-full bg-red-400 animate-bounce delay-150" />
          <div className="w-3 h-3 rounded-full bg-red-300 animate-bounce delay-300" />
        </div>
      </div>
    </main>
  );
}