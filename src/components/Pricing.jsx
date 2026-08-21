import React from 'react';

const PricingCard = ({ title, desc, price, unit, capacity, features, isPopular }) => (
  <div className={`rounded-3xl p-8 flex flex-col h-full bg-white border transition-all duration-300 ${isPopular ? 'border-blue-600 shadow-2xl relative ring-2 ring-blue-600/20' : 'border-slate-200 shadow-sm hover:shadow-md'}`}>
    {isPopular && (
      <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-4 py-1 text-xs font-bold uppercase tracking-wider rounded-full shadow-sm">
        Más Popular
      </span>
    )}
    <h3 className="text-xl font-bold text-slate-900">{title}</h3>
    <p className="text-sm text-slate-500 mt-2 min-h-[40px]">{desc}</p>
    
    <div className="mt-4 mb-6">
      <span className="text-4xl md:text-5xl font-extrabold text-slate-900">{price}</span>
      <span className="text-sm text-slate-500 font-medium ml-1">{unit}</span>
    </div>

    <div className="bg-slate-50 rounded-xl p-3.5 mb-6 border border-slate-100">
      <p className="text-sm font-bold text-slate-700 text-center">{capacity}</p>
    </div>

    <ul className="space-y-4 flex-1 mb-8">
      {features.map((feature, idx) => (
        <li key={idx} className="flex items-start">
          <svg className="w-5 h-5 text-blue-600 mr-2.5 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
          </svg>
          <span className="text-sm text-slate-600 leading-snug">{feature}</span>
        </li>
      ))}
    </ul>

    <button className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all shadow-sm ${isPopular ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-600/20' : 'bg-slate-900 text-white hover:bg-slate-800'}`}>
      Elegir este Plan
    </button>
  </div>
);

export default function Pricing() {
  const plans = [
    {
      title: "Starter Partner",
      desc: "Ideal para agencias nuevas construyendo su cartera inicial.",
      price: "$14",
      unit: "USD / cliente",
      capacity: "1 a 29 clientes activos",
      features: [
        "Uso de tus propias cartas y plantillas de disputa",
        "Compatible con CRC, Dispute Fox e IdentityIQ",
        "Cumplimiento normativo CFPB y FTC en cada proceso",
        "Soporte estándar vía WhatsApp"
      ]
    },
    {
      title: "Growth Partner",
      desc: "Para agencias en pleno crecimiento que necesitan mayor agilidad.",
      price: "$400",
      unit: "USD / mes",
      capacity: "30 a 49 clientes activos",
      features: [
        "Uso de tus propias cartas y plantillas de disputa",
        "Compatible con CRC, Dispute Fox e IdentityIQ",
        "Cumplimiento normativo CFPB y FTC en cada proceso",
        "Soporte prioritario y respuestas rápidas vía WhatsApp"
      ]
    },
    {
      title: "Professional Partner",
      desc: "Para agencias establecidas que requieren control estricto y velocidad.",
      price: "$700",
      unit: "USD / mes",
      capacity: "50 a 79 clientes activos",
      features: [
        "Procesamiento prioritario de cuentas (prioridad en la fila)",
        "Asesor / Account Manager dedicado propio",
        "Daily Recap: Reporte diario detallado de avances",
        "Uso de tus cartas, CRC, Dispute Fox y soporte prioritario"
      ],
      isPopular: true
    },
    {
      title: "Unlimited Partner",
      desc: "El back-office definitivo para agencias de alto volumen.",
      price: "$1,000",
      unit: "USD / mes",
      capacity: "Clientes Ilimitados",
      features: [
        "Soporte VIP 24/7 en cualquier momento",
        "Procesamiento máximo y prioritario de cuentas",
        "Asesor dedicado y consultoría estratégica de casos",
        "Daily Recap y uso de todo tu stack tecnológico"
      ]
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-slate-100 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-block bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4 border border-blue-100">
            Planes y Precios
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Inversión transparente para escalar tu agencia
          </h2>
          <p className="text-slate-500 mt-3 text-base">
            Sin contratos forzosos. Elige el plan que se adapte a tu volumen actual y sube de nivel cuando lo necesites.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {plans.map((plan, idx) => (
            <PricingCard key={idx} {...plan} />
          ))}
        </div>
      </div>
    </section>
  );
}