
import React, { useState } from 'react';
import { 
  Truck, 
  MapPin, 
  User, 
  Clock, 
  CheckCircle, 
  Camera, 
  Navigation,
  Signature
} from 'lucide-react';

const LogisticsApp: React.FC = () => {
  const [activeDelivery, setActiveDelivery] = useState<number | null>(null);
  const [step, setStep] = useState<'list' | 'details' | 'confirm'>('list');

  const deliveries = [
    { id: 1, customer: "Juan Pérez", address: "Av. San Martín 1234", items: "1000 Ladrillos, 5 Cemento", time: "10:30 AM", status: "PENDIENTE" },
    { id: 2, customer: "Arq. María Sosa", address: "Calle Belgrano 455", items: "Arena x 3m3, Hierros x 10", time: "11:15 AM", status: "EN CURSO" },
    { id: 3, customer: "Obra Edificio Norte", address: "Pueyrredón 88", items: "15 Cemento, 5 Cal", time: "1:00 PM", status: "ESPERA" },
  ];

  const handleStartDelivery = (id: number) => {
    setActiveDelivery(id);
    setStep('details');
  };

  const handleConfirm = () => {
    setStep('confirm');
  };

  const handleFinish = () => {
    alert("Entrega confirmada. El stock de acopio se ha actualizado automáticamente.");
    setStep('list');
    setActiveDelivery(null);
  };

  return (
    <div className="max-w-md mx-auto h-full flex flex-col bg-slate-100 rounded-3xl border border-slate-200 shadow-2xl overflow-hidden min-h-[600px]">
      {/* Mobile Top Bar */}
      <div className="bg-slate-900 text-white p-6 flex justify-between items-center shrink-0">
        <div>
          <p className="text-xs text-orange-500 font-bold tracking-widest uppercase">Chofer: Carlos Gómez</p>
          <h1 className="text-xl font-bold">Hojas de Ruta</h1>
        </div>
        <div className="bg-slate-800 p-2 rounded-lg">
          <Truck size={24} className="text-orange-500" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {step === 'list' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase px-2">
              <span>Hoy, {new Date().toLocaleDateString()}</span>
              <span>{deliveries.length} Entregas</span>
            </div>
            {deliveries.map(d => (
              <button 
                key={d.id} 
                onClick={() => handleStartDelivery(d.id)}
                className="w-full bg-white p-4 rounded-2xl shadow-sm border border-slate-200 text-left hover:border-orange-200 transition-all flex items-start gap-4 group"
              >
                <div className="p-3 bg-slate-50 rounded-xl group-hover:bg-orange-50 transition-colors">
                  <MapPin size={24} className="text-slate-400 group-hover:text-orange-500" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <p className="font-bold text-slate-800">{d.customer}</p>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-black ${d.status === 'EN CURSO' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                      {d.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mb-2">
                    <Navigation size={10} /> {d.address}
                  </p>
                  <p className="text-[10px] text-slate-400 font-medium uppercase tracking-tighter truncate">{d.items}</p>
                </div>
              </button>
            ))}
          </div>
        )}

        {step === 'details' && activeDelivery && (
          <div className="space-y-6 animate-fadeIn">
            <button onClick={() => setStep('list')} className="text-xs font-bold text-orange-600 flex items-center gap-1 mb-4">
              &larr; Volver al listado
            </button>
            
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4">
              <div className="flex items-center gap-4 border-b border-slate-50 pb-4">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-bold">
                  {deliveries.find(d => d.id === activeDelivery)?.customer[0]}
                </div>
                <div>
                  <h3 className="font-bold text-lg">{deliveries.find(d => d.id === activeDelivery)?.customer}</h3>
                  <p className="text-sm text-slate-500">{deliveries.find(d => d.id === activeDelivery)?.address}</p>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Materiales a descargar:</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <CheckCircle size={18} className="text-green-500" />
                    <span className="text-sm font-medium">1000 Ladrillos Huecos del 12</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <CheckCircle size={18} className="text-green-500" />
                    <span className="text-sm font-medium">5 Bolsas Cemento Holcim</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-4">
                <button className="bg-slate-100 text-slate-700 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2">
                  <Navigation size={14} /> Abrir GPS
                </button>
                <button className="bg-slate-100 text-slate-700 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2">
                  <User size={14} /> Contactar
                </button>
              </div>
            </div>

            <button 
              onClick={handleConfirm}
              className="w-full bg-orange-500 text-white py-4 rounded-2xl font-black text-sm shadow-xl shadow-orange-100 hover:bg-orange-600 transition-all flex items-center justify-center gap-2"
            >
              INICIAR DESCARGA
            </button>
          </div>
        )}

        {step === 'confirm' && (
          <div className="space-y-6 animate-fadeIn h-full flex flex-col justify-center">
            <h2 className="text-xl font-bold text-center text-slate-800">Confirmación de Entrega</h2>
            
            <div className="space-y-4">
              <div className="bg-white p-8 rounded-3xl border border-dashed border-slate-300 flex flex-col items-center justify-center gap-3 text-slate-400 hover:text-orange-500 hover:border-orange-300 transition-all cursor-pointer shadow-inner">
                <Camera size={48} />
                <p className="text-xs font-bold uppercase tracking-widest">Foto del comprobante / Obra</p>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-3 shadow-sm">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                  <Signature size={14} /> Firma del Cliente
                </p>
                <div className="w-full h-32 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-center text-slate-300 italic text-sm">
                  Espacio para firma digital
                </div>
              </div>
            </div>

            <button 
              onClick={handleFinish}
              className="w-full bg-green-500 text-white py-4 rounded-2xl font-black text-sm shadow-xl shadow-green-100 hover:bg-green-600 transition-all"
            >
              FINALIZAR Y NOTIFICAR
            </button>
          </div>
        )}
      </div>

      {/* Mobile Bottom Navigation (Visual Only) */}
      <div className="bg-white border-t border-slate-100 p-4 grid grid-cols-3 gap-2 shrink-0">
        <button className="flex flex-col items-center gap-1 text-orange-500">
          <Truck size={20} />
          <span className="text-[10px] font-bold">Entregas</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400">
          <Clock size={20} />
          <span className="text-[10px] font-bold">Historial</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400">
          <User size={20} />
          <span className="text-[10px] font-bold">Perfil</span>
        </button>
      </div>
    </div>
  );
};

export default LogisticsApp;
