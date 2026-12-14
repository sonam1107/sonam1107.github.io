import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValue, useScroll, useSpring } from "motion/react";

// Fades and lifts its children into view the first time they scroll on screen.
export function Reveal({ children, delay = 0, y = 24, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

// Each letter rises from below, one after another. Letters stay grouped by word so a word never breaks.
export function SplitText({ text, className = "", delay = 0 }) {
  let count = 0;
  return (
    <span className={className} aria-label={text}>
      {text.split(" ").map((word, w) => [
        w > 0 && " ",
        <span key={w} aria-hidden="true" className="inline-block whitespace-nowrap">
          {word.split("").map((char) => {
            const i = count++;
            return (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ opacity: 0, y: "0.6em", rotate: 8, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, rotate: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.7, delay: delay + i * 0.035, ease: [0.22, 1, 0.36, 1] }}
              >
                {char}
              </motion.span>
            );
          })}
        </span>,
      ])}
    </span>
  );
}

// Cycles through words with a scramble effect, like a decoder.
export function ScrambleWords({ words, interval = 2600 }) {
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(words[0]);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  useEffect(() => {
    const target = words[index];
    const chars = "!<>-_\\/[]{}=+*^?#";
    let step = 0;
    const id = setInterval(() => {
      step++;
      const out = target
        .split("")
        .map((c, i) => (i < step / 2 || c === " " ? c : chars[Math.floor(Math.random() * chars.length)]))
        .join("");
      setShown(out);
      if (step / 2 >= target.length) clearInterval(id);
    }, 30);
    return () => clearInterval(id);
  }, [index, words]);

  return (
    <span className="font-mono text-primary" aria-live="polite">
      {shown}
    </span>
  );
}

// The element leans toward the mouse, then springs back.
export function Magnetic({ children, strength = 0.35, className = "" }) {
  const ref = useRef(null);
  const x = useSpring(0, { stiffness: 200, damping: 15 });
  const y = useSpring(0, { stiffness: 200, damping: 15 });

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div ref={ref} style={{ x, y }} onPointerMove={onMove} onPointerLeave={reset} className={`inline-block ${className}`}>
      {children}
    </motion.div>
  );
}

// A card that tilts in 3D and shows a light where the mouse is.
export function TiltCard({ children, className = "", onClick, label }) {
  const ref = useRef(null);
  const rx = useSpring(0, { stiffness: 150, damping: 18 });
  const ry = useSpring(0, { stiffness: 150, damping: 18 });
  const [glow, setGlow] = useState({ x: 50, y: 50, on: false });

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * 10);
    rx.set((0.5 - py) * 10);
    setGlow({ x: px * 100, y: py * 100, on: true });
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
    setGlow((g) => ({ ...g, on: false }));
  };

  const Tag = onClick ? motion.button : motion.div;
  return (
    <Tag
      ref={ref}
      type={onClick ? "button" : undefined}
      aria-label={label}
      onClick={onClick}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className={`group relative overflow-hidden rounded-3xl text-left glass ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: glow.on ? 1 : 0,
          background: `radial-gradient(420px circle at ${glow.x}% ${glow.y}%, color-mix(in oklab, var(--primary) 20%, transparent), transparent 55%)`,
        }}
      />
      {children}
    </Tag>
  );
}

// Counts from 0 to the number when it scrolls into view.
export function CountUp({ value, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, { duration: 1.6, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

// An endless row that scrolls sideways. Hover to pause.
export function Marquee({ children, reverse = false }) {
  return (
    <div className="group flex overflow-hidden mask-fade-x">
      {[0, 1].map((copy) => (
        <div
          key={copy}
          aria-hidden={copy === 1}
          className={`flex shrink-0 gap-3 pr-3 group-hover:[animation-play-state:paused] ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}
        >
          {children}
        </div>
      ))}
    </div>
  );
}

// A ring that trails the mouse and grows over links and buttons. Mouse only, never on touch.
export function CursorRing() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40 });
  const sy = useSpring(y, { stiffness: 500, damping: 40 });
  const [big, setBig] = useState(false);
  const [enabled] = useState(() => window.matchMedia("(pointer: fine)").matches);

  useEffect(() => {
    if (!enabled) return;
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setBig(Boolean(e.target.closest?.("a, button, [role='button'], input, textarea")));
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [enabled, x, y]);

  if (!enabled) return null;
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] rounded-full border border-primary/70 mix-blend-difference"
      style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      animate={{ width: big ? 46 : 22, height: big ? 46 : 22, backgroundColor: big ? "var(--primary)" : "rgba(0,0,0,0)" }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
    />
  );
}

// Thin bar at the top that fills as you scroll down the page.
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[80] h-[3px] origin-left bg-gradient-to-r from-primary via-accent to-primary"
      style={{ scaleX }}
    />
  );
}

