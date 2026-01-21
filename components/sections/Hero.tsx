// components/sections/Hero.tsx
export function Hero() {
  return (
    <section id="hero" className="py-20">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
          Filmmaker • Fotografía • Diseño
        </p>

        <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-6xl">
          Pablo Riquelme
        </h1>

        <p className="mt-5 max-w-2xl text-slate-300">
          Portfolio profesional con trabajos, proyectos y contacto.
        </p>

        <div className="mt-8 flex gap-3">
          <a
            href="#projects"
            className="rounded-xl bg-red-500 px-5 py-3 text-sm font-semibold text-white hover:bg-red-400 transition"
          >
            Ver proyectos
          </a>
          <a
            href="#contact"
            className="rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 hover:border-slate-500 transition"
          >
            Contacto
          </a>
        </div>
      </div>
    </section>
  );
}
