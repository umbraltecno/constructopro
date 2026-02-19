
import React, { useState } from 'react';
import { AppView } from './types';
import AdminDashboard from './components/AdminDashboard';
import ClientPortal from './components/ClientPortal';
import LogisticsApp from './components/LogisticsApp';
import { 
  LayoutDashboard, 
  Users, 
  Truck, 
  HardHat, 
  Menu, 
  X 
} from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.ADMIN);
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!isSidebarOpen);

  const renderView = () => {
    switch (currentView) {
      case AppView.ADMIN:
        return <AdminDashboard />;
      case AppView.CLIENT:
        return <ClientPortal />;
      case AppView.LOGISTICS:
        return <LogisticsApp />;
      default:
        return <AdminDashboard />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-100">
      {/* Mobile Header */}
      <header className="md:hidden bg-slate-900 text-white p-4 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <HardHat className="text-orange-500" />
          <span className="font-bold text-xl uppercase tracking-tighter">Constructo<span className="text-orange-500">Pro</span></span>
        </div>
        <button onClick={toggleSidebar}>
          {isSidebarOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* Sidebar / Navigation */}
      <aside className={`
        fixed md:static inset-0 z-40 bg-slate-900 text-slate-300 w-64 transform transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="p-6 hidden md:flex items-center gap-2 border-b border-slate-800">
          <HardHat className="text-orange-500" />
          <span className="font-bold text-xl text-white uppercase tracking-tighter">Constructo<span className="text-orange-500">Pro</span></span>
        </div>

        <nav className="p-4 space-y-2">
          <p className="text-xs font-semibold text-slate-500 uppercase px-3 pb-2">Módulos</p>
          
          <button 
            onClick={() => { setCurrentView(AppView.ADMIN); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${currentView === AppView.ADMIN ? 'bg-orange-500 text-white' : 'hover:bg-slate-800'}`}
          >
            <LayoutDashboard size={20} />
            <span>Gestión Interna</span>
          </button>

          <button 
            onClick={() => { setCurrentView(AppView.CLIENT); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${currentView === AppView.CLIENT ? 'bg-orange-500 text-white' : 'hover:bg-slate-800'}`}
          >
            <Users size={20} />
            <span>Portal Cliente</span>
          </button>

          <button 
            onClick={() => { setCurrentView(AppView.LOGISTICS); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${currentView === AppView.LOGISTICS ? 'bg-orange-500 text-white' : 'hover:bg-slate-800'}`}
          >
            <Truck size={20} />
            <span>Logística y App</span>
          </button>
        </nav>

        <div className="absolute bottom-0 w-full p-6 border-t border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center font-bold text-white">CP</div>
            <div>
              <p className="text-sm font-medium text-white">Admin Usuario</p>
              <p className="text-xs text-slate-500">Sucursal Central</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        {renderView()}
      </main>
    </div>
  );
};

export default App;
