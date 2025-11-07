"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export default function Nav() {
  const { theme, setTheme } = useTheme();
  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-200/70 bg-white/60 backdrop-blur dark:border-neutral-800/70 dark:bg-neutral-950/60">
      <div className="container flex items-center justify-between px-6 py-4">
        <Link href="/" className="font-semibold tracking-tight">Your Name</Link>
        <nav className="flex items-center gap-6">
          <Link href="#projects" className="nav-link">Projects</Link>
          <Link href="#about" className="nav-link">About</Link>
          <Link href="#contact" className="nav-link">Contact</Link>
          <button aria-label="Toggle theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className="nav-link">
            <Sun className="hidden h-5 w-5 dark:block" />
            <Moon className="h-5 w-5 dark:hidden" />
          </button>
        </nav>
      </div>
    </header>
  );
}
