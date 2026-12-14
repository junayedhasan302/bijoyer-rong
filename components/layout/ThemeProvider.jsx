"use client";

import { createContext, useContext, useEffect, useState, useSyncExternalStore } from "react";
import { MotionConfig } from "framer-motion";

const ThemeContext = createContext({
  theme: "dark",
  toggleTheme: () => {},
});

const emptySubscribe = () => () => {};

function getInitialTheme() {
  if (typeof window === "undefined") return "dark";
  try {
    const saved = localStorage.getItem("bijoyer-rong-theme");
    return saved === "light" || saved === "dark" ? saved : "dark";
  } catch {
    return "dark";
  }
}

export function ThemeProvider({ children }) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("bijoyer-rong-theme", next);
    } catch {}
  };

  return (
    <ThemeContext.Provider value={{ theme: isClient ? theme : "dark", toggleTheme }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
