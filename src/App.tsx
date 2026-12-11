import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Stack from "./components/Stack";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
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
