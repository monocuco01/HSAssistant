import React from 'react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Columna de Texto */}
        <div>
          <div className="inline-block bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4 border border-blue-100">
            Sobre HS Assistant
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 leading-tight">
            Tu aliado estratégico detrás de cada disputa exitosa.
          </h2>
          <p className="text-slate-600 mb-4 leading-relaxed">
            En <strong className="text-slate-900">HS Assistant</strong> entendemos los desafíos de dirigir una agencia de reparación de crédito: la saturación de expedientes, el manejo de múltiples softwares y la necesidad de mantener contentos a tus clientes finales sin quemar tu tiempo operativo.
          </p>
          <p className="text-slate-600 mb-6 leading-relaxed">
            Dominamos todo el stack tecnológico de la industria (<strong className="text-slate-900">Credit Repair Cloud, Dispute Fox, Credit Hero</strong>), analizando reportes directamente desde <strong className="text-slate-900">IdentityIQ, Smart Credit y Free Score Now</strong> bajo los estándares de <strong className="text-slate-900">Metro 2</strong>.
          </p>
          <p className="text-slate-600 mb-8 leading-relaxed">
            Además, somos <strong className="text-slate-900">totalmente flexibles</strong>: utilizamos las cartas de disputa que tu propia agencia nos proporcione, alineadas siempre a las normativas y regulaciones de la <strong className="text-slate-900">CFPB</strong> y la <strong className="text-slate-900">FTC</strong>.
          </p>
          
          {/* Métricas destacadas */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <span className="block text-3xl font-black text-blue-600 mb-1">+5</span>
              <span className="text-sm text-slate-600 font-medium">Reparadores Expertos</span>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <span className="block text-3xl font-black text-blue-600 mb-1">100%</span>
              <span className="text-sm text-slate-600 font-medium">Flexibles y Adaptables</span>
            </div>
          </div>
        </div>

        {/* Columna Visual / Tarjeta de Beneficios */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-10 shadow-xl relative overflow-hidden">
          {/* Detalle visual de fondo */}
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-blue-600/20 rounded-full blur-2xl"></div>
          
          <h3 className="text-2xl font-bold mb-6 text-white relative z-10">
            ¿Por qué delegar con nosotros?
          </h3>
          
          <ul className="space-y-5 text-slate-300 relative z-10">
            <li className="flex items-start">
              <div className="bg-blue-600/30 text-blue-400 p-1 rounded-lg mr-3 mt-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <div>
                <strong className="text-white block text-sm">Tus propias cartas y estilo</strong>
                <span className="text-xs text-slate-400">Trabajamos directamente con las plantillas y metodologías que tu agencia ya utiliza.</span>
              </div>
            </li>

            <li className="flex items-start">
              <div className="bg-blue-600/30 text-blue-400 p-1 rounded-lg mr-3 mt-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <div>
                <strong className="text-white block text-sm">Experticia en tu stack actual</strong>
                <span className="text-xs text-slate-400">Manejamos IdentityIQ, Smart Credit, CRC, Dispute Fox y cumplimiento CFPB/FTC.</span>
              </div>
            </li>

            <li className="flex items-start">
              <div className="bg-blue-600/30 text-blue-400 p-1 rounded-lg mr-3 mt-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <div>
                <strong className="text-white block text-sm">Escalabilidad inmediata</strong>
                <span className="text-xs text-slate-400">Crece tu cartera de clientes sin preocuparte por la saturación operativa.</span>
              </div>
            </li>
          </ul>
        </div>

      </div>
    </section>
  );
}