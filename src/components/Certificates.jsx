import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { certificates } from "../data/profile";
import { Reveal } from "./effects";
import Icon from "./Icon";

function Lightbox({ cert, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div className="fixed inset-0 z-[70] grid place-items-center bg-bg/80 p-4 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div role="dialog" aria-modal="true" aria-label={cert.title} initial={{ scale: 0.92 }} animate={{ scale: 1 }} exit={{ scale: 0.92 }} className="relative max-w-3xl" onClick={(e) => e.stopPropagation()}>
        <img src={cert.image} alt={`Certificate: ${cert.title}`} className="max-h-[80vh] w-auto rounded-2xl shadow-2xl" />
        <button onClick={onClose} autoFocus className="glass absolute -right-3 -top-3 grid h-10 w-10 place-items-center rounded-full" aria-label="Close">
          <Icon name="close" />
        </button>
      </motion.div>
    </motion.div>
  );
}

export default function Certificates() {
  const [open, setOpen] = useState(null);

  return (
    <div className="mx-auto mt-24 max-w-6xl px-5">
      <Reveal className="mb-8 flex items-end justify-between gap-4">
        <h3 className="font-display text-3xl font-bold">Certificates</h3>
        <p className="hidden font-mono text-sm text-muted sm:block">click to view</p>
      </Reveal>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.06} className="h-full">
            {c.inProgress ? (
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-[1.5px]">
                <div className="absolute inset-[-50%] animate-spin-slow bg-[conic-gradient(from_0deg,transparent,var(--primary),var(--accent),transparent_60%)]" />
                <div className="relative flex h-full flex-col justify-between rounded-[calc(1.5rem-1.5px)] bg-bg p-5">
                  <div>
                    <span className="inline-block rounded-full bg-accent/15 px-2.5 py-1 font-mono text-xs font-semibold text-accent">IN PROGRESS</span>
                    <p className="mt-4 font-display text-lg font-semibold leading-snug">{c.title}</p>
                  </div>
                  <p className="mt-4 text-sm text-muted">{c.issuer} · {c.hours}</p>
                </div>
              </div>
            ) : (
              <button onClick={() => setOpen(c)} className="glass group flex h-full w-full flex-col overflow-hidden rounded-3xl text-left transition hover:-translate-y-1 hover:border-primary/40">
                <div className="overflow-hidden">
                  <img src={c.image} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover object-top transition duration-500 group-hover:scale-105" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-display font-semibold leading-snug">{c.title}</p>
                  <p className="mt-auto pt-3 text-sm text-muted">{[c.issuer, c.date, c.hours].filter(Boolean).join(" · ")}</p>
                  {c.link && (
                    <a href={c.link} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="mt-2 inline-flex items-center gap-1 text-sm text-primary hover:underline">
                      Verify <Icon name="external" size={13} />
                    </a>
                  )}
                </div>
              </button>
            )}
          </Reveal>
        ))}
      </div>
      <AnimatePresence>{open && <Lightbox cert={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </div>
  );
}
