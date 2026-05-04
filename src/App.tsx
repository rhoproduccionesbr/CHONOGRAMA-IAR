import React, { useState } from 'react';
import Schedule from './Schedule';

export default function App() {
  const [showPrintHint, setShowPrintHint] = useState(false);

  const handlePrint = () => {
    // Check if we are inside an iframe
    if (window.self !== window.top) {
      setShowPrintHint(true);
      setTimeout(() => setShowPrintHint(false), 8000);
    } else {
      window.print();
    }
  };

  return (
    <div className="min-h-screen bg-slate-200 py-8 relative">
      <div className="fixed top-6 right-6 z-50 no-print flex flex-col items-end gap-3">
         {showPrintHint && (
           <div className="bg-white border-l-4 border-amber-500 shadow-xl rounded-lg p-4 max-w-sm text-sm text-slate-700 font-sans transition-all duration-300 transform">
             <p className="font-bold text-amber-600 mb-1 flex items-center gap-1">
               <span>⚠️</span> Acción requerida
             </p>
             <p>Por restricciones de la vista previa, para imprimir o guardar como PDF debes abrir la aplicación en una <strong>nueva pestaña</strong> (icono en la esquina superior derecha).</p>
           </div>
         )}
         <button 
            onClick={handlePrint}
            className="bg-indigo-900 hover:bg-indigo-800 focus:ring-2 focus:ring-indigo-900 focus:ring-offset-2 text-white font-medium py-3 px-6 shadow-lg rounded-full transition duration-150 flex items-center justify-center space-x-2"
          >
            <span>🖨️</span>
            <span>Imprimir Cronograma</span>
          </button>
      </div>

      <Schedule />
    </div>
  );
}
