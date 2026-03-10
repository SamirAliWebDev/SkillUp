import React from 'react';
import { motion } from 'motion/react';
import { Play } from 'lucide-react';

interface HeroProps {
  onEnrolClick: () => void;
}

export default function Hero({ onEnrolClick }: HeroProps) {
  return (
    <section className="relative max-w-7xl mx-auto px-6 sm:px-8 pt-8 sm:pt-12 pb-16 sm:pb-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10 text-center lg:text-left"
      >
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.1] text-slate-900 mb-6 sm:mb-8">
          Develop your skills in a new and unique way
        </h1>
        <p className="text-sm sm:text-base text-slate-500 max-w-lg mx-auto lg:mx-0 mb-8 sm:mb-10 leading-relaxed">
          Develop your skills in a fresh, unique way by exploring hands-on experiences, creative problem-solving, and real-world applications. Embrace new techniques to unlock hidden talents and expand your expertise.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-6">
          <button 
            onClick={onEnrolClick}
            className="w-full sm:w-auto bg-primary text-white px-8 py-4 rounded-full text-base font-bold hover:bg-primary-dark transition-all shadow-xl shadow-primary/30"
          >
            Enrol now!
          </button>
          <button className="flex items-center gap-3 text-slate-900 font-bold hover:text-primary transition-colors group">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
              <Play size={18} className="sm:size-20" fill="currentColor" />
            </div>
            Watch video
          </button>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="relative flex justify-center"
      >
        {/* Main 3D Illustration Placeholder */}
        <div className="relative w-full max-w-lg aspect-square">
          <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl" />
          <img 
            src="https://img.freepik.com/free-psd/3d-illustration-person-with-glasses_23-2149436190.jpg" 
            alt="Learning Illustration" 
            className="relative z-10 w-full h-full object-contain drop-shadow-2xl"
            referrerPolicy="no-referrer"
          />
          
          {/* Floating elements to mimic the design */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute top-4 sm:top-10 right-0 z-20 bg-white p-2 sm:p-3 rounded-xl sm:rounded-2xl shadow-xl flex items-center gap-2"
          >
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-orange-100 rounded-lg flex items-center justify-center text-orange-500">
              <span className="text-[10px] sm:text-xs font-bold">Design</span>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute bottom-10 sm:bottom-20 left-0 z-20 bg-white p-2 sm:p-3 rounded-xl sm:rounded-2xl shadow-xl flex items-center gap-2"
          >
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-500">
              <span className="text-[10px] sm:text-xs font-bold">Code</span>
            </div>
          </motion.div>
          
          {/* Decorative circles */}
          <div className="absolute top-1/4 -right-4 w-4 h-4 bg-primary rounded-full" />
          <div className="absolute bottom-1/4 -left-4 w-6 h-6 bg-primary/40 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
