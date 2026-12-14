import { useRef } from "react";
import { motion } from "motion/react";
import { journey } from "../data/profile";
import { SectionTitle } from "./About";
import { Reveal } from "./effects";
import { useScrollLine } from "../hooks/useScrollLine";

export default function Journey() {
  const ref = useRef(null);
  const height = useScrollLine(ref);

  return (
    <section id="journey" className="mx-auto max-w-6xl px-5 py-28">
      <SectionTitle kicker="04 · journey" title="How I got here." text="The line fills in as you scroll." />
      <div ref={ref} className="relative ml-3 sm:ml-0">
        <div className="absolute left-0 top-0 h-full w-px bg-line sm:left-1/2" />
        <motion.div style={{ height }} className="absolute left-0 top-0 w-px bg-gradient-to-b from-primary to-accent sm:left-1/2" />

        <ol className="space-y-10">
          {journey.map((item, i) => {
            const right = i % 2 === 1;
            return (
              <li key={item.title} className="relative sm:grid sm:grid-cols-2 sm:gap-12">
                <span className="absolute left-0 top-2 h-3 w-3 -translate-x-1/2 rounded-full bg-primary shadow-[0_0_0_6px_color-mix(in_oklab,var(--primary)_20%,transparent)] sm:left-1/2" />
                <Reveal className={`pl-8 sm:pl-0 ${right ? "sm:col-start-2" : "sm:text-right"}`} y={16}>
                  <p className="font-mono text-sm text-primary">{item.date}</p>
                  <h3 className="mt-1 font-display text-xl font-semibold">{item.title}</h3>
                  <p className="mt-1 text-muted">{item.text}</p>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
