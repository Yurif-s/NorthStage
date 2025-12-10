export default function Navbar() {
  return (
    <header
      className="
        w-full py-5 px-8 flex items-center justify-between relative
        bg-white/80 backdrop-blur-md
        border-b border-transparent
        shadow-sm
      "
    >
      {/* Logo */}
      <h1 className="text-2xl font-bold text-gray-800 tracking-wide">
        NorthStage
      </h1>

      {/* Navegação centralizada */}
      <nav className="hidden md:flex absolute left-1/2 -translate-x-1/2 gap-10 text-gray-600">
        <a
          href="#produtos"
          className="
            text-lg font-medium 
            transition-all duration-300
            hover:text-blue-600
            hover:-translate-y-0.5
          "
        >
          Produtos
        </a>
      </nav>

      {/* Placeholder para manter alinhamento */}
      <div className="opacity-0 select-none pointer-events-none">
        Placeholder
      </div>
    </header>
  );
}
