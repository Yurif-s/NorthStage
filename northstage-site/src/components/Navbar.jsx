export default function Navbar() {
  return (
    <header className="w-full py-5 px-8 flex items-center justify-between relative">

      {/* Logo à esquerda */}
      <h1 className="text-2xl font-bold">NorthStage</h1>

      {/* Navegação totalmente centralizada */}
      <nav className="hidden md:flex absolute left-1/2 -translate-x-1/2 text-gray-600">
        <a href="#produtos" className="text-lg">Produtos</a>
      </nav>

      {/* Elemento invisível para balancear layout */}
      <div className="opacity-0 select-none pointer-events-none">
        Placeholder
      </div>

    </header>
  );
}
