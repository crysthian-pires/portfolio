export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 mx-4 mt-4 rounded-full bg-neutral-900 text-white shadow-lg">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <div className="text-lg font-bold">Crysthian Pires</div>

        <nav className="hidden gap-8 text-sm md:flex">
          <a href="#experiencia" className="hover:text-neutral-300">
            Experiência
          </a>
          <a href="#formacao" className="hover:text-neutral-300">
            Formação
          </a>
          <a href="#contato" className="hover:text-neutral-300">
            Contato
          </a>
        </nav>

        <div className="flex items-center gap-4 text-sm">
          <button className="hover:text-neutral-300">🌙</button>
          <button className="hover:text-neutral-300">PT/EN</button>
        </div>
      </div>
    </header>
  );
}
