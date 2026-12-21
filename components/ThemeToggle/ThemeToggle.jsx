"use client";

import { useState, useEffect, useRef } from "react";
import { navLink, dropdownLink } from "@/components/Navbar/navStyles";

const options = [
  { label: "Claro", isDark: false },
  { label: "Escuro", isDark: true },
];

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const saved = localStorage.getItem("theme") === "dark";
    document.documentElement.classList.toggle("dark", saved);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDark(saved);
  }, []);

  // Fecha o menu ao clicar fora dele.
  useEffect(() => {
    function handleClickOutside(event) {
      if (!containerRef.current?.contains(event.target)) setIsOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function closeAndFocus() {
    setIsOpen(false);
    buttonRef.current?.focus();
  }

  function selectTheme(isDark) {
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
    closeAndFocus();
  }

  function handleKeyDown(event) {
    if (event.key === "Escape" && isOpen) closeAndFocus();
  }

  return (
    <div ref={containerRef} className="relative" onKeyDown={handleKeyDown}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="menu-tema"
        onClick={() => setIsOpen((open) => !open)}
        className={navLink}
      >
        Tema
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="currentColor"
          className={`h-4 w-4 transition-transform motion-reduce:transition-none ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          <path d="M5.5 7.5 10 12l4.5-4.5-1-1L10 10 6.5 6.5z" />
        </svg>
      </button>

      {isOpen && (
        <ul
          id="menu-tema"
          className="absolute right-0 top-full z-40 mt-2 min-w-36 rounded-md border border-neutral-200 bg-white p-2 shadow-sm"
        >
          {options.map((option) => (
            <li key={option.label}>
              <button
                type="button"
                aria-pressed={dark === option.isDark}
                onClick={() => selectTheme(option.isDark)}
                className={`${dropdownLink} flex w-full items-center justify-between gap-4`}
              >
                {option.label}
                {dark === option.isDark && <span aria-hidden="true">✓</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}