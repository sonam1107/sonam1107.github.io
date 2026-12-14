import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, MotionConfig } from "motion/react";
import { profile } from "./data/profile";
import { applyPalette, backgrounds, palettes, randomPalette } from "./theme/themes";
import { usePersistentState } from "./hooks/usePersistentState";
import { useActiveSection } from "./hooks/useActiveSection";
import Background from "./components/Background";
import Navbar, { sections } from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Journey from "./components/Journey";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ThemeLab from "./components/ThemeLab";
import CommandPalette from "./components/CommandPalette";
import Terminal from "./components/Terminal";
import RecruiterMode from "./components/RecruiterMode";
import Toast from "./components/Toast";
import { CursorRing, ScrollProgress } from "./components/effects";
import { burstConfetti } from "./lib/confetti";

const sectionIds = sections.map((s) => s.id);
const defaults = { palette: "mint", custom: null, background: "aurora", calm: false, cursor: true };

export default function App() {
  const [settings, setSettings] = usePersistentState("portfolio-settings", defaults);
  const [overlay, setOverlay] = useState(() => (new URLSearchParams(window.location.search).has("recruiter") ? "recruiter" : null));
  const [toast, setToast] = useState("");
  const active = useActiveSection(sectionIds);

  const palette = settings.custom || palettes[settings.palette] || palettes.mint;

  useEffect(() => {
    applyPalette(palette);
  }, [palette]);
  useEffect(() => {
    document.documentElement.dataset.calm = settings.calm ? "true" : "false";
  }, [settings.calm]);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(id);
  }, [toast]);

  const close = useCallback(() => setOverlay(null), []);
  const showToast = useCallback((msg) => setToast(msg), []);
  const shuffle = useCallback(() => {
    setSettings((s) => ({ ...s, custom: randomPalette() }));
    setToast("New colors! Open the Theme Lab to keep a favourite.");
  }, [setSettings]);
  const setTheme = useCallback((key) => setSettings((s) => ({ ...s, palette: key, custom: null })), [setSettings]);
  const setBackground = useCallback((key) => setSettings((s) => ({ ...s, background: key })), [setSettings]);

  // Keyboard shortcuts: Ctrl/Cmd+K opens the palette, T shuffles colors, ` opens the terminal.
  useEffect(() => {
    const onKey = (e) => {
      const typing = e.target.closest?.("input, textarea, [contenteditable='true']");
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOverlay((o) => (o === "palette" ? null : "palette"));
        return;
      }
      if (typing || overlay || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key.toLowerCase() === "t") shuffle();
      if (e.key === "`") {
        e.preventDefault();
        setOverlay("terminal");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [overlay, shuffle]);

  const goTo = (id) => () => document.getElementById(id)?.scrollIntoView({ behavior: settings.calm ? "auto" : "smooth" });

  const actions = useMemo(
    () => [
      ...sections.map((s) => ({ group: "Go to", label: s.label, icon: "arrow", run: goTo(s.id) })),
      { group: "Do", label: "Open recruiter mode", icon: "briefcase", keywords: "summary hire", run: () => setOverlay("recruiter") },
      { group: "Do", label: "Open terminal", icon: "terminal", hint: "`", keywords: "console cli", run: () => setOverlay("terminal") },
      { group: "Do", label: "Copy my email", icon: "copy", keywords: "contact mail", run: () => navigator.clipboard?.writeText(profile.email).then(() => showToast("Email copied"), () => showToast(profile.email)) },
      { group: "Do", label: "Download resume", icon: "download", keywords: "cv pdf", run: () => { const a = document.createElement("a"); a.href = profile.resume; a.download = ""; a.click(); burstConfetti(); } },
      { group: "Do", label: "Open GitHub", icon: "github", run: () => window.open(profile.github, "_blank", "noopener") },
      { group: "Look", label: "Open Theme Lab", icon: "palette", keywords: "color design", run: () => setOverlay("theme") },
      { group: "Look", label: "Shuffle colors", icon: "shuffle", hint: "T", keywords: "random theme", run: shuffle },
      ...Object.entries(palettes).map(([key, p]) => ({ group: "Look", label: `Theme: ${p.name}`, icon: "palette", run: () => setTheme(key) })),
      ...Object.entries(backgrounds).map(([key, name]) => ({ group: "Look", label: `Background: ${name}`, icon: "sparkles", run: () => setBackground(key) })),
      { group: "Look", label: settings.calm ? "Turn animations back on" : "Calm mode (stop animations)", icon: "star", run: () => setSettings((s) => ({ ...s, calm: !s.calm })) },
    ],
    // goTo only depends on settings.calm, which is listed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [settings.calm, shuffle, setTheme, setBackground, showToast, setSettings]
  );

  return (
    <MotionConfig reducedMotion={settings.calm ? "always" : "user"}>
      <a href="#about" className="sr-only z-[100] rounded-full bg-text px-4 py-2 text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <ScrollProgress />
      <Background type={settings.background} palette={palette} calm={settings.calm} />
      {settings.cursor && !settings.calm && <CursorRing />}

      <Navbar active={active} onTheme={() => setOverlay("theme")} onPalette={() => setOverlay("palette")} onRecruiter={() => setOverlay("recruiter")} />

      <main>
        <Hero onTerminal={() => setOverlay("terminal")} />
        <About />
        <Projects />
        <Skills />
        <Journey />
        <Contact onToast={showToast} />
      </main>
      <Footer onPalette={() => setOverlay("palette")} onTerminal={() => setOverlay("terminal")} />

      <AnimatePresence>
        {overlay === "theme" && <ThemeLab key="theme" settings={settings} setSettings={setSettings} onShuffle={shuffle} onClose={close} />}
        {overlay === "palette" && <CommandPalette key="palette" actions={actions} onClose={close} />}
        {overlay === "terminal" && (
          <Terminal key="terminal" onClose={close} onTheme={setTheme} onBackground={setBackground} onShuffle={shuffle} onRecruiter={() => setOverlay("recruiter")} />
        )}
        {overlay === "recruiter" && <RecruiterMode key="recruiter" onClose={close} onToast={showToast} />}
      </AnimatePresence>
      <Toast message={toast} />
    </MotionConfig>
  );
}
