import React from 'react';

export default function Process() {
  const steps = [
    {
      number: "01",
      title: "Conexión y Sincronización",
      desc: "Nos integramos sin fricción a tu stack actual (Credit Repair Cloud, Dispute Fox, Credit Hero) y leemos reportes de IdentityIQ, Smart Credit y Free Score Now."
    },
    {
      number: "02",
      title: "Asignación Diaria",
      desc: "Organizamos el flujo de trabajo mediante listas de control centralizadas en Excel, asegurando que cada cliente reciba su procesamiento a tiempo bajo los estándares CFPB y FTC."
    },
    {
      number: "03",
      title: "Seguimiento y Resultados",
      desc: "Trabajamos con las cartas que tu propia agencia nos proporcione y mantenemos informadas a las agencias cada vez que llegan los nuevos reportes de tus clientes."
    }
  ];

  return (
    <section id="process" className="py-24 max-w-7xl mx-auto px-6">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="inline-block bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4 border border-blue-100">
          Metodología Operativa
        </div>
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
          ¿Cómo trabajamos con tu agencia?
        </h2>
        <p className="text-slate-500 mt-3 text-base">
          Un proceso ágil, estructurado y 100% adaptado a tus herramientas y plantillas de cartas.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {steps.map((step, idx) => (
          <div key={idx} className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm relative flex flex-col justify-between hover:border-blue-300 transition-colors">
            <div>
              <div className="text-4xl font-black text-blue-600/20 mb-4">
                {step.number}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {step.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {step.desc}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center text-xs font-semibold text-blue-600">
              <span>Paso clave</span>
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}