"use client";

import { useState } from "react";
import { useGlassCalculator } from "@/hooks/useGlassCalculator";
import { 
  Calculator, 
  Ruler, 
  Weight, 
  Info, 
  ArrowRight,
  Maximize2,
  Box as BoxIcon
} from "lucide-react";

export default function OrcamentoPage() {
  const [width, setWidth] = useState<number>(0);
  const [height, setHeight] = useState<number>(0);
  const [thickness, setThickness] = useState<number>(8);
  const [price, setPrice] = useState<number>(0);

  const result = useGlassCalculator({
    widthMm: width,
    heightMm: height,
    thicknessMm: thickness,
    pricePerM2: price,
  });

  return (
    <div className="min-h-screen bg-[#fafafa] text-slate-900 font-sans antialiased">
      {/* Top Bar Simples */}
      <nav className="border-b bg-white px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <BoxIcon className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-xl tracking-tight">Glass<span className="text-blue-600">Code</span></span>
          </div>
          <div className="flex items-center gap-4 text-sm font-medium text-slate-500">
            <span>Calculadora Rápida</span>
            <div className="h-4 w-px bg-slate-200" />
            <span className="text-slate-900">v1.0.4</span>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto p-6 lg:p-12">
        <div className="flex flex-col gap-8">
          
          {/* Header da Seção */}
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-800">Novo Orçamento de Peça</h1>
            <p className="text-slate-500 text-sm">Insira as medidas nominais para gerar o cálculo de produção.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* CARD DE INPUTS (8 colunas) */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-50 bg-slate-50/50">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Maximize2 size={14} /> Especificações Técnicas
                </h3>
              </div>
              
              <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Largura (mm)</label>
                  <div className="relative">
                    <input
                      type="number"
                      onChange={(e) => setWidth(Number(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                      placeholder="0"
                    />
                    <span className="absolute right-4 top-3.5 text-slate-400 text-xs font-bold">MM</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Altura (mm)</label>
                  <div className="relative">
                    <input
                      type="number"
                      onChange={(e) => setHeight(Number(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                      placeholder="0"
                    />
                    <span className="absolute right-4 top-3.5 text-slate-400 text-xs font-bold">MM</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Espessura do Vidro</label>
                  <select 
                    value={thickness}
                    onChange={(e) => setThickness(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium appearance-none"
                  >
                    {[6, 8, 10, 12, 15].map(t => <option key={t} value={t}>{t}mm Temperado</option>)}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Preço do m² (Venda)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-3.5 text-slate-400 text-sm font-bold">R$</span>
                    <input
                      type="number"
                      onChange={(e) => setPrice(Number(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                      placeholder="0,00"
                    />
                  </div>
                </div>
              </div>

              <div className="px-8 py-4 bg-blue-50/30 border-t border-blue-50 flex items-start gap-3">
                <Info className="text-blue-500 w-5 h-5 mt-0.5" />
                <p className="text-xs text-blue-700 leading-relaxed">
                  O sistema aplica automaticamente o arredondamento industrial para múltiplos de 50mm superior, conforme configurado nas regras de negócio da empresa.
                </p>
              </div>
            </div>

            {/* CARD DE RESULTADOS (5 colunas) */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="bg-slate-900 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden group">
                {/* Efeito decorativo de fundo */}
                <div className="absolute -right-10 -top-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-all" />

                <h3 className="text-slate-400 text-xs font-bold uppercase tracking-[0.2em] mb-8">Resumo da Peça</h3>
                
                <div className="space-y-6 relative z-10">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                    <span className="text-slate-400 text-sm flex items-center gap-2 italic"><Ruler size={14}/> Produção</span>
                    <span className="text-lg font-mono font-semibold">{result.roundedWidth} × {result.roundedHeight} <span className="text-[10px] text-slate-500 font-sans">mm</span></span>
                  </div>

                  <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                    <span className="text-slate-400 text-sm italic">Área Cobrada</span>
                    <span className="text-lg font-mono font-semibold">{result.areaM2.toFixed(3)} <span className="text-[10px] text-slate-500 font-sans">m²</span></span>
                  </div>

                  <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                    <span className="text-slate-400 text-sm flex items-center gap-2 italic"><Weight size={14}/> Massa</span>
                    <span className="text-lg font-mono font-semibold">{result.weightKg} <span className="text-[10px] text-slate-500 font-sans">kg</span></span>
                  </div>

                  <div className="pt-4">
                    <p className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-1">Total da Peça</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-light leading-none italic">
                        {result.totalPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                      </span>
                    </div>
                  </div>
                </div>

                <button className="w-full mt-8 bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 group">
                  Adicionar ao Orçamento
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-6 flex items-center gap-4 shadow-sm">
                 <div className="h-12 w-12 bg-green-50 rounded-full flex items-center justify-center text-green-600">
                    <Calculator size={20} />
                 </div>
                 <div>
                    <p className="text-xs text-slate-500 font-medium uppercase">Margem Bruta Est.</p>
                    <p className="text-lg font-bold text-slate-800">Cálculo Preciso</p>
                 </div>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}