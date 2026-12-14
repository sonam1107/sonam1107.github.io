import { useEffect } from "react";
import { motion } from "motion/react";
import { backgrounds, palettes } from "../theme/themes";
import Icon from "./Icon";

function Toggle({ label, hint, checked, onChange }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl bg-surface p-4 ring-1 ring-line">
      <span>
        <span className="block font-medium">{label}</span>
        <span className="block text-sm text-muted">{hint}</span>
      </span>
      <input type="checkbox" className="peer sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="relative h-6 w-11 shrink-0 rounded-full bg-line transition peer-checked:bg-primary peer-focus-visible:ring-2 peer-focus-visible:ring-accent after:absolute after:left-1 after:top-1 after:h-4 after:w-4 after:rounded-full after:bg-text after:transition peer-checked:after:translate-x-5 peer-checked:after:bg-bg" />
    </label>
  );
}

// A side panel where visitors restyle the whole site live.
export default function ThemeLab({ settings, setSettings, onShuffle, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const set = (patch) => setSettings((s) => ({ ...s, ...patch }));

  return (
    <motion.div className="fixed inset-0 z-[75]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="absolute inset-0 bg-bg/40 backdrop-blur-sm" onClick={onClose} />
      <motion.aside
        role="dialog"
        aria-modal="true"
        aria-label="Theme Lab"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 34 }}
        className="absolute right-0 top-0 flex h-full w-full max-w-sm flex-col gap-6 overflow-y-auto border-l border-line bg-bg/95 p-6 backdrop-blur-xl"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="font-mono text-xs text-primary">make it yours</p>
            <h2 className="font-display text-2xl font-bold">Theme Lab</h2>
          </div>
          <button onClick={onClose} autoFocus className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-line" aria-label="Close Theme Lab">
            <Icon name="close" />
          </button>
        </div>

        <div>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-semibold">Colors</h3>
            <button onClick={onShuffle} className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-primary ring-1 ring-primary/40 transition hover:bg-primary hover:text-bg">
              <Icon name="shuffle" size={14} />
              Shuffle
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {Object.entries(palettes).map(([key, p]) => (
              <button
                key={key}
                onClick={() => set({ palette: key, custom: null })}
                className={`rounded-2xl p-3 text-left ring-1 transition ${settings.palette === key && !settings.custom ? "ring-2 ring-primary" : "ring-line hover:ring-primary/40"}`}
                style={{ background: p.bg, color: p.text }}
              >
                <span className="flex gap-1">
                  {[p.primary, p.secondary, p.accent].map((c) => (
                    <span key={c} className="h-5 w-5 rounded-full" style={{ background: c }} />
                  ))}
                </span>
                <span className="mt-2 block text-sm font-medium">{p.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-3 font-semibold">Background</h3>
          <div className="flex flex-wrap gap-2">
            {Object.entries(backgrounds).map(([key, name]) => (
              <button
                key={key}
                onClick={() => set({ background: key })}
                className={`rounded-full px-4 py-2 text-sm ring-1 transition ${settings.background === key ? "bg-primary text-bg ring-primary" : "text-muted ring-line hover:text-text"}`}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Toggle label="Calm mode" hint="Stops moving animations" checked={settings.calm} onChange={(calm) => set({ calm })} />
          <Toggle label="Cursor ring" hint="A ring that follows your mouse" checked={settings.cursor} onChange={(cursor) => set({ cursor })} />
        </div>

        <p className="mt-auto text-sm text-muted">
          Tip: press <kbd className="rounded bg-surface px-1.5 py-0.5 font-mono ring-1 ring-line">T</kbd> anywhere to shuffle colors.
        </p>
      </motion.aside>
    </motion.div>
  );
}
