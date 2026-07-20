"use client";

import { useState, useSyncExternalStore } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import NavLinks from "./NavLinks";

const subscribeToHydration = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const hydrated = useSyncExternalStore(
    subscribeToHydration,
    getClientSnapshot,
    getServerSnapshot,
  );
  const isDark = hydrated && resolvedTheme === "dark";

  const toggleDarkMode = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:pt-6"
    >
      <nav
        aria-label="Primary navigation"
        className="relative mx-auto flex max-w-max items-center justify-center gap-3"
      >
        <button
          type="button"
          onClick={toggleDarkMode}
          className="
          group

          flex
          h-11
          w-11
          items-center
          justify-center

          rounded-full

          bg-zinc-200/50
          dark:bg-neutral-900/40

          backdrop-blur-md

          border
          border-zinc-300/50
          dark:border-neutral-800/40

          shadow-lg
          shadow-black/5
          dark:shadow-black/20

          transition
          duration-300

          hover:bg-zinc-300/60
          hover:border-zinc-400

          dark:hover:bg-neutral-800/60
          dark:hover:border-neutral-600

          focus-visible:outline-2
          focus-visible:outline-offset-2
          focus-visible:outline-zinc-900
          dark:focus-visible:outline-white
          "
          aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
        >
          {isDark ? (
            <Sun
              className="
              h-4
              w-4

              text-black
              dark:text-neutral-400

              transition
              duration-300

              group-hover:text-zinc-600
              dark:group-hover:text-white
              "
            />
          ) : (
            <Moon
              className="
              h-4
              w-4

              text-black
              dark:text-neutral-400

              transition
              duration-300

              group-hover:text-zinc-600
              dark:group-hover:text-white
              "
            />
          )}
        </button>

        <div
          className="
          hidden
          h-11
          items-center
          md:flex

          rounded-full

          bg-zinc-200/50
          dark:bg-neutral-900/40

          backdrop-blur-md

          border
          border-zinc-300/50
          dark:border-neutral-800/40

          px-10

          shadow-lg
          shadow-black/5
          dark:shadow-black/20
          "
        >
          <NavLinks />
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-300/50 bg-zinc-200/70 shadow-lg shadow-black/5 backdrop-blur-md transition hover:bg-zinc-300/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 md:hidden dark:border-neutral-800/40 dark:bg-neutral-900/70 dark:shadow-black/20 dark:hover:bg-neutral-800/70 dark:focus-visible:outline-white"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        {menuOpen && (
          <div
            id="mobile-navigation"
            className="absolute right-0 top-14 w-56 rounded-2xl border border-zinc-200 bg-white/95 p-2 shadow-2xl backdrop-blur-xl md:hidden dark:border-zinc-800 dark:bg-zinc-950/95"
          >
            <NavLinks direction="vertical" onNavigate={() => setMenuOpen(false)} />
          </div>
        )}
      </nav>
    </header>
  );
}
