import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-20 max-w-5xl mx-auto">
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-10">Featured Projects</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <article key={p.name} className="border border-slate-700 rounded-xl p-6 hover:border-slate-500 transition flex flex-col">
            <h3 className="text-xl font-semibold text-white mb-2">{p.name}</h3>
            <p className="text-slate-300 mb-4">{p.description}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {p.stack.map((s) => (
                <span key={s} className="text-xs px-2 py-1 bg-slate-800 text-slate-300 rounded">{s}</span>
              ))}
            </div>
            {p.highlight && <p className="text-sm text-slate-400 mb-4">{p.highlight}</p>}
            <div className="mt-auto flex flex-wrap gap-4 text-sm">
              <a href={p.repo} className="text-blue-400 hover:text-blue-300 font-medium" target="_blank" rel="noreferrer">Repository →</a>
              {p.demo && <a href={p.demo} className="text-blue-400 hover:text-blue-300 font-medium" target="_blank" rel="noreferrer">Live Demo →</a>}
              {p.api && <a href={p.api} className="text-blue-400 hover:text-blue-300 font-medium" target="_blank" rel="noreferrer">API Docs →</a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
