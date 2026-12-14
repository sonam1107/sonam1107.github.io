import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { certificates, education, profile, projects, skills } from "../data/profile";
import { backgrounds, palettes } from "../theme/themes";
import { burstConfetti } from "../lib/confetti";

const banner = [
  "Welcome to sonam.dev terminal",
  "Type 'help' to see what you can do. Press Esc to close.",
];

// A small command line. Each command returns lines of text to print.
export default function Terminal({ onClose, onTheme, onBackground, onShuffle, onRecruiter }) {
  const [lines, setLines] = useState(banner.map((text) => ({ text, kind: "info" })));
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [cursor, setCursor] = useState(-1);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  // Braces matter: scrollIntoView can return a Promise, and an effect may only return a cleanup function.
  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [lines]);

  const commands = {
    help: () => [
      "about        who I am",
      "projects     what I've built",
      "skills       my toolbox",
      "certs        my certificates",
      "education    where I study",
      "contact      how to reach me",
      "resume       download my resume",
      "github       open my GitHub",
      "theme <name> change colors: " + Object.keys(palettes).join(", ") + ", shuffle",
      "bg <name>    change background: " + Object.keys(backgrounds).join(", "),
      "recruiter    open the 60-second summary",
      "goto <part>  scroll to: about, projects, skills, journey, contact",
      "clear        clean the screen",
      "exit         close the terminal",
    ],
    about: () => [profile.name + " · " + profile.role, profile.intro],
    whoami: () => ["a curious visitor. Welcome! Try 'about' to learn who I am."],
    projects: () => projects.flatMap((p) => [`▸ ${p.title} (${p.stack.join(", ")})`, `  ${p.summary}`]),
    skills: () => skills.map((g) => `${g.group.padEnd(13)}${g.items.join(", ")}`),
    certs: () => certificates.map((c) => `▸ ${[c.title, c.issuer, c.date].filter(Boolean).join(" · ")}`),
    education: () => [`${education.degree}`, `${education.school}`, `${education.years} · CGPA ${education.cgpa}`],
    contact: () => [`email   ${profile.email}`, `github  ${profile.github}`],
    resume: () => {
      const a = document.createElement("a");
      a.href = profile.resume;
      a.download = "";
      a.click();
      return ["Downloading resume..."];
    },
    github: () => {
      window.open(profile.github, "_blank", "noopener");
      return ["Opening GitHub in a new tab..."];
    },
    theme: (arg) => {
      if (arg === "shuffle") {
        onShuffle();
        return ["Shuffled the colors."];
      }
      if (!palettes[arg]) return [`Unknown theme '${arg || ""}'. Try: ${Object.keys(palettes).join(", ")}, shuffle`];
      onTheme(arg);
      return [`Theme set to ${palettes[arg].name}.`];
    },
    bg: (arg) => {
      if (!backgrounds[arg]) return [`Unknown background '${arg || ""}'. Try: ${Object.keys(backgrounds).join(", ")}`];
      onBackground(arg);
      return [`Background set to ${backgrounds[arg]}.`];
    },
    goto: (arg) => {
      const el = document.getElementById(arg || "");
      if (!el) return [`No part called '${arg || ""}'.`];
      onClose();
      setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 80);
      return [];
    },
    recruiter: () => {
      onClose();
      setTimeout(onRecruiter, 80);
      return [];
    },
    date: () => [new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }) + " IST"],
    ls: () => ["about  projects  skills  journey  contact"],
    sudo: (arg, rest) => {
      if (`${arg} ${rest}`.trim() === "hire-me") {
        burstConfetti();
        return ["Permission granted. 🎉", `Send the offer to ${profile.email}`];
      }
      return ["Nice try. Only 'sudo hire-me' works here."];
    },
    clear: () => null,
    exit: () => {
      onClose();
      return [];
    },
  };

  const submit = (e) => {
    e.preventDefault();
    const raw = input.trim();
    if (!raw) return;
    const [name, arg, ...rest] = raw.split(/\s+/);
    const cmd = commands[name.toLowerCase()];
    setHistory((h) => [raw, ...h]);
    setCursor(-1);
    setInput("");
    if (name.toLowerCase() === "clear") {
      setLines([]);
      return;
    }
    const output = cmd ? cmd(arg?.toLowerCase(), rest.join(" ")) : [`command not found: ${name}. Type 'help'.`];
    setLines((l) => [...l, { text: raw, kind: "cmd" }, ...(output || []).map((text) => ({ text, kind: cmd ? "out" : "err" }))]);
  };

  const onKeyDown = (e) => {
    if (e.key === "Escape") onClose();
    if (e.key === "ArrowUp" && history.length) {
      e.preventDefault();
      const next = Math.min(cursor + 1, history.length - 1);
      setCursor(next);
      setInput(history[next]);
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = Math.max(cursor - 1, -1);
      setCursor(next);
      setInput(next === -1 ? "" : history[next]);
    }
  };

  const colorFor = { info: "text-primary", cmd: "text-text", out: "text-muted", err: "text-[#ff6b6b]" };

  return (
    <motion.div className="fixed inset-0 z-[80] grid place-items-center bg-bg/60 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Terminal"
        initial={{ y: 30, scale: 0.97 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 30, scale: 0.97 }}
        onClick={(e) => {
          e.stopPropagation();
          inputRef.current?.focus();
        }}
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-line bg-[color-mix(in_oklab,var(--bg)_92%,black)] font-mono text-sm shadow-2xl"
      >
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <button onClick={onClose} className="h-3 w-3 rounded-full bg-[#ff5f57]" aria-label="Close terminal" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          <span className="ml-3 text-xs text-muted">visitor@sonam.dev: ~</span>
        </div>
        <div className="h-[55vh] overflow-y-auto p-4 leading-relaxed">
          {lines.map((l, i) => (
            <p key={i} className={`whitespace-pre-wrap break-words ${colorFor[l.kind]}`}>
              {l.kind === "cmd" && <span className="text-accent">❯ </span>}
              {l.text}
            </p>
          ))}
          <form onSubmit={submit} className="flex items-center gap-2">
            <span className="text-accent">❯</span>
            <input
              ref={inputRef}
              autoFocus
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              aria-label="Terminal command"
              autoCapitalize="none"
              autoComplete="off"
              spellCheck="false"
              className="flex-1 bg-transparent text-text caret-primary outline-none"
            />
          </form>
          <div ref={endRef} />
        </div>
      </motion.div>
    </motion.div>
  );
}
