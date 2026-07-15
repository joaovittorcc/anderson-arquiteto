import heroImg from "../assets/images/hero-casa-ra.jpeg";

export default function Hero() {
  return (
    <section id="top" className="relative h-screen min-h-[600px] flex items-end">
      <img
        src={heroImg}
        alt="Fachada residencial contemporânea projetada por Anderson Júnio"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-graphite/90 via-graphite/40 to-graphite/10" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 text-sand">
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-tight max-w-2xl">
          Arquitetura feita para valorizar o seu lar.
        </h1>
        <p className="mt-4 max-w-xl text-sand/85">
          Projetos residenciais e comerciais de alto padrão em Anápolis e Goiânia,
          há mais de 10 anos transformando sonhos em espaços de calma e sofisticação.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#projetos"
            className="bg-sand text-graphite px-6 py-3 rounded-full font-medium hover:bg-copper hover:text-sand transition-colors"
          >
            Ver Projetos
          </a>
          <a
            href="#briefing"
            className="border border-sand text-sand px-6 py-3 rounded-full font-medium hover:bg-sand hover:text-graphite transition-colors"
          >
            Solicitar Projeto
          </a>
        </div>
      </div>
    </section>
  );
}
