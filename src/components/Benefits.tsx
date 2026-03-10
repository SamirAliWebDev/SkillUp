import React from 'react';
import { motion } from 'motion/react';
import { Clock, Users, TrendingUp } from 'lucide-react';

const benefits = [
  {
    title: 'Flexibility',
    desc: 'Learn at your own pace, anytime and anywhere, without disrupting your schedule.',
    icon: <Clock size={24} />,
    color: 'bg-purple-100 text-purple-600'
  },
  {
    title: 'Expert Instructors',
    desc: 'Gain knowledge from industry professionals with real-world experience.',
    icon: <Users size={24} />,
    color: 'bg-pink-100 text-pink-600'
  },
  {
    title: 'Career Growth',
    desc: 'Develop in-demand skills, earn certifications, and advance your career with confidence.',
    icon: <TrendingUp size={24} />,
    color: 'bg-blue-100 text-blue-600'
  }
];

export default function Benefits() {
  return (
    <section className="max-w-7xl mx-auto px-6 sm:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="relative max-w-md mx-auto lg:max-w-none"
      >
        <div className="relative z-10 rounded-[2.5rem] sm:rounded-[4rem] overflow-hidden bg-primary/10 aspect-[4/5] flex items-center justify-center border-[8px] sm:border-[12px] border-white shadow-2xl">
          <img 
            src="https://img.freepik.com/free-psd/3d-illustration-person-with-glasses_23-2149436182.jpg" 
            alt="Student Illustration" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        {/* Decorative dashed frame */}
        <div className="absolute -inset-3 sm:-inset-4 border-2 border-dashed border-primary/30 rounded-[3rem] sm:rounded-[4.5rem] -z-10" />
      </motion.div>

      <div className="text-center lg:text-left">
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-8 sm:mb-12 leading-tight">
          Benefits from our online learning
        </h2>
        <div className="space-y-8 sm:space-y-10">
          {benefits.map((benefit, idx) => (
            <motion.div 
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col sm:flex-row items-center lg:items-start gap-4 sm:gap-6"
            >
              <div className={`w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-xl sm:rounded-2xl flex items-center justify-center ${benefit.color}`}>
                <div className="scale-90 sm:scale-100">{benefit.icon}</div>
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">{benefit.title}</h3>
                <p className="text-sm sm:text-base text-slate-500 leading-relaxed">{benefit.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
