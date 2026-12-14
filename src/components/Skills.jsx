import { skills } from "../data/profile";
import { SectionTitle } from "./About";
import { Marquee, Reveal } from "./effects";
import Certificates from "./Certificates";

const all = skills.flatMap((g) => g.items);
const half = Math.ceil(all.length / 2);

function Chip({ text }) {
  return (
    <span className="glass inline-flex items-center gap-2 whitespace-nowrap rounded-2xl px-5 py-3 font-display text-lg">
      <span className="h-2 w-2 rounded-full bg-gradient-to-br from-primary to-accent" />
      {text}
    </span>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle kicker="03 · skills" title="My toolbox." text="What I use to take an idea from a sketch to a working app." />
      </div>

      <div className="space-y-3">
        <Marquee>{all.slice(0, half).map((s) => <Chip key={s} text={s} />)}</Marquee>
        <Marquee reverse>{all.slice(half).map((s) => <Chip key={s} text={s} />)}</Marquee>
      </div>

      <div className="mx-auto mt-14 grid max-w-6xl gap-4 px-5 sm:grid-cols-2 lg:grid-cols-5">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={i * 0.06} className="glass rounded-3xl p-5">
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-primary">{g.group}</p>
            <ul className="space-y-1.5">
              {g.items.map((s) => (
                <li key={s} className="text-muted">{s}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <Certificates />
    </section>
  );
}
