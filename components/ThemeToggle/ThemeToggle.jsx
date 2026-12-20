"use client";
import { useState, useEffect } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme") === "dark";
    document.documentElement.classList.toggle("dark", saved);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDark(saved);
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }

  return (
    <button onClick={toggle}>
      {dark ? "☀️ Claro" : "🌙 Escuro"}
    </button>
  );
}