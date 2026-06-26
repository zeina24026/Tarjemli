// app/components/ThemeToggle.tsx (avec image)
'use client'

import { useTheme } from 'next-themes'
import { useState, useEffect } from 'react'

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  const toggleTheme = () => {
    setTheme(theme === 'retro' ? 'dark' : 'retro')
  }

  return (
    <button
      onClick={toggleTheme}
      className="
        fixed
        bottom-4
        left-4
        w-14
        h-14
        rounded-full
        bg-gradient-to-br from-red-500 to-red-700
        flex
        items-center
        justify-center
        shadow-xl
        z-50
        overflow-hidden
        p-[3px]
        hover:scale-110
        transition-transform
        duration-200
        cursor-pointer
      "
    >
      <div className="w-full h-full rounded-full bg-white dark:bg-black flex items-center justify-center transition-colors duration-300">
        <img 
          src="/t.png" 
          alt="Tarjemli"
          className="w-4/5 h-4/5 object-contain dark:invert transition-all duration-300"
        />
      </div>
    </button>
  )
}