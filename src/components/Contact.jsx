import { useState } from "react";
import { profile } from "../data/profile";
import { Magnetic, Reveal } from "./effects";
import { burstConfetti } from "../lib/confetti";
import Icon from "./Icon";

// The form opens the visitor's own email app with the message filled in. No server needed.
export default function Contact({ onToast }) {
  const [form, setForm] = useState({ name: "", message: "" });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      onToast("Email copied");
    } catch {
      onToast(profile.email);
    }
  };

  const send = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Hello from ${form.name || "your portfolio"}`);
    const body = encodeURIComponent(form.message);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const field = "w-full rounded-2xl bg-surface px-4 py-3 text-text ring-1 ring-line outline-none transition placeholder:text-muted/70 focus:ring-2 focus:ring-primary";

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-28">
      <div className="grid gap-10 lg:grid-cols-2">
        <Reveal>
          <p className="mb-3 font-mono text-sm text-primary">05 · contact</p>
          <h2 className="font-display text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
            Let's build <span className="text-gradient animate-shine">something</span> together.
          </h2>
          <p className="mt-5 max-w-md text-muted">
            I'm looking for an internship where I can learn from a real team and ship real features. If that sounds like your team, say hello.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Magnetic>
              <button onClick={copyEmail} className="inline-flex items-center gap-2 rounded-full bg-text px-5 py-3 font-semibold text-bg">
                <Icon name="copy" size={16} />
                Copy email
              </button>
            </Magnetic>
            <Magnetic>
              <a href={profile.github} target="_blank" rel="noreferrer" className="glass inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold">
                <Icon name="github" size={16} />
                GitHub
              </a>
            </Magnetic>
            <Magnetic>
              <a href={profile.resume} download onClick={burstConfetti} className="glass inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold">
                <Icon name="download" size={16} />
                Resume
              </a>
            </Magnetic>
          </div>
          <p className="mt-6 font-mono text-sm text-muted">{profile.email}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={send} className="glass space-y-4 rounded-3xl p-6 sm:p-8">
            <label className="block">
              <span className="mb-2 block text-sm text-muted">Your name</span>
              <input className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Priya from Acme" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm text-muted">Message</span>
              <textarea required rows={5} className={field} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Hi Sonam, we have an internship..." />
            </label>
            <button className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-primary to-accent px-5 py-3.5 font-semibold text-bg transition hover:brightness-110">
              <Icon name="mail" size={16} />
              Send with my email app
              <Icon name="arrow" size={16} className="transition group-hover:translate-x-1" />
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
