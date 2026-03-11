"use client";

import { useEffect } from "react";

export function CompanyThemeProvider({ 
  primaryColor, 
  children 
}: { 
  primaryColor?: string, 
  children: React.ReactNode 
}) {
  useEffect(() => {
    if (primaryColor) {
      document.documentElement.style.setProperty('--primary', primaryColor);
    }
  }, [primaryColor]);

  return <>{children}</>;
}