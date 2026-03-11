import Link from 'next/link';
import { LayoutDashboard, FileText, Package, Settings, Users } from 'lucide-react';

const menuItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Orçamentos', href: '/orcamentos', icon: FileText },
  { name: 'Materiais', href: '/materiais', icon: Package },
  { name: 'Clientes', href: '/clientes', icon: Users },
  { name: 'Configurações', href: '/config', icon: Settings },
];

export function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r border-gray-200 h-screen sticky top-0 flex flex-col">
      <div className="p-6">
        <h2 className="text-2xl font-bold text-primary italic">Glass Code</h2>
      </div>
      <nav className="flex-1 px-4 space-y-1">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 hover:text-primary rounded-lg transition-all"
          >
            <item.icon size={20} />
            <span className="font-medium">{item.name}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}