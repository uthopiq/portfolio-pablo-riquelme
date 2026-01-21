// components/Navbar.tsx
"use client";

import Link from "next/link";

const links = [
  { href: "#hero", label: "Inicio" },
  { href: "#about", label: "Sobre mí" },
  { href: "#projects", label: "Proyectos" },
  { href: "#contact", label: "Contacto" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/60 bg-slate-950/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="#hero" className="font-semibold tracking-tight">
          Portfolio
        </Link>

        <ul className="flex gap-4 text-sm text-slate-300">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="hover:text-white transition">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
