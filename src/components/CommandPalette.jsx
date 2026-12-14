import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import Icon from "./Icon";

// A searchable list of actions, opened with Ctrl+K (or Cmd+K on a Mac).
export default function CommandPalette({ actions, onClose }) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const listRef = useRef(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((a) => `${a.label} ${a.group} ${a.keywords || ""}`.toLowerCase().includes(q));
  }, [actions, query]);

  useEffect(() => {
    setIndex(0);
  }, [query]);

  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${index}"]`)?.scrollIntoView({ block: "nearest" });
  }, [index]);

  const run = (action) => {
    onClose();
    // Let the palette close before the action scrolls or opens something else.
    setTimeout(action.run, 60);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && results[index]) {
      run(results[index]);
    } else if (e.key === "Escape") {
      onClose();
    }
  };

  let lastGroup = "";

  return (
    <motion.div className="fixed inset-0 z-[80] flex items-start justify-center bg-bg/60 p-4 pt-[14vh] backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        initial={{ scale: 0.96, y: -10 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.96, y: -10 }}
        className="w-full max-w-xl overflow-hidden rounded-3xl border border-line bg-bg shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-line px-5">
          <Icon name="command" className="text-muted" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Type a command or search..."
            className="w-full bg-transparent py-4 text-text outline-none placeholder:text-muted"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={results[index] ? `palette-${index}` : undefined}
          />
          <kbd className="rounded-md px-2 py-1 font-mono text-xs text-muted ring-1 ring-line">esc</kbd>
        </div>
        <ul id="palette-list" ref={listRef} role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
          {results.length === 0 && <li className="px-4 py-8 text-center text-muted">Nothing found for "{query}"</li>}
          {results.map((a, i) => {
            const header = a.group !== lastGroup;
            lastGroup = a.group;
            return (
              <li key={a.label} role="presentation">
                {header && <p className="px-3 pb-1 pt-3 font-mono text-xs uppercase tracking-widest text-muted">{a.group}</p>}
                <button
                  id={`palette-${i}`}
                  data-index={i}
                  role="option"
                  aria-selected={i === index}
                  onMouseEnter={() => setIndex(i)}
                  onClick={() => run(a)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${i === index ? "bg-primary text-bg" : "text-text"}`}
                >
                  <Icon name={a.icon} size={16} className={i === index ? "" : "text-muted"} />
                  <span className="flex-1">{a.label}</span>
                  {a.hint && <kbd className={`font-mono text-xs ${i === index ? "text-bg/70" : "text-muted"}`}>{a.hint}</kbd>}
                </button>
              </li>
            );
          })}
        </ul>
      </motion.div>
    </motion.div>
  );
}
