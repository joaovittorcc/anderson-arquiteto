import { useEffect, useState } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-sand/95 shadow-sm backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <a href="#top" className="font-serif text-lg tracking-wide text-graphite">
          ANDERSON JÚNIO
          <span className="block text-xs font-sans tracking-widest text-earth">
            ARQUITETURA E URBANISMO
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-graphite">
          <a href="#sobre" className="hover:text-earth transition-colors">Sobre</a>
          <a href="#projetos" className="hover:text-earth transition-colors">Projetos</a>
          <a
            href="#briefing"
            className="bg-earth text-sand px-5 py-2 rounded-full hover:bg-copper transition-colors"
          >
            Fazer Simulação
          </a>
        </nav>
      </div>
    </header>
  );
}
