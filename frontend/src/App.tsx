import React, { useState } from 'react';
import { Menu, Home, Activity, DollarSign, ListTodo, User, X, Mic, Camera, FileText, CheckCircle2, TrendingUp, HeartPulse } from 'lucide-react';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navItems = [
    { name: "Inicio", icon: <Home size={20} />, active: true },
    { name: "Salud & Bienestar", icon: <Activity size={20} />, active: false },
    { name: "Finanzas", icon: <DollarSign size={20} />, active: false },
    { name: "Tareas", icon: <ListTodo size={20} />, active: false },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Mobile Top Bar */}
      <div className="md:hidden bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-2 text-institucional font-semibold text-lg">
          <div className="w-8 h-8 rounded-full bg-institucional-light flex items-center justify-center">
            J
          </div>
          Jarvis
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-slate-500 hover:text-institucional">
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar Overlay (Mobile) */}
      {isSidebarOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-slate-900/50 z-40" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed md:sticky top-0 left-0 h-screen w-64 bg-white border-r border-slate-200 z-50 transform transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        flex flex-col
      `}>
        <div className="p-6 hidden md:flex items-center gap-3 text-institucional font-bold text-xl">
          <div className="w-10 h-10 rounded-xl bg-institucional-light flex items-center justify-center shadow-sm">
            J
          </div>
          Jarvis
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.name}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium ${
                item.active 
                  ? "bg-institucional text-white shadow-md shadow-institucional/20" 
                  : "text-slate-500 hover:bg-slate-50 hover:text-institucional"
              }`}
            >
              {item.icon}
              {item.name}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 hover:bg-slate-50 hover:text-institucional transition-all duration-200">
            <User size={20} />
            <div className="text-left">
              <p className="text-sm font-medium text-slate-700">Mi Perfil</p>
              <p className="text-xs text-slate-400">Opciones & Ajustes</p>
            </div>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto max-w-5xl mx-auto w-full pb-24 md:pb-8">
        <div className="space-y-6 animate-in fade-in duration-500 ease-out">
          {/* Header section */}
          <header className="flex flex-col gap-1 mb-8">
            <h1 className="text-3xl font-bold text-slate-800 tracking-tight">
              Hola, ¿en qué te ayudo?
            </h1>
            <p className="text-slate-500 font-medium">
              Martes, 12 de Mayo - 11:15 AM
            </p>
          </header>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <button className="flex flex-col items-center justify-center gap-3 p-6 bg-institucional text-white rounded-2xl shadow-lg shadow-institucional/20 hover:bg-institucional-dark transition-colors active:scale-95">
              <Mic size={32} />
              <span className="font-semibold text-center leading-tight">Grabar Audio<br/><span className="text-xs text-institucional-light font-normal">(Hablar con Jarvis)</span></span>
            </button>
            <button className="flex flex-col items-center justify-center gap-3 p-6 bg-white text-institucional border border-institucional-light rounded-2xl shadow-sm hover:bg-institucional-light/50 transition-colors active:scale-95">
              <Camera size={32} />
              <span className="font-semibold text-slate-700 text-center leading-tight">Subir Ticket<br/><span className="text-xs text-slate-400 font-normal">(Foto o Galería)</span></span>
            </button>
          </div>

          {/* Main Widgets */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Tareas Widget */}
            <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <CheckCircle2 className="text-institucional" size={20} />
                  Método 3 Tiempos
                </h2>
                <span className="text-xs font-semibold px-2 py-1 bg-green-100 text-green-700 rounded-full">
                  Inicio completado
                </span>
              </div>
              <div className="space-y-3">
                {[
                  { time: "Almuerzo", task: "Revisar dietas pendientes", status: "pending" },
                  { time: "Fin de turno", task: "Cargar gastos del día", status: "pending" },
                ].map((t, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors">
                    <div className="mt-0.5 w-4 h-4 rounded-full border-2 border-slate-300"></div>
                    <div>
                      <p className="text-sm font-semibold text-slate-700">{t.task}</p>
                      <p className="text-xs text-slate-500">{t.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Resumen Widget */}
            <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <TrendingUp className="text-institucional" size={20} />
                Resumen del Día
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-institucional-light/30 border border-institucional-light text-center">
                  <HeartPulse className="mx-auto text-institucional mb-2" size={24} />
                  <p className="text-xs text-slate-500 font-medium">Calorías Restantes</p>
                  <p className="text-xl font-bold text-slate-800">1,250</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 text-center">
                  <FileText className="mx-auto text-slate-400 mb-2" size={24} />
                  <p className="text-xs text-slate-500 font-medium">Gastos Registrados</p>
                  <p className="text-xl font-bold text-slate-800">$12,400</p>
                </div>
              </div>
            </section>
          </div>
          
          {/* Últimos mensajes de WA (Simulated) */}
          <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 mt-6">
            <h2 className="text-lg font-bold text-slate-800 mb-4">Últimos Mensajes Procesados</h2>
            <div className="space-y-4">
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold shrink-0">
                  WA
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-800">"Acordate de comprar las cosas de la bici..."</p>
                  <p className="text-xs text-slate-500">Procesado y agregado a Tareas • Hace 5 min</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-3 flex items-center justify-between z-40 pb-safe shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        {navItems.map((item) => (
          <button
            key={item.name}
            className={`flex flex-col items-center gap-1 ${
              item.active ? "text-institucional" : "text-slate-400"
            }`}
          >
            {item.icon}
            <span className="text-[10px] font-medium">{item.name.split(" ")[0]}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
