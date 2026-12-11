
"use client";

import { useState } from "react";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Certifications", href: "#certifications" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Sidebar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Mobile navigation */}
      <header className="fixed left-0 top-0 z-50 flex w-full items-center justify-between border-b border-border bg-background/90 px-6 py-4 backdrop-blur-xl md:hidden">
        <a
          href="#home"
          className="text-lg font-semibold tracking-tight"
          onClick={() => setMenuOpen(false)}
        >
          Arul Selvam<span className="text-muted">.</span>
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          className="rounded-md border border-border px-3 py-2 text-sm text-foreground"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </header>

      {menuOpen && (
        <nav className="fixed inset-0 z-40 flex flex-col justify-center gap-6 bg-background px-8 md:hidden">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="text-2xl font-medium text-muted transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}

      {/* Desktop sidebar */}
      <aside className="fixed left-0 top-0 hidden h-screen w-[280px] flex-col justify-between border-r border-border bg-background px-10 py-12 md:flex">
        <div>
          <a href="#home" className="text-2xl font-semibold tracking-tight">
            Arul Selvam<span className="text-muted">.</span>
          </a>

          <p className="mt-3 text-sm text-muted">Software Developer</p>

          <nav className="mt-20 flex flex-col gap-7">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group flex items-center gap-4 text-sm text-muted transition-colors duration-200 hover:text-foreground"
              >
                <span className="h-px w-7 bg-muted transition-all duration-200 group-hover:w-12 group-hover:bg-foreground" />
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex gap-6 text-sm text-muted">
          <a
            href="https://github.com/Arulselvam11"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-foreground"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/arulselvam001/"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-foreground"
          >
            LinkedIn
          </a>
        </div>
      </aside>
    </>
  );
}
