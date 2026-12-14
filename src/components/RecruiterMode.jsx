import { useEffect } from "react";
import { motion } from "motion/react";
import { certificates, education, profile, projects, skills } from "../data/profile";
import { burstConfetti } from "../lib/confetti";
import Icon from "./Icon";

// Everything a busy recruiter needs, on one screen. Share it with "?recruiter" at the end of the link.
export default function RecruiterMode({ onClose, onToast }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const top = projects[0];
  const done = certificates.filter((c) => !c.inProgress);
  const keySkills = ["PHP", "MySQL", "JavaScript", "React", "C++", "Data Structures", "Git"];

  const copyLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}?recruiter`;
    try {
      await navigator.clipboard.writeText(url);
      onToast("Link copied. It opens straight to this summary.");
    } catch {
      onToast(url);
    }
  };

  const card = "rounded-2xl bg-surface p-5 ring-1 ring-line";

  return (
    <motion.div className="fixed inset-0 z-[78] overflow-y-auto bg-bg/80 p-4 backdrop-blur-lg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Recruiter summary"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 30, opacity: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
        className="relative mx-auto my-6 w-full max-w-4xl rounded-3xl border border-line bg-bg p-6 shadow-2xl sm:p-8"
      >
        <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-primary to-accent font-display text-2xl font-bold text-bg">{profile.initials}</div>
            <div>
              <p className="font-mono text-xs text-primary">60-second summary</p>
              <h2 className="font-display text-3xl font-bold">{profile.name}</h2>
              <p className="text-muted">{profile.role} · BCA student, {education.years}</p>
            </div>
          </div>
          <button onClick={onClose} autoFocus className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-line" aria-label="Close summary">
            <Icon name="close" />
          </button>
        </div>

        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/15 px-4 py-1.5 text-sm font-medium text-primary">
          <span className="h-2 w-2 rounded-full bg-primary" />
          {profile.status}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className={card}>
            <p className="mb-2 font-mono text-xs uppercase tracking-widest text-muted">Best project</p>
            <p className="font-display text-lg font-semibold">{top.title}</p>
            <ul className="mt-2 space-y-1.5 text-sm text-muted">
              {top.features.slice(0, 3).map((f) => (
                <li key={f} className="flex gap-2">
                  <Icon name="check" size={15} className="mt-0.5 shrink-0 text-primary" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className={card}>
            <p className="mb-2 font-mono text-xs uppercase tracking-widest text-muted">Key skills</p>
            <div className="flex flex-wrap gap-2">
              {keySkills.map((s) => (
                <span key={s} className="rounded-full bg-bg px-3 py-1 text-sm ring-1 ring-line">{s}</span>
              ))}
            </div>
            <p className="mt-4 text-sm text-muted">Also: {skills.find((g) => g.group === "Tools").items.filter((s) => !keySkills.includes(s)).join(", ")}</p>
          </div>
          <div className={card}>
            <p className="mb-2 font-mono text-xs uppercase tracking-widest text-muted">Projects</p>
            <ul className="space-y-1 text-sm">
              {projects.map((p) => (
                <li key={p.id} className="flex justify-between gap-3">
                  <span>{p.short}</span>
                  <span className="text-muted">{p.stack.slice(0, 2).join(" + ")}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className={card}>
            <p className="mb-2 font-mono text-xs uppercase tracking-widest text-muted">Certificates</p>
            <ul className="space-y-1 text-sm">
              {done.map((c) => (
                <li key={c.title} className="flex justify-between gap-3">
                  <span className="truncate">{c.title.split(":")[0]}</span>
                  <span className="shrink-0 text-muted">{c.hours || c.issuer.split(" ·")[0]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a href={profile.resume} download onClick={burstConfetti} className="inline-flex items-center gap-2 rounded-full bg-text px-5 py-3 font-semibold text-bg">
            <Icon name="download" size={16} />
            Download resume
          </a>
          <a href={`mailto:${profile.email}?subject=${encodeURIComponent("Internship opportunity")}`} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-5 py-3 font-semibold text-bg">
            <Icon name="mail" size={16} />
            Email me
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold ring-1 ring-line">
            <Icon name="github" size={16} />
            GitHub
          </a>
          <button onClick={copyLink} className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-muted ring-1 ring-line transition hover:text-text">
            <Icon name="copy" size={16} />
            Copy link to this summary
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
