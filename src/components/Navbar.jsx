import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Icon from "./Icon";

export const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

// Floating pill menu. The highlight slides to the section you are reading.
export default function Navbar({ active, onTheme, onPalette, onRecruiter }) {
  const [open, setOpen] = useState(false);
  const isMac = typeof navigator !== "undefined" && /Mac/.test(navigator.platform);

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav className="glass flex w-full max-w-4xl items-center gap-1 rounded-full px-2 py-2 shadow-2xl shadow-black/20">
        <a href="#home" className="mr-1 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary font-display text-sm font-bold text-bg" aria-label="Go to top">
          SS
        </a>

        <ul className="hidden flex-1 items-center justify-center md:flex">
          {sections.map((s) => (
            <li key={s.id} className="relative">
              <a href={`#${s.id}`} className={`relative z-10 block rounded-full px-3.5 py-2 text-sm transition-colors ${active === s.id ? "text-bg" : "text-muted hover:text-text"}`}>
                {s.label}
              </a>
              {active === s.id && (
                <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-text" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
              )}
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-1">
          <button onClick={onPalette} className="hidden items-center gap-2 rounded-full px-3 py-2 text-xs text-muted transition hover:bg-surface hover:text-text sm:flex" title="Search and shortcuts">
            <Icon name="command" size={14} />
            <kbd className="font-mono">{isMac ? "⌘K" : "Ctrl K"}</kbd>
          </button>
          <button onClick={onTheme} className="grid h-9 w-9 place-items-center rounded-full text-muted transition hover:bg-surface hover:text-text" aria-label="Open Theme Lab" title="Theme Lab">
            <Icon name="palette" />
          </button>
          <button onClick={onRecruiter} className="flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-3.5 py-2 text-sm font-semibold text-bg transition hover:brightness-110">
            <Icon name="briefcase" size={15} />
            <span className="hidden sm:inline">Recruiter mode</span>
          </button>
          <button onClick={() => setOpen((o) => !o)} className="grid h-9 w-9 place-items-center rounded-full text-muted md:hidden" aria-label="Open menu" aria-expanded={open}>
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            className="glass absolute top-16 w-[calc(100%-2rem)] max-w-sm rounded-3xl p-2 md:hidden"
          >
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} onClick={() => setOpen(false)} className={`block rounded-2xl px-4 py-3 ${active === s.id ? "bg-text text-bg" : "text-text"}`}>
                  {s.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
