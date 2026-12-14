// Each palette has the same five colors, the format Realtime Colors uses.
export const palettes = {
  mint: { name: "Mint Night", bg: "#080606", text: "#e4f2ec", primary: "#a0cfbc", secondary: "#37646c", accent: "#4c99d2" },
  violet: { name: "Aurora Violet", bg: "#07051a", text: "#ece9ff", primary: "#a78bfa", secondary: "#3b2a7a", accent: "#22d3ee" },
  sunset: { name: "Sunset", bg: "#120707", text: "#fff1e8", primary: "#ff9a6b", secondary: "#6b2438", accent: "#ffd166" },
  ocean: { name: "Deep Ocean", bg: "#03111f", text: "#e3f2ff", primary: "#5ec2ff", secondary: "#1c4b72", accent: "#7cf5d0" },
  matrix: { name: "Terminal", bg: "#020a04", text: "#d9ffe3", primary: "#39ff88", secondary: "#0f4d2a", accent: "#c6ff4d" },
  paper: { name: "Paper", bg: "#f6f4ee", text: "#16161d", primary: "#4f46e5", secondary: "#c7d2fe", accent: "#e11d48", light: true },
};

export const backgrounds = {
  aurora: "Aurora",
  particles: "Constellation",
  grid: "Retro grid",
  waves: "Waves",
  plain: "Plain",
};

// A random dark palette for the "Shuffle" button.
export function randomPalette() {
  const hue = Math.floor(Math.random() * 360);
  const hsl = (h, s, l) => `hsl(${(h + 360) % 360} ${s}% ${l}%)`;
  return {
    name: "Shuffled",
    bg: hsl(hue, 35, 4),
    text: hsl(hue, 30, 94),
    primary: hsl(hue, 75, 72),
    secondary: hsl(hue + 30, 40, 28),
    accent: hsl(hue + 150, 80, 62),
  };
}

export function applyPalette(p) {
  const root = document.documentElement;
  for (const key of ["bg", "text", "primary", "secondary", "accent"]) {
    root.style.setProperty(`--${key}`, p[key]);
  }
  root.dataset.light = p.light ? "true" : "false";
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", p.bg);
}
