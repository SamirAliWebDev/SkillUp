import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onSignInClick: () => void;
}

export default function Navbar({ onSignInClick }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="relative z-50 max-w-7xl mx-auto w-full bg-transparent">
      <div className="flex items-center justify-between px-6 sm:px-8 py-6">
        <div className="flex items-center gap-1">
          <span className="text-2xl font-bold tracking-tighter text-slate-900">LOGO</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          <a href="#" className="text-sm font-semibold text-primary relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-primary">Home</a>
          <a href="#" className="text-sm font-medium text-slate-400 hover:text-primary transition-colors">Teachers</a>
          <a href="#" className="text-sm font-medium text-slate-400 hover:text-primary transition-colors">Offers</a>
          <a href="#" className="text-sm font-medium text-slate-400 hover:text-primary transition-colors">Contact</a>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <div className="hidden sm:flex items-center gap-4">
            <button 
              onClick={onSignInClick}
              className="text-sm font-semibold text-primary px-6 py-2 rounded-full border border-primary hover:bg-primary hover:text-white transition-all"
            >
              Sign in
            </button>
            <button 
              onClick={onSignInClick}
              className="text-sm font-semibold text-white px-6 py-2 rounded-full bg-primary hover:bg-primary-dark transition-all shadow-lg shadow-primary/20"
            >
              Free Trial
            </button>
          </div>
          
          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-slate-600 hover:text-primary transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-b border-slate-100 shadow-xl md:hidden animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col p-6 gap-4">
            <a href="#" className="text-base font-semibold text-primary">Home</a>
            <a href="#" className="text-base font-medium text-slate-600">Teachers</a>
            <a href="#" className="text-base font-medium text-slate-600">Offers</a>
            <a href="#" className="text-base font-medium text-slate-600">Contact</a>
            <hr className="border-slate-100 my-2" />
            <div className="flex flex-col gap-3">
              <button 
                onClick={() => { onSignInClick(); setIsMenuOpen(false); }}
                className="w-full text-center text-sm font-semibold text-primary px-6 py-3 rounded-xl border border-primary"
              >
                Sign in
              </button>
              <button 
                onClick={() => { onSignInClick(); setIsMenuOpen(false); }}
                className="w-full text-center text-sm font-semibold text-white px-6 py-3 rounded-xl bg-primary shadow-lg shadow-primary/20"
              >
                Free Trial
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
