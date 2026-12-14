import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { projects } from "../data/profile";
import { SectionTitle } from "./About";
import { Reveal, TiltCard } from "./effects";
import Icon from "./Icon";
import GitHubLive from "./GitHubLive";

function Stack({ items }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <span key={t} className="rounded-full bg-surface px-2.5 py-1 font-mono text-xs text-muted ring-1 ring-line">{t}</span>
      ))}
    </div>
  );
}

function ProjectCard({ project, featured, onOpen }) {
  return (
    <TiltCard onClick={() => onOpen(project)} label={`Open case study: ${project.title}`} className={`h-full w-full ${featured ? "md:grid md:grid-cols-[1.3fr_1fr]" : ""}`}>
      <div className={`relative overflow-hidden ${featured ? "md:h-full" : ""}`}>
        <motion.img
          layoutId={`img-${project.id}`}
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          loading="lazy"
          className={`w-full object-cover object-top transition duration-700 group-hover:scale-[1.04] ${featured ? "aspect-[16/10] md:h-full md:aspect-auto" : "aspect-[16/10]"}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-bg">{project.badge}</span>
      </div>
      <div className="relative flex flex-col gap-4 p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className={`font-display font-semibold leading-tight ${featured ? "text-3xl" : "text-xl"}`}>{project.title}</h3>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line transition group-hover:rotate-[-45deg] group-hover:border-primary group-hover:bg-primary group-hover:text-bg">
            <Icon name="arrow" size={16} />
          </span>
        </div>
        <p className="text-muted">{project.summary}</p>
        <div className="flex flex-wrap gap-2">
          {project.highlights.map((h) => (
            <span key={h} className="inline-flex items-center gap-1.5 text-sm text-primary">
              <Icon name="check" size={14} />
              {h}
            </span>
          ))}
        </div>
        <div className="mt-auto pt-2">
          <Stack items={project.stack} />
        </div>
      </div>
    </TiltCard>
  );
}

// Full details of one project. The screenshot glides from the card into the window.
function CaseStudy({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[70] grid items-start justify-items-center overflow-y-auto bg-bg/70 p-4 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.article
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 28 }}
        className="relative my-8 w-full max-w-3xl overflow-hidden rounded-3xl border border-line bg-bg shadow-2xl"
      >
        <motion.img layoutId={`img-${project.id}`} src={project.image} alt="" className="aspect-[16/9] w-full object-cover object-top" />
        <button onClick={onClose} autoFocus className="glass absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full" aria-label="Close">
          <Icon name="close" />
        </button>
        <div className="space-y-6 p-6 sm:p-8">
          <div>
            <p className="font-mono text-sm text-primary">{project.badge} · {project.year}</p>
            <h3 className="mt-1 font-display text-3xl font-bold">{project.title}</h3>
            <p className="mt-3 text-muted">{project.summary}</p>
          </div>
          <div>
            <h4 className="mb-3 font-semibold">What it does</h4>
            <ul className="space-y-2">
              {project.features.map((f) => (
                <li key={f} className="flex gap-3 text-muted">
                  <Icon name="check" size={18} className="mt-0.5 shrink-0 text-primary" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-surface p-5 ring-1 ring-line">
            <h4 className="mb-1 font-semibold">What I learned</h4>
            <p className="text-muted">{project.learned}</p>
          </div>
          <Stack items={project.stack} />
          <div className="flex flex-wrap gap-3">
            {project.github ? (
              <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-text px-5 py-3 font-semibold text-bg">
                <Icon name="github" size={16} />
                View the code
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm text-muted">
                <Icon name="code" size={16} />
                Code available on request
              </span>
            )}
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

export default function Projects() {
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);
  const [featured, ...rest] = projects;

  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-28">
      <SectionTitle kicker="02 · projects" title="Things I've built." text="Click any project to see how it works and what I learned." />

      <Reveal className="mb-4">
        <ProjectCard project={featured} featured onOpen={setOpen} />
      </Reveal>
      <div className="grid gap-4 md:grid-cols-3">
        {rest.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.08} className="h-full">
            <ProjectCard project={p} onOpen={setOpen} />
          </Reveal>
        ))}
      </div>

      <GitHubLive />

      <AnimatePresence>{open && <CaseStudy project={open} onClose={close} />}</AnimatePresence>
    </section>
  );
}
