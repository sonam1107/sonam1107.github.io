import { useEffect, useState } from "react";
import { education, profile, stats } from "../data/profile";
import { CountUp, Reveal } from "./effects";
import Icon from "./Icon";

export function SectionTitle({ kicker, title, text }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className="mb-3 font-mono text-sm text-primary">{kicker}</p>
      <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{title}</h2>
      {text && <p className="mt-4 text-muted">{text}</p>}
    </Reveal>
  );
}

// Live time in India, so a recruiter abroad knows when I'm awake.
function LocalTime() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const time = now.toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const hour = Number(now.toLocaleString("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", hour12: false }));
  const awake = hour >= 8 && hour < 23;
  return (
    <div>
      <p className="font-mono text-3xl font-semibold tabular-nums">{time}</p>
      <p className="mt-2 text-sm text-muted">
        India (IST) · {awake ? "probably coding right now" : "probably asleep, I'll reply in the morning"}
      </p>
    </div>
  );
}

export default function About() {
  const card = "glass rounded-3xl p-6";
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-28">
      <SectionTitle kicker="01 · about" title="A builder who likes to finish things." />

      <div className="grid gap-4 md:grid-cols-6">
        <Reveal className={`${card} md:col-span-4 md:row-span-2`}>
          <Icon name="sparkles" className="mb-4 text-primary" size={26} />
          <p className="text-lg leading-relaxed">{profile.intro}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Databases", "Web security", "Clean UI", "DSA in C++"].map((t) => (
              <span key={t} className="rounded-full border border-line px-3 py-1 text-sm text-muted">{t}</span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.05} className={`${card} md:col-span-2`}>
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted">My time</p>
          <LocalTime />
        </Reveal>

        <Reveal delay={0.1} className={`${card} relative overflow-hidden md:col-span-2`}>
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted">Now learning</p>
          <p className="font-display text-xl font-semibold">React, Node.js and more</p>
          <p className="mt-1 text-sm text-muted">The Web Developer Bootcamp 2026</p>
          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-line">
            <div className="h-full w-1/2 animate-shine rounded-full bg-[linear-gradient(90deg,var(--primary),var(--accent),var(--primary))] bg-[length:200%_auto]" />
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-4 md:col-span-6 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={0.05 * i} className={card}>
              <p className="font-display text-4xl font-bold text-primary sm:text-5xl">
                <CountUp value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm text-muted">{s.label}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className={`${card} md:col-span-6`}>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-muted">Education</p>
              <p className="mt-1 font-display text-xl font-semibold">{education.degree}</p>
              <p className="text-muted">{education.school}</p>
            </div>
            <div className="text-left sm:text-right">
              <p className="font-mono text-primary">{education.years}</p>
              <p className="text-muted">CGPA {education.cgpa}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
