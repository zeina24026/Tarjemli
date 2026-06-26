// app/components/SettingsMenu.tsx
'use client'

import { useState, useEffect, useRef } from 'react'
import { useTheme } from 'next-themes'
import { useLanguage } from '@/contexts/LanguageContext'

export default function SettingsMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()
  const { language, handleLanguageChange, t } = useLanguage()
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme)
    setIsOpen(false)
  }

  // Ne pas rendre avant le montage pour éviter l'hydratation mismatch
  if (!mounted) {
    return (
      <div className="fixed bottom-4 left-4 z-50">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center shadow-lg overflow-hidden p-[1.5px] border border-white/20 dark:border-white/10">
          <div className="w-full h-full rounded-full bg-white dark:bg-black flex items-center justify-center">
            <div className="w-5 h-5 bg-gray-300 dark:bg-gray-600 rounded-full animate-pulse" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div ref={menuRef} className="fixed bottom-4 left-4 z-50">
      <button
        onClick={toggleMenu}
        className="w-10 h-10 rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 overflow-hidden p-[1.5px] border border-white/30 dark:border-white/15"
      >
        <div className="w-full h-full rounded-full bg-white dark:bg-black flex items-center justify-center transition-colors duration-300">
          <img 
            src="/t.png" 
            alt="Tarjemli"
            className="w-3/5 h-3/5 object-contain dark:invert transition-all duration-300"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              const parent = e.currentTarget.parentElement;
              if (parent) {
                parent.innerHTML = '<span class="text-red-500 font-bold text-sm">T</span>';
              }
            }}
          />
        </div>
      </button>

      {isOpen && (
        <div 
          className="absolute bottom-14 left-0 bg-white/95 dark:bg-[#1a1a1a]/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 dark:border-white/10 w-48 overflow-hidden animate-slideUp"
          dir={language === 'ar' ? 'rtl' : 'ltr'}
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {/* Header avec dégradé plus doux */}
          <div className="px-3.5 py-2 bg-gradient-to-r from-red-500/90 to-red-700/90">
            <h3 className="text-white font-bold text-[10px] tracking-widest uppercase text-center">
              {t?.settings || 'Settings'}
            </h3>
          </div>

          {/* Section Langue */}
          <div className="px-3.5 py-2 border-b border-gray-100/50 dark:border-gray-800/50">
            <label className="text-[9px] text-gray-400 dark:text-gray-500 font-medium uppercase tracking-[0.15em]">
              {t?.language || 'Language'}
            </label>
            <div className="mt-1 space-y-0.5">
              <button
                onClick={() => handleLanguageChange('en')}
                className={`w-full text-left px-2 py-1 rounded-lg text-[10px] transition-all duration-200 ${
                  language === 'en' 
                    ? 'bg-red-500/10 text-red-600 dark:text-red-400' 
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100/50 dark:hover:bg-gray-800/50'
                }`}
              >
                <span className="mr-1.5">🇬🇧</span> {t?.english || 'English'}
              </button>
              <button
                onClick={() => handleLanguageChange('fr')}
                className={`w-full text-left px-2 py-1 rounded-lg text-[10px] transition-all duration-200 ${
                  language === 'fr' 
                    ? 'bg-red-500/10 text-red-600 dark:text-red-400' 
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100/50 dark:hover:bg-gray-800/50'
                }`}
              >
                <span className="mr-1.5">🇫🇷</span> {t?.french || 'Français'}
              </button>
              <button
                onClick={() => handleLanguageChange('ar')}
                className={`w-full text-left px-2 py-1 rounded-lg text-[10px] transition-all duration-200 ${
                  language === 'ar' 
                    ? 'bg-red-500/10 text-red-600 dark:text-red-400' 
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100/50 dark:hover:bg-gray-800/50'
                }`}
              >
                <span className="mr-1.5">🇸🇦</span> {t?.arabic || 'العربية'}
              </button>
            </div>
          </div>

          {/* Section Thème */}
          <div className="px-3.5 py-2">
            <label className="text-[9px] text-gray-400 dark:text-gray-500 font-medium uppercase tracking-[0.15em]">
              {t?.theme || 'Theme'}
            </label>
            <div className="mt-1 space-y-0.5">
              <button
                onClick={() => handleThemeChange('retro')}
                className={`w-full text-left px-2 py-1 rounded-lg text-[10px] transition-all duration-200 flex items-center gap-2 ${
                  theme === 'retro' 
                    ? 'bg-red-500/10 text-red-600 dark:text-red-400' 
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100/50 dark:hover:bg-gray-800/50'
                }`}
              >
                <span className="text-sm">☀️</span>
                <span>{t?.lightMode || 'Clair'}</span>
                {theme === 'retro' && <span className="ml-auto text-red-500 text-[9px]">✓</span>}
              </button>
              <button
                onClick={() => handleThemeChange('dark')}
                className={`w-full text-left px-2 py-1 rounded-lg text-[10px] transition-all duration-200 flex items-center gap-2 ${
                  theme === 'dark' 
                    ? 'bg-red-500/10 text-red-600 dark:text-red-400' 
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100/50 dark:hover:bg-gray-800/50'
                }`}
              >
                <span className="text-sm">🌑</span>
                <span>{t?.darkMode || 'Sombre'}</span>
                {theme === 'dark' && <span className="ml-auto text-red-500 text-[9px]">✓</span>}
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(8px) scale(0.96);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-slideUp {
          animation: slideUp 0.2s ease-out;
        }
      `}</style>
    </div>
  )
}