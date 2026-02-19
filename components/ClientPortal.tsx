
import React, { useState } from 'react';
import { 
  Calculator, 
  History, 
  PackageCheck, 
  ChevronRight, 
  Send,
  Loader2,
  CheckCircle2,
  Trash2
} from 'lucide-react';
import { calculateMaterials } from '../services/geminiService';
import { MaterialCalculationResult } from '../types';

const ClientPortal: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'calc' | 'orders' | 'acopio'>('calc');
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [calcResult, setCalcResult] = useState<MaterialCalculationResult | null>(null);
  const [cart, setCart] = useState<any[]>([]);

  const handleCalculate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    
    setIsLoading(true);
    try {
      const result = await calculateMaterials(prompt);
      setCalcResult(result);
    } catch (error) {
      console.error(error);
      alert("Error al calcular. Reintente por favor.");
    } finally {
      setIsLoading(false);
    }
  };

  const addToCart = (item: any) => {
    setCart([...cart, { ...item, id: Date.now() }]);
  };

  const removeFromCart = (id: number) => {
    setCart(cart.filter(item => item.id !== id));
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-fadeIn">
      <div className="bg-slate-900 text-white rounded-2xl p-8 relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-3xl font-bold mb-2">Mi Corralón Digital</h1>
          <p className="text-slate-400 max-w-md">Calcula materiales, realiza pedidos y controla tus acopios desde un solo lugar.</p>
        </div>
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Calculator size={140} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Navigation Tabs (Mobile style) */}
        <div className="lg:col-span-1 space-y-3">
          <button 
            onClick={() => setActiveTab('calc')}
            className={`w-full p-4 rounded-xl text-left flex items-center justify-between group transition-all ${activeTab === 'calc' ? 'bg-orange-500 text-white shadow-lg shadow-orange-200' : 'bg-white hover:bg-slate-50 border border-slate-200'}`}
          >
            <div className="flex items-center gap-3">
              <Calculator size={20} />
              <span className="font-semibold">Calculadora IA</span>
            </div>
            <ChevronRight size={18} className={activeTab === 'calc' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} />
          </button>

          <button 
            onClick={() => setActiveTab('orders')}
            className={`w-full p-4 rounded-xl text-left flex items-center justify-between group transition-all ${activeTab === 'orders' ? 'bg-orange-500 text-white shadow-lg shadow-orange-200' : 'bg-white hover:bg-slate-50 border border-slate-200'}`}
          >
            <div className="flex items-center gap-3">
              <History size={20} />
              <span className="font-semibold">Mis Pedidos</span>
            </div>
            <ChevronRight size={18} className={activeTab === 'orders' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} />
          </button>

          <button 
            onClick={() => setActiveTab('acopio')}
            className={`w-full p-4 rounded-xl text-left flex items-center justify-between group transition-all ${activeTab === 'acopio' ? 'bg-orange-500 text-white shadow-lg shadow-orange-200' : 'bg-white hover:bg-slate-50 border border-slate-200'}`}
          >
            <div className="flex items-center gap-3">
              <PackageCheck size={20} />
              <span className="font-semibold">Seguimiento de Acopio</span>
            </div>
            <ChevronRight size={18} className={activeTab === 'acopio' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} />
          </button>

          {/* Cart Widget */}
          {cart.length > 0 && (
            <div className="mt-6 bg-white rounded-xl border border-slate-200 p-4 shadow-sm animate-slideUp">
              <h3 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                <CheckCircle2 size={18} className="text-green-500" /> Carrito de Cotización
              </h3>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                {cart.map(item => (
                  <div key={item.id} className="flex items-center justify-between text-sm py-2 border-b border-slate-50">
                    <span className="text-slate-600 truncate mr-2">{item.name} x {item.quantity} {item.unit}</span>
                    <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-600 p-1">
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 bg-slate-900 text-white py-2 rounded-lg text-sm font-bold hover:bg-slate-800 transition-colors">
                Solicitar Presupuesto
              </button>
            </div>
          )}
        </div>

        {/* Content Panel */}
        <div className="lg:col-span-2">
          {activeTab === 'calc' && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden min-h-[500px]">
              <div className="p-6 border-b border-slate-100 bg-slate-50">
                <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                  <Calculator className="text-orange-500" /> Calculador Inteligente de Materiales
                </h2>
                <p className="text-sm text-slate-500 mt-1">Explica tu proyecto y la IA calculará lo necesario.</p>
              </div>

              <div className="p-6 space-y-6">
                <form onSubmit={handleCalculate} className="space-y-4">
                  <div className="relative">
                    <textarea 
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder="Ej: Necesito construir una pared de 4x3 metros con ladrillos del 12..."
                      className="w-full h-32 p-4 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none transition-all shadow-inner bg-slate-50"
                    />
                    <button 
                      type="submit"
                      disabled={isLoading || !prompt}
                      className="absolute bottom-4 right-4 bg-orange-500 text-white p-2 rounded-lg hover:bg-orange-600 disabled:bg-slate-300 disabled:cursor-not-allowed transition-all shadow-lg"
                    >
                      {isLoading ? <Loader2 className="animate-spin" /> : <Send size={20} />}
                    </button>
                  </div>
                  <p className="text-xs text-slate-400 italic flex items-center gap-1">
                    <CheckCircle2 size={12} /> Sugerencia: Incluye medidas y tipo de material deseado.
                  </p>
                </form>

                {calcResult && (
                  <div className="animate-fadeIn space-y-4">
                    <h3 className="font-bold text-slate-800 border-l-4 border-orange-500 pl-3 py-1">Materiales Estimados</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {calcResult.materials.map((m, idx) => (
                        <div key={idx} className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex justify-between items-start group">
                          <div>
                            <p className="font-bold text-slate-900">{m.name}</p>
                            <p className="text-lg text-orange-600 font-black">{m.quantity} <span className="text-xs font-normal text-slate-500">{m.unit}</span></p>
                            <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-tighter leading-tight">{m.reasoning}</p>
                          </div>
                          <button 
                            onClick={() => addToCart(m)}
                            className="bg-white border border-slate-200 text-slate-700 p-2 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-orange-50 hover:border-orange-200 hover:text-orange-600 transition-all shadow-sm"
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
              <h2 className="text-xl font-bold text-slate-800">Historial de Pedidos</h2>
              <div className="space-y-4">
                {[1, 2].map(id => (
                  <div key={id} className="p-4 border border-slate-100 rounded-xl hover:bg-slate-50 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-slate-400">#ORD-000{id}</span>
                        <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-600">EN PREPARACIÓN</span>
                      </div>
                      <p className="font-bold text-slate-800">1200 Ladrillos Huecos + 10 Cemento</p>
                      <p className="text-xs text-slate-500">Fecha: 15 Oct, 2023 • Total: $145.200</p>
                    </div>
                    <button className="text-orange-600 text-sm font-bold flex items-center gap-1 hover:underline">
                      Ver detalle <ChevronRight size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'acopio' && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
              <h2 className="text-xl font-bold text-slate-800">Mi Acopio</h2>
              <p className="text-sm text-slate-500">Materiales que ya compraste pero están guardados en nuestro corralón.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <AcopioItem name="Cemento Holcim" total={50} delivered={20} unit="bolsas" />
                <AcopioItem name="Ladrillos del 18" total={5000} delivered={0} unit="un" />
                <AcopioItem name="Hierro del 8" total={30} delivered={30} unit="barras" isDone />
              </div>

              <div className="bg-orange-50 p-4 rounded-xl border border-orange-100 mt-6">
                <p className="text-sm font-medium text-orange-800">¿Necesitas retirar material?</p>
                <p className="text-xs text-orange-600 mb-3">Solicita un retiro parcial para que coordinemos la entrega.</p>
                <button className="bg-orange-500 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-orange-600 transition-all">Solicitar Retiro</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const Plus: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
);

const AcopioItem: React.FC<{ name: string; total: number; delivered: number; unit: string; isDone?: boolean }> = ({ name, total, delivered, unit, isDone }) => (
  <div className={`p-4 rounded-xl border ${isDone ? 'bg-slate-50 border-slate-200 opacity-60' : 'bg-white border-slate-100 shadow-sm'}`}>
    <div className="flex justify-between items-start mb-3">
      <h4 className="font-bold text-slate-800">{name}</h4>
      {isDone && <CheckCircle2 size={16} className="text-green-500" />}
    </div>
    <div className="space-y-1">
      <div className="flex justify-between text-xs font-medium text-slate-500">
        <span>Progreso: {Math.round((delivered/total)*100)}%</span>
        <span>{delivered} / {total} {unit}</span>
      </div>
      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
        <div 
          className={`h-full transition-all duration-1000 ${isDone ? 'bg-green-500' : 'bg-orange-500'}`} 
          style={{ width: `${(delivered/total)*100}%` }}
        />
      </div>
    </div>
    {!isDone && (
      <p className="text-[10px] text-slate-400 mt-2 uppercase font-bold tracking-wider">Disponible: {total - delivered} {unit}</p>
    )}
  </div>
);

export default ClientPortal;
