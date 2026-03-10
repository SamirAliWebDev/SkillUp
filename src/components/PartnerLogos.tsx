import React from 'react';
import { Github, Chrome, Apple, Globe, Monitor } from 'lucide-react';

const partners = [
  { name: 'Github', icon: <Github size={20} /> },
  { name: 'Coursera', icon: <Globe size={20} /> },
  { name: 'Microsoft', icon: <Monitor size={20} /> },
  { name: 'Apple', icon: <Apple size={20} /> },
  { name: 'Google', icon: <Chrome size={20} /> },
];

export default function PartnerLogos() {
  return (
    <div className="w-full bg-primary py-8 sm:py-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex flex-wrap justify-center sm:justify-between items-center gap-6 sm:gap-8">
        {partners.map((partner) => (
          <div key={partner.name} className="flex items-center gap-2 sm:gap-3 text-white/80 hover:text-white transition-colors cursor-pointer">
            <div className="scale-90 sm:scale-100">{partner.icon}</div>
            <span className="text-base sm:text-lg font-semibold">{partner.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
