import { profile } from "../data/profile";

export default function Footer({ onPalette, onTerminal }) {
  return (
    <footer className="border-t border-line px-5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.name}. Built with React, Tailwind CSS and Motion.</p>
        <p className="flex gap-4">
          <button onClick={onPalette} className="hover:text-primary">Shortcuts</button>
          <button onClick={onTerminal} className="font-mono hover:text-primary">~/terminal</button>
          <a href="#home" className="hover:text-primary">Back to top ↑</a>
        </p>
      </div>
    </footer>
  );
}
