import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Sidebar - Foco em navegação rápida */}
      <Sidebar />
      
      {/* Container Principal */}
      <div className="flex-1 flex flex-col min-w-0 bg-white shadow-lg m-2 rounded-2xl overflow-hidden">
        {/* Header - Foco em contexto e usuário */}
        <Header />
        
        {/* Conteúdo Dinâmico */}
        <main className="flex-1 overflow-y-auto p-8 bg-gray-50/50">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}