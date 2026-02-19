
import React, { useState } from 'react';
import { 
  Package, 
  ShoppingCart, 
  Wallet, 
  TrendingUp, 
  AlertTriangle,
  Search,
  Plus
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { Product } from '../types';

const mockInventory: Product[] = [
  { id: '1', name: 'Ladrillo Hueco 12x18x33', category: 'Ladrillos', stock: 12000, acopio: 4500, price: 450, unit: 'un', minStock: 2000 },
  { id: '2', name: 'Cemento Holcim 50kg', category: 'Bolsas', stock: 150, acopio: 80, price: 8900, unit: 'bolsa', minStock: 200 },
  { id: '3', name: 'Hierro del 8 (12m)', category: 'Hierros', stock: 300, acopio: 50, price: 12500, unit: 'barra', minStock: 50 },
  { id: '4', name: 'Arena Lavada', category: 'Áridos', stock: 45, acopio: 12, price: 18000, unit: 'm3', minStock: 10 },
];

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'stock' | 'sales' | 'treasury'>('stock');

  const chartData = mockInventory.map(p => ({
    name: p.name.split(' ')[0],
    stock: p.stock,
    acopio: p.acopio
  }));

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Gestión Interna</h1>
          <p className="text-slate-500">Control de stock, ventas y administración de la sucursal.</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-white border border-slate-200 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-slate-50 shadow-sm transition-all">
            <Plus size={18} />
            Nueva Compra
          </button>
          <button className="bg-orange-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-orange-600 shadow-lg shadow-orange-200 transition-all font-medium">
            <ShoppingCart size={18} />
            Nueva Venta
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={<Package className="text-blue-500" />} label="Total Stock" value="$4.5M" subValue="+12% vs mes pasado" />
        <StatCard icon={<ShoppingCart className="text-green-500" />} label="Ventas Hoy" value="$128.400" subValue="15 operaciones" />
        <StatCard icon={<TrendingUp className="text-orange-500" />} label="Acopios Activos" value="2.400 un" subValue="Pendientes de entrega" />
        <StatCard icon={<Wallet className="text-purple-500" />} label="Saldo Caja" value="$450.200" subValue="Turno Mañana" />
      </div>

      {/* Main Content Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200">
        <div className="border-b border-slate-100 p-4 flex gap-4 overflow-x-auto">
          <button 
            onClick={() => setActiveTab('stock')}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${activeTab === 'stock' ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Stock y Acopio
          </button>
          <button 
            onClick={() => setActiveTab('sales')}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${activeTab === 'sales' ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Ventas y Facturación
          </button>
          <button 
            onClick={() => setActiveTab('treasury')}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${activeTab === 'treasury' ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Tesorería
          </button>
        </div>

        <div className="p-6">
          {activeTab === 'stock' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="text" 
                    placeholder="Buscar material..." 
                    className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 w-64"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-slate-100 text-slate-500 text-sm">
                      <th className="pb-3 font-medium">Material</th>
                      <th className="pb-3 font-medium">Categoría</th>
                      <th className="pb-3 font-medium text-right">Stock Real</th>
                      <th className="pb-3 font-medium text-right">En Acopio</th>
                      <th className="pb-3 font-medium text-right">Precio</th>
                      <th className="pb-3 font-medium text-center">Estado</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {mockInventory.map(item => (
                      <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                        <td className="py-4 font-medium text-slate-800">{item.name}</td>
                        <td className="py-4 text-slate-500">{item.category}</td>
                        <td className="py-4 text-right">{item.stock} <span className="text-xs text-slate-400">{item.unit}</span></td>
                        <td className="py-4 text-right text-orange-600 font-medium">{item.acopio}</td>
                        <td className="py-4 text-right">${item.price.toLocaleString()}</td>
                        <td className="py-4 text-center">
                          {item.stock < item.minStock ? (
                            <span className="inline-flex items-center gap-1 bg-red-50 text-red-600 px-2 py-1 rounded-full text-xs font-bold">
                              <AlertTriangle size={12} /> REPONER
                            </span>
                          ) : (
                            <span className="bg-green-50 text-green-600 px-2 py-1 rounded-full text-xs font-bold uppercase">Óptimo</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="h-64 mt-8">
                <p className="text-sm font-semibold text-slate-500 mb-4 uppercase tracking-wider">Visualización de Stock vs Acopio</p>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="stock" fill="#94a3b8" radius={[4, 4, 0, 0]} name="Stock Disponible" />
                    <Bar dataKey="acopio" fill="#f97316" radius={[4, 4, 0, 0]} name="Material Acopiado" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {activeTab === 'sales' && (
            <div className="flex items-center justify-center h-48 text-slate-400 italic">
              Módulo de POS y Facturación Electrónica ARCA (En Desarrollo)
            </div>
          )}

          {activeTab === 'treasury' && (
            <div className="flex items-center justify-center h-48 text-slate-400 italic">
              Cierre de caja y cuentas corrientes (En Desarrollo)
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  subValue: string;
}

const StatCard: React.FC<StatCardProps> = ({ icon, label, value, subValue }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 space-y-2">
    <div className="flex items-center justify-between">
      <div className="p-2 bg-slate-50 rounded-lg">{icon}</div>
      <span className="text-xs font-medium text-green-500 bg-green-50 px-2 py-1 rounded-full">Actualizado</span>
    </div>
    <div>
      <p className="text-sm text-slate-500 font-medium">{label}</p>
      <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
      <p className="text-xs text-slate-400 mt-1">{subValue}</p>
    </div>
  </div>
);

export default AdminDashboard;
