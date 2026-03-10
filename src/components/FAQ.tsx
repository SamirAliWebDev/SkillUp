import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: 'How does the AI quiz generation work?',
    answer: 'Our advanced AI analyzes your lecture content in real-time to generate relevant multiple-choice questions and interactive logic tasks tailored to your specific material.'
  },
  {
    question: 'Is SkillUp free to use?',
    answer: 'We offer a generous free trial that includes access to core features. For unlimited AI-powered study tools and advanced analytics, we have affordable premium plans.'
  },
  {
    question: 'Can I use SkillUp for any subject?',
    answer: 'While we specialize in Discrete Mathematics and Digital Logic, our AI can process any structured lecture notes to help you study more effectively.'
  },
  {
    question: 'How do I save my progress?',
    answer: 'Your progress is automatically synced to your account. You can save notes, track quiz scores, and pick up right where you left off on any device.'
  }
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section className="max-w-3xl mx-auto px-6 sm:px-8 py-16 sm:py-24">
      <div className="text-center mb-16">
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
        <p className="text-slate-500">Everything you need to know about SkillUp.</p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <div key={idx} className="border border-slate-100 rounded-2xl overflow-hidden">
            <button 
              onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              className="w-full flex items-center justify-between p-6 text-left bg-white hover:bg-slate-50 transition-colors"
            >
              <span className="font-bold text-slate-900">{faq.question}</span>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${openIdx === idx ? 'bg-primary text-white' : 'bg-slate-100 text-slate-400'}`}>
                {openIdx === idx ? <Minus size={18} /> : <Plus size={18} />}
              </div>
            </button>
            <AnimatePresence>
              {openIdx === idx && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="p-6 pt-0 text-slate-500 leading-relaxed border-t border-slate-50">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}
