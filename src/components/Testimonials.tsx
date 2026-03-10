import React from 'react';
import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Alex Johnson',
    role: 'Computer Science Student',
    content: 'SkillUp transformed how I study Discrete Math. The AI-generated quizzes are a game-changer for exam prep!',
    avatar: 'https://i.pravatar.cc/150?u=alex'
  },
  {
    name: 'Maria Garcia',
    role: 'Engineering Freshman',
    content: 'The interactive truth tables and step-by-step solutions make complex logic concepts so much easier to grasp.',
    avatar: 'https://i.pravatar.cc/150?u=maria'
  },
  {
    name: 'David Chen',
    role: 'Software Developer',
    content: 'I used SkillUp to brush up on my logic skills for technical interviews. Highly recommend it to anyone in tech!',
    avatar: 'https://i.pravatar.cc/150?u=david'
  }
];

export default function Testimonials() {
  return (
    <section className="max-w-7xl mx-auto px-6 sm:px-8 py-16 sm:py-24">
      <div className="text-center mb-16">
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">What Our Students Say</h2>
        <p className="text-slate-500 max-w-2xl mx-auto">Join thousands of students who are already mastering logic with SkillUp.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((testimonial, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 relative"
          >
            <div className="absolute top-6 right-8 text-primary/10">
              <Quote size={48} fill="currentColor" />
            </div>
            <p className="text-slate-600 mb-8 relative z-10 italic">"{testimonial.content}"</p>
            <div className="flex items-center gap-4">
              <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full border-2 border-primary/10" />
              <div>
                <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
                <p className="text-xs text-slate-400">{testimonial.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
