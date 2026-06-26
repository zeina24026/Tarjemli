// app/providers.tsx
"use client";

import { ThemeProvider } from "next-themes";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { useEffect, useState } from "react";

export function Providers({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <ThemeProvider
      attribute="data-theme"
      defaultTheme="dark"
      enableSystem={false}
      enableColorScheme={false}
      storageKey="theme"
      // Empêche l'injection de script supplémentaire
      disableTransitionOnChange={true}
    >
      <LanguageProvider>
        {/* Empêche l'hydratation mismatch */}
        {mounted ? children : <div style={{ visibility: 'hidden' }}>{children}</div>}
      </LanguageProvider>
    </ThemeProvider>
  );
}