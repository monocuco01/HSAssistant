import React, { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <div className="bg-blue-600 text-white font-black px-3 py-1.5 rounded-lg text-lg tracking-tight shadow-sm">
            HS
          </div>
          <span className="text-xl font-extrabold tracking-tight text-slate-900">
            Assistant<span className="text-blue-600">.</span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-semibold text-slate-600">
          <a href="#about" className="hover:text-blue-600 transition">Quiénes Somos</a>
          <a href="#process" className="hover:text-blue-600 transition">Cómo Funciona</a>
          <a href="#pricing" className="hover:text-blue-600 transition">Planes</a>
        </nav>

        {/* CTA Button (Desktop) */}
        <div className="hidden md:block">
          <a 
            href="#pricing" 
            className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-blue-700 transition shadow-sm shadow-blue-600/20"
          >
            Empezar Ahora
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="md:hidden text-slate-700 focus:outline-none p-2"
          aria-label="Abrir menú"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-6 py-4 space-y-4 shadow-lg animate-fadeIn">
          <a 
            href="#about" 
            onClick={() => setIsOpen(false)} 
            className="block text-slate-700 font-medium hover:text-blue-600 transition"
          >
            Quiénes Somos
          </a>
          <a 
            href="#process" 
            onClick={() => setIsOpen(false)} 
            className="block text-slate-700 font-medium hover:text-blue-600 transition"
          >
            Cómo Funciona
          </a>
          <a 
            href="#pricing" 
            onClick={() => setIsOpen(false)} 
            className="block text-slate-700 font-medium hover:text-blue-600 transition"
          >
            Planes
          </a>
          <div className="pt-2">
            <a 
              href="#pricing" 
              onClick={() => setIsOpen(false)} 
              className="block w-full text-center bg-blue-600 text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-blue-700 transition shadow-sm"
            >
              Empezar Ahora
            </a>
          </div>
        </div>
      )}
    </header>
  );
}