export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 py-20 max-w-4xl mx-auto">
      <p className="text-sm uppercase tracking-widest text-slate-400 mb-4">
        Full-Stack Developer in training
      </p>
      <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
        Daniel Amparado
      </h1>
      <p className="text-lg md:text-xl text-slate-300 max-w-2xl mb-8">
        I build full-stack applications with the maturity of someone who spent
        10 years solving people's problems. React · Node.js · TypeScript · Python.
      </p>
      <div className="flex flex-wrap gap-4">
        <a href="#projects" className="px-6 py-3 bg-white text-slate-900 font-semibold rounded-lg hover:bg-slate-200 transition">
          View Projects
        </a>
        <a href="#contact" className="px-6 py-3 border border-slate-600 text-white font-semibold rounded-lg hover:border-slate-400 transition">
          Get in Touch
        </a>
      </div>
    </section>
  );
}
