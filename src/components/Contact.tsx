export default function Contact() {
  return (
    <section id="contact" className="px-6 py-20 max-w-3xl mx-auto text-center">
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Let's Connect</h2>
      <p className="text-slate-300 mb-8">
        Open to junior or internship opportunities in full-stack development —
        remote or based in Franca, SP, Brazil.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <a href="https://www.linkedin.com/in/daniel-amparado-jr/" target="_blank" rel="noreferrer" className="px-5 py-3 border border-slate-600 text-white rounded-lg hover:border-slate-400 transition">LinkedIn</a>
        <a href="https://github.com/DanAmparado" target="_blank" rel="noreferrer" className="px-5 py-3 border border-slate-600 text-white rounded-lg hover:border-slate-400 transition">GitHub</a>
        <a href="mailto:daniel.amparado.junior@gmail.com" className="px-5 py-3 bg-white text-slate-900 font-semibold rounded-lg hover:bg-slate-200 transition">Email</a>
      </div>
    </section>
  );
}
