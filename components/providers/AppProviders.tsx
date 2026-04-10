"use client";

import { ThemeProvider } from "next-themes";
import React, { ReactNode } from "react";

function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider 
        attribute="class" 
        defaultTheme="system" 
        enableSystem
    >
      {children}
    </ThemeProvider>
  );
}

export default AppProviders;
