export function Header() {
  return (
    <header className="h-16 border-b border-gray-200 bg-white flex items-center justify-between px-8">
      <div className="text-sm text-gray-500 font-medium">
        Painel Administrativo
      </div>
      <div className="flex items-center gap-4">
        {/* Aqui entra o avatar ou botão de Logout no futuro */}
        <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
          GC
        </div>
      </div>
    </header>
  );
}