"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

export default function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  const current = theme === "system" ? resolvedTheme : theme;

  return (
    <button
      onClick={() => setTheme(current === "dark" ? "light" : "dark")}
      className="px-4 py-2 rounded-xl text-sm font-semibold transition"
      style={{
        background: "var(--primary)",
        color: "var(--primary-foreground)",
      }}
    >
      {current === "dark" ? "☀️ Light" : "🌙 Dark"}
    </button>
  );
}
