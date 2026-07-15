export default function Footer() {
  return (
    <footer className="bg-graphite text-sand/70 text-sm">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="text-center sm:text-left">
          <p className="font-serif text-sand text-base">ANDERSON JÚNIO</p>
          <p>Arquiteto e Urbanista · CAU A155554-5</p>
          <p>Anápolis - GO</p>
        </div>
        <a
          href="https://instagram.com/andersonjunio_arq"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-copper transition-colors"
        >
          @andersonjunio_arq
        </a>
      </div>
      <div className="border-t border-sand/10 text-center py-4 text-xs text-sand/40">
        Desenvolvido por Evodev Studio
      </div>
    </footer>
  );
}
