import { useEffect, useRef } from "react";

// The page background. Five styles, all drawn with the current theme colors.
export default function Background({ type, palette, calm }) {
  // The spotlight follows the mouse by updating two CSS variables.
  useEffect(() => {
    let frame = 0;
    const move = (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
        document.documentElement.style.setProperty("--my", `${e.clientY}px`);
      });
    };
    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {type === "aurora" && <Aurora />}
      {type === "particles" && <Constellation palette={palette} calm={calm} />}
      {type === "grid" && <RetroGrid />}
      {type === "waves" && <Waves />}

      {/* Soft light under the mouse */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(600px circle at var(--mx) var(--my), color-mix(in oklab, var(--primary) 14%, transparent), transparent 60%)",
        }}
      />
      {/* Film grain makes flat colors look richer */}
      <div
        className="absolute inset-0 opacity-[0.07] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}

function Aurora() {
  const blob = "absolute rounded-full blur-[110px] animate-blob";
  return (
    <>
      <div className={`${blob} -left-[10%] -top-[10%] h-[55vmax] w-[55vmax] bg-primary/30`} />
      <div className={`${blob} -right-[15%] top-[20%] h-[50vmax] w-[50vmax] bg-accent/25 [animation-delay:-6s]`} />
      <div className={`${blob} bottom-[-20%] left-[25%] h-[45vmax] w-[45vmax] bg-secondary/50 [animation-delay:-12s]`} />
    </>
  );
}

function RetroGrid() {
  return (
    <div className="absolute inset-0 [perspective:600px]">
      <div
        className="absolute inset-x-[-50%] bottom-[-10%] h-[75%] origin-bottom animate-grid opacity-60 [transform:rotateX(62deg)]"
        style={{
          backgroundImage:
            "linear-gradient(color-mix(in oklab, var(--primary) 45%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in oklab, var(--primary) 45%, transparent) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "linear-gradient(to top, #000 10%, transparent 85%)",
        }}
      />
      <div className="absolute left-1/2 top-[18%] h-64 w-64 -translate-x-1/2 rounded-full bg-accent/30 blur-[90px]" />
    </div>
  );
}

function Waves() {
  // Each wave is drawn twice side by side and slides left forever.
  const wave = "M0 60 C 150 110 350 0 600 50 C 850 100 1050 10 1200 60 V 200 H 0 Z";
  const layers = [
    { color: "var(--secondary)", opacity: 0.4, speed: "28s", bottom: "0%" },
    { color: "var(--primary)", opacity: 0.12, speed: "20s", bottom: "-3%" },
    { color: "var(--accent)", opacity: 0.1, speed: "14s", bottom: "-6%" },
  ];
  return (
    <>
      {layers.map((l, i) => (
        <div key={i} className="absolute left-0 h-[24vh] w-[200%]" style={{ bottom: l.bottom }}>
          <svg
            viewBox="0 0 2400 200"
            preserveAspectRatio="none"
            className="h-full w-full animate-marquee"
            style={{ animationDuration: l.speed }}
          >
            <path d={wave} fill={l.color} fillOpacity={l.opacity} />
            <path d={wave} transform="translate(1200 0)" fill={l.color} fillOpacity={l.opacity} />
          </svg>
        </div>
      ))}
    </>
  );
}

// Dots that drift and join with lines when close. They also reach for the mouse.
function Constellation({ palette, calm }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const mouse = { x: -9999, y: -9999 };
    let points = [];
    let frame = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(90, Math.round((width * height) / 16000));
      points = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of points) {
        if (!calm) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        }
        ctx.fillStyle = palette.primary;
        ctx.globalAlpha = 0.8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.lineWidth = 0.7;
      for (let i = 0; i < points.length; i++) {
        const a = points[i];
        for (let j = i + 1; j < points.length; j++) {
          const b = points[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 130) {
            ctx.strokeStyle = palette.primary;
            ctx.globalAlpha = (1 - d / 130) * 0.35;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (md < 180) {
          ctx.strokeStyle = palette.accent;
          ctx.globalAlpha = (1 - md / 180) * 0.7;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      if (!calm && !document.hidden) frame = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (calm) draw();
    };
    const onVisible = () => {
      cancelAnimationFrame(frame);
      draw();
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [palette, calm]);

  return <canvas ref={canvasRef} className="absolute inset-0" />;
}
