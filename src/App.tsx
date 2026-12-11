import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Stack from "./components/Stack";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white">
      <Hero />
      <About />
      <Projects />
      <Stack />
      <Contact />
      <footer className="text-center text-slate-500 text-sm py-8">
        © {new Date().getFullYear()} Daniel Amparado
      </footer>
    </div>
  );
}

export default App;
