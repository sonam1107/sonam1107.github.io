import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { profile } from "../data/profile";
import { Magnetic, ScrambleWords, SplitText } from "./effects";
import { burstConfetti } from "../lib/confetti";
import Icon from "./Icon";

const codeLines = [
  [["k", "const "], ["v", "sonam"], ["p", " = {"]],
  [["p", "  studies: "], ["s", '"BCA @ PIMR Gwalior"'], ["p", ","]],
  [["p", "  builds: ["], ["s", '"PHP"'], ["p", ", "], ["s", '"MySQL"'], ["p", ", "], ["s", '"JavaScript"'], ["p", "],"]],
  [["p", "  learning: "], ["s", '"React"'], ["p", ","]],
  [["p", "  loves: "], ["s", '"clean databases"'], ["p", ","]],
  [["p", "  status: "], ["a", '"open to internships"'], ["p", ","]],
  [["p", "};"]],
];
const colors = { k: "text-accent", v: "text-primary", s: "text-[color-mix(in_oklab,var(--primary)_70%,var(--text))]", a: "text-accent", p: "text-muted" };

// The code card types itself out, one line at a time.
function CodeCard() {
  const [lines, setLines] = useState(0);
  useEffect(() => {
    if (lines >= codeLines.length) return;
    const id = setTimeout(() => setLines((l) => l + 1), lines === 0 ? 900 : 260);
    return () => clearTimeout(id);
  }, [lines]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotate: 2 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="glass relative w-full max-w-md rounded-3xl p-5 shadow-2xl shadow-black/30 animate-float"
    >
      <div className="mb-4 flex items-center gap-2">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-muted">about-me.js</span>
      </div>
      <pre className="min-h-[11.5rem] overflow-x-auto font-mono text-[13px] leading-relaxed">
        {codeLines.slice(0, lines).map((line, i) => (
          <motion.div key={i} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }}>
            <span className="mr-4 inline-block w-4 select-none text-right text-muted/50">{i + 1}</span>
            {line.map(([type, text], j) => (
              <span key={j} className={colors[type]}>{text}</span>
            ))}
          </motion.div>
        ))}
        {lines < codeLines.length && <span className="ml-8 inline-block h-4 w-2 animate-pulse bg-primary align-middle" />}
      </pre>
      <div className="absolute -right-3 -top-3 rounded-full bg-accent px-3 py-1 font-mono text-xs font-semibold text-bg shadow-lg">
        {"</>"}
      </div>
    </motion.div>
  );
}

export default function Hero({ onTerminal }) {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center px-5 pb-16 pt-28">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
        <div className="min-w-0">
          <motion.a
            href="#contact"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-70" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
            </span>
            {profile.status}
            <Icon name="arrow" size={14} className="text-muted" />
          </motion.a>

          <h1 className="font-display text-[clamp(2.8rem,8.5vw,6.2rem)] font-bold leading-[0.95] tracking-tight">
            <SplitText text="Hi, I'm" className="block text-muted/80" />
            <SplitText text={profile.name} delay={0.25} className="block text-gradient animate-shine" />
          </h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="mt-6 text-lg sm:text-xl">
            <span className="text-muted">I'm a </span>
            <ScrambleWords words={profile.roles} />
          </motion.p>

          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05 }} className="mt-4 max-w-xl text-muted">
            {profile.tagline}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }} className="mt-9 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a href="#projects" className="group inline-flex items-center gap-2 rounded-full bg-text px-6 py-3.5 font-semibold text-bg transition hover:shadow-[0_0_40px_-5px_var(--primary)]">
                See my work
                <Icon name="arrow" size={16} className="transition group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={profile.resume}
                download
                onClick={burstConfetti}
                className="glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-semibold transition hover:border-primary/60"
              >
                <Icon name="download" size={16} />
                Resume
              </a>
            </Magnetic>
            <button onClick={onTerminal} className="inline-flex items-center gap-2 rounded-full px-4 py-3.5 font-mono text-sm text-muted transition hover:text-primary">
              <Icon name="terminal" size={16} />
              open terminal
            </button>
          </motion.div>
        </div>

        <div className="flex min-w-0 justify-center lg:justify-end">
          <CodeCard />
        </div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-6 left-1/2 hidden h-11 w-7 -translate-x-1/2 justify-center rounded-full border border-line pt-2 sm:flex"
      >
        <motion.span className="h-2 w-1 rounded-full bg-primary" animate={{ y: [0, 14, 0] }} transition={{ duration: 1.8, repeat: Infinity }} />
      </motion.a>
    </section>
  );
}
