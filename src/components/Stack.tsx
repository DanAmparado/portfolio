const stack = [
  "React", "Node.js", "TypeScript", "Python", "Java",
  "PostgreSQL", "MongoDB", "Prisma", "Express", "Git",
];

export default function Stack() {
  return (
    <section id="stack" className="px-6 py-20 max-w-4xl mx-auto">
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Tech Stack</h2>
      <div className="flex flex-wrap gap-3">
        {stack.map((s) => (
          <span key={s} className="px-4 py-2 bg-slate-800 text-slate-200 rounded-lg text-sm font-medium">{s}</span>
        ))}
      </div>
    </section>
  );
}
