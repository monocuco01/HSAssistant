import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-20 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Layout en 3 columnas claras */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
          
          {/* 1. Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 text-white font-black px-3 py-1.5 rounded-xl text-base tracking-tight shadow-sm">
                HS
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">
                Assistant<span className="text-blue-500">.</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              El socio operativo para agencias de crédito que buscan escalar. Especialistas en integración, precisión normativa y cumplimiento B2B.
            </p>
          </div>

          {/* 2. Navigation */}
          <div className="md:justify-self-center">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Mapa del sitio</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#about" className="hover:text-blue-500 transition-colors">Quiénes Somos</a></li>
              <li><a href="#process" className="hover:text-blue-500 transition-colors">Nuestro Proceso</a></li>
              <li><a href="#pricing" className="hover:text-blue-500 transition-colors">Planes y Precios</a></li>
              <li><a href="#contact" className="hover:text-blue-500 transition-colors">Contacto</a></li>
            </ul>
          </div>

          {/* 3. Legal & Compliance Info */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Cumplimiento</h4>
            <ul className="space-y-3 text-xs text-slate-500">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                Estándares Metro 2
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                Normativas CFPB y FTC
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                Operación Certificada B2B
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-10 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs pt-10">
            © {new Date().getFullYear()} HS Assistant. Todos los derechos reservados.
          </p>
          <div className="flex gap-8 text-xs underline decoration-slate-700 underline-offset-4">
            <a href="#" className="hover:text-white transition">Privacidad</a>
            <a href="#" className="hover:text-white transition">Términos de Uso</a>
          </div>
        </div>

      </div>
    </footer>
  );
}