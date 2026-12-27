"use client";

import { Toaster } from "react-hot-toast";
import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext({ theme: "light", toggleTheme: () => {} });

export function useTheme() {
  return useContext(ThemeContext);
}

export default function Providers({ children }) {
  const [theme, setTheme] = useState("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("hh-theme") || "light";
    setTheme(saved);
    document.documentElement.setAttribute("data-theme", saved);
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem("hh-theme", next);
    document.documentElement.setAttribute("data-theme", next);
  };

  // Avoid hydration mismatch by rendering children always; theme applies on mount.
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, mounted }}>
      {children}
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3500,
          style: { fontSize: "14px" },
        }}
      />
    </ThemeContext.Provider>
  );
}
