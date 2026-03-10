import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  CheckCircle2, 
  BookOpen, 
  Info, 
  HelpCircle,
  RotateCcw,
  Sparkles,
  Loader2,
  BrainCircuit,
  StickyNote,
  Save,
  X
} from 'lucide-react';
import { generateQuiz, QuizData } from '../../services/QuizService';
import { notesService } from '../../services/notesService';
import QuizView from './QuizView';

interface LectureCanvasProps {
  data: any;
  onClose: () => void;
  onComplete?: () => void;
}

const TypewriterText = ({ text, delay = 0, speed = 0.05 }: { text: string, delay?: number, speed?: number }) => {
  const words = text.split(' ');
  return (
    <span className="inline-block">
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, filter: 'blur(4px)', y: 5 }}
          animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          transition={{ 
            duration: 0.3, 
            delay: delay + (i * speed),
            ease: "easeOut"
          }}
          className="inline-block mr-[0.25em]"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
};

export default function LectureCanvas({ data, onClose, onComplete }: LectureCanvasProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isStarted, setIsStarted] = useState(false);
  const [isQuizActive, setIsQuizActive] = useState(false);
  const [quizData, setQuizData] = useState<QuizData | null>(null);
  const [isLoadingQuiz, setIsLoadingQuiz] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [notes, setNotes] = useState('');
  const [isSavingNotes, setIsSavingNotes] = useState(false);

  // Load notes on mount
  useEffect(() => {
    async function loadNotes() {
      try {
        const note = await notesService.getNote(data.courseTitle || 'Discrete Mathematics', String(data.lecture.id));
        if (note) setNotes(note.content);
      } catch (error) {
        console.error('Error loading notes:', error);
      }
    }
    loadNotes();
  }, [data.lecture.id]);

  const handleSaveNotes = async () => {
    setIsSavingNotes(true);
    try {
      await notesService.saveNote(data.courseTitle || 'Discrete Mathematics', String(data.lecture.id), notes);
    } catch (error) {
      console.error('Error saving notes:', error);
      alert('Failed to save notes');
    } finally {
      setIsSavingNotes(false);
    }
  };

  // Flatten the lecture data into a sequence of "slides"
  const slides = useMemo(() => {
    const items: any[] = [];

    // Slide 0: Welcome
    items.push({
      type: 'welcome',
      content: "Let's get started"
    });

    // Slide 1: Intro
    items.push({
      type: 'intro',
      title: `Lecture ${data.lecture.number}: ${data.lecture.title}`,
      university: data.university,
      semester: data.semester,
      contents: data.lecture.contents
    });

    // Slides for each section
    data.sections.forEach((section: any) => {
      items.push({
        type: 'section_header',
        id: section.id,
        title: section.title
      });

      // If the section itself has content (definition, truth_table, etc.), add it as a slide
      if (section.definition || section.truth_table || section.example || section.satisfiability_by_type || section.summary_table || section.intro || section.rule || section.laws || section.cases || section.given || section.translations || section.rules || section.formal_definition || section.key_difference || section.note) {
        items.push({
          type: 'subsection', // Reusing subsection type for general content
          ...section
        });
      }

      if (section.subsections) {
        section.subsections.forEach((sub: any) => {
          items.push({
            type: 'subsection',
            ...sub
          });
        });
      }

      if (section.exercises) {
        section.exercises.forEach((ex: any) => {
          items.push({
            type: 'exercise',
            ...ex
          });
        });
      }
    });

    items.push({
      type: 'summary',
      takeaways: data.summary.key_takeaways
    });

    return items;
  }, [data]);

  const currentSlide = slides[currentIndex];
  const progress = ((currentIndex + 1) / slides.length) * 100;

  // Scroll to top on slide change
  useEffect(() => {
    const mainElement = document.querySelector('main');
    if (mainElement) {
      mainElement.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentIndex]);

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleStart = () => {
    setIsStarted(true);
    handleNext();
  };

  const handleTakeQuiz = async () => {
    setIsLoadingQuiz(true);
    try {
      const lectureText = JSON.stringify(data);
      const generatedQuiz = await generateQuiz(lectureText);
      setQuizData(generatedQuiz);
      setIsQuizActive(true);
    } catch (error) {
      console.error("Failed to generate quiz:", error);
      alert("Failed to generate quiz. Please try again.");
    } finally {
      setIsLoadingQuiz(false);
    }
  };

  if (isQuizActive && quizData) {
    return (
      <div className="fixed inset-0 z-50 bg-white flex flex-col overflow-hidden font-sans">
        <header className="h-20 flex items-center justify-between px-12 shrink-0 z-10">
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setIsQuizActive(false)}
              className="group flex items-center gap-2 text-slate-400 hover:text-slate-900 transition-all font-bold text-sm"
            >
              <div className="w-10 h-10 rounded-full border border-slate-100 flex items-center justify-center group-hover:border-slate-900 transition-all">
                <ChevronLeft size={20} />
              </div>
              BACK TO LECTURE
            </button>
          </div>
          <div className="flex items-center gap-3 px-4 py-2 bg-primary/10 rounded-full">
            <BrainCircuit size={16} className="text-primary" />
            <span className="text-[10px] font-black text-primary uppercase tracking-widest">AI Quiz Mode</span>
          </div>
        </header>
        <main className="flex-1 relative overflow-y-auto no-scrollbar scroll-smooth p-6 sm:p-12">
          <QuizView 
            quizData={quizData} 
            onComplete={() => onClose()} 
            onRestart={() => handleTakeQuiz()} 
          />
        </main>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col overflow-hidden font-sans">
      {/* Top Navigation Bar */}
      <header className="h-16 sm:h-20 flex items-center justify-between px-4 lg:px-12 shrink-0 z-10">
        <div className="flex items-center gap-3 lg:gap-6">
          <button 
            onClick={onClose}
            className="group flex items-center gap-2 text-slate-400 hover:text-slate-900 transition-all font-bold text-sm"
          >
            <div className="w-10 h-10 rounded-full border border-slate-100 flex items-center justify-center group-hover:border-slate-900 transition-all">
              <ChevronLeft size={20} />
            </div>
            <span className="hidden sm:inline">EXIT</span>
          </button>
          <div className="h-8 w-[1px] bg-slate-100 hidden sm:block" />
          <div className="max-w-[150px] sm:max-w-none">
            <h2 className="text-[10px] font-black text-slate-900 uppercase tracking-[0.2em] truncate">
              {data.lecture.title}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2 lg:gap-8">
          <button 
            onClick={() => setShowNotes(!showNotes)}
            className={`flex items-center gap-2 px-3 lg:px-4 py-2 rounded-full font-bold text-xs transition-all ${showNotes ? 'bg-primary text-white' : 'text-slate-400 hover:text-slate-900 bg-slate-50'}`}
          >
            <StickyNote size={16} />
            <span className="hidden sm:inline">NOTES</span>
          </button>
          <div className="flex flex-col items-end hidden sm:flex">
            <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Progress</span>
            <span className="text-sm font-mono font-bold text-slate-900">{Math.round(progress)}%</span>
          </div>
          <button 
            onClick={() => { setCurrentIndex(0); setIsStarted(false); }}
            className="w-10 h-10 rounded-full border border-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-900 hover:border-slate-900 transition-all"
          >
            <RotateCcw size={18} />
          </button>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-1 relative overflow-y-auto no-scrollbar scroll-smooth flex">
        <div className={`flex-1 transition-all duration-500 ${showNotes ? 'lg:mr-[400px]' : ''}`}>
          <div className="min-h-full w-full flex items-center justify-center p-6 md:p-12 lg:p-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-5xl"
              >
            {currentSlide.type === 'welcome' && !isStarted && (
              <div className="text-center space-y-8 lg:space-y-12">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="inline-flex items-center gap-3 px-6 py-2 bg-slate-900 text-white rounded-full text-[10px] font-black uppercase tracking-[0.3em]"
                >
                  <Sparkles size={14} />
                  New Session
                </motion.div>
                <h1 className="text-3xl sm:text-6xl lg:text-8xl font-black text-slate-900 tracking-tighter leading-none">
                  <TypewriterText text={currentSlide.content} speed={0.1} />
                </h1>
                <motion.button
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1 }}
                  onClick={handleStart}
                  className="group relative px-12 py-6 bg-primary text-white rounded-full font-black text-xl shadow-2xl shadow-primary/40 hover:scale-105 transition-all overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-3">
                    START LEARNING <ChevronRight size={24} />
                  </span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </motion.button>
              </div>
            )}

            {isStarted && (
              <div className="space-y-12">
                {currentSlide.type === 'intro' && (
                  <div className="space-y-6 lg:space-y-8">
                    <div className="space-y-3 lg:space-y-4">
                      <p className="text-[10px] lg:text-sm font-black text-primary uppercase tracking-[0.3em]">{currentSlide.university}</p>
                      <h1 className="text-2xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tighter leading-tight">
                        <TypewriterText text={currentSlide.title} speed={0.08} />
                      </h1>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6 pt-6 lg:pt-12">
                      {currentSlide.contents.map((item: string, i: number) => (
                        <motion.div 
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.5 + (i * 0.2) }}
                          className="flex items-start gap-3 lg:gap-4 p-6 lg:p-8 rounded-[1.5rem] lg:rounded-[2rem] border border-slate-100 hover:border-slate-900 transition-all group"
                        >
                          <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl lg:rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-slate-900 group-hover:text-white transition-all shrink-0">
                            <span className="text-[10px] lg:text-xs font-black">{i + 1}</span>
                          </div>
                          <p className="text-base lg:text-lg font-bold text-slate-600 group-hover:text-slate-900 transition-all leading-snug">
                            {item}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {currentSlide.type === 'section_header' && (
                  <div className="text-center space-y-4 lg:space-y-8">
                    <span className="text-[10px] lg:text-sm font-black text-primary uppercase tracking-[0.3em] lg:tracking-[0.5em]">Section {currentSlide.id}</span>
                    <h2 className="text-2xl sm:text-5xl lg:text-7xl font-black text-slate-900 tracking-tight lg:tracking-tighter leading-tight">
                      <TypewriterText text={currentSlide.title} speed={0.1} />
                    </h2>
                  </div>
                )}

                {currentSlide.type === 'subsection' && (
                  <div className="space-y-6 lg:space-y-12">
                    <div className="space-y-2 lg:space-y-4">
                      <span className="text-[10px] lg:text-xs font-black text-slate-300 uppercase tracking-widest">Concept {currentSlide.id}</span>
                      <h3 className="text-xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight lg:tracking-tighter leading-tight">
                        <TypewriterText text={currentSlide.title} speed={0.08} />
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 gap-6 lg:gap-8">
                      {(currentSlide.definition || currentSlide.intro || currentSlide.rule || currentSlide.note) && (
                        <div className="p-6 sm:p-8 lg:p-12 rounded-[1.5rem] sm:rounded-[2rem] lg:rounded-[3rem] bg-slate-50 border border-slate-100">
                          <div className="text-lg sm:text-xl lg:text-2xl font-bold text-slate-900 leading-relaxed">
                            <TypewriterText text={currentSlide.definition || currentSlide.intro || currentSlide.rule || currentSlide.note} delay={0.5} speed={0.03} />
                          </div>
                        </div>
                      )}

                      {currentSlide.formal_definition && (
                        <div className="p-6 lg:p-8 rounded-[1.5rem] lg:rounded-[2rem] border-2 border-primary bg-primary/5 space-y-2">
                          <div className="text-[10px] lg:text-sm font-black text-primary uppercase tracking-widest">Formal Definition</div>
                          <div className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 font-mono break-all">{currentSlide.formal_definition}</div>
                        </div>
                      )}

                      {currentSlide.given && (
                        <div className="p-6 lg:p-8 rounded-[1.5rem] lg:rounded-[2rem] border border-slate-100 bg-white space-y-4">
                          <div className="text-[10px] lg:text-sm font-black text-slate-400 uppercase tracking-widest">Given Statements</div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4">
                            {Object.entries(currentSlide.given).map(([key, value]: [string, any], i: number) => (
                              <div key={i} className="flex items-center gap-3 lg:gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                                <span className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-mono font-black shrink-0">{key}</span>
                                <span className="text-base lg:text-lg font-bold text-slate-700">{value}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {currentSlide.find && (
                        <div className="p-6 lg:p-8 rounded-[1.5rem] lg:rounded-[2rem] border border-primary/20 bg-primary/5 space-y-4">
                          <div className="text-[10px] lg:text-sm font-black text-primary uppercase tracking-widest">To Find</div>
                          <div className="flex flex-wrap gap-3 lg:gap-4">
                            {currentSlide.find.map((item: string, i: number) => (
                              <span key={i} className="px-4 lg:px-6 py-2 lg:py-3 rounded-xl bg-white border border-primary/20 text-xl lg:text-2xl font-black text-primary font-mono shadow-sm">{item}</span>
                            ))}
                          </div>
                        </div>
                      )}

                      {currentSlide.rules && (
                        <div className="space-y-4">
                          <div className="text-[10px] lg:text-sm font-black text-slate-400 uppercase tracking-widest">Rules</div>
                          <div className="grid grid-cols-1 gap-3 lg:gap-4">
                            {currentSlide.rules.map((rule: string, i: number) => (
                              <div key={i} className="flex items-center gap-3 lg:gap-4 p-4 lg:p-6 rounded-xl lg:rounded-2xl bg-slate-50 border border-slate-100">
                                <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-slate-900 text-white flex items-center justify-center shrink-0 font-black text-xs lg:text-base">{i + 1}</div>
                                <p className="text-base lg:text-xl font-bold text-slate-900">{rule}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {currentSlide.translations && (
                        <div className="space-y-6">
                          <div className="text-[10px] lg:text-sm font-black text-slate-400 uppercase tracking-widest">Translations</div>
                          <div className="grid grid-cols-1 gap-4">
                            {currentSlide.translations.map((t: any, i: number) => (
                              <motion.div 
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5 + (i * 0.1) }}
                                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 lg:p-8 rounded-[1.5rem] lg:rounded-[2rem] border border-slate-100 bg-white hover:border-primary transition-all group"
                              >
                                <p className="text-lg lg:text-xl font-bold text-slate-900">{t.english}</p>
                                <div className="text-2xl lg:text-3xl font-black text-primary font-mono bg-primary/5 px-4 lg:px-6 py-2 lg:py-3 rounded-xl w-fit">{t.symbolic}</div>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      )}

                      {currentSlide.solution && Array.isArray(currentSlide.solution) && (
                        <div className="space-y-6">
                          <div className="text-[10px] lg:text-sm font-black text-slate-400 uppercase tracking-widest">Solution Steps</div>
                          <div className="grid grid-cols-1 gap-4 lg:gap-6">
                            {currentSlide.solution.map((step: any, i: number) => (
                              <motion.div 
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 + (i * 0.1) }}
                                className="p-6 lg:p-8 rounded-[1.5rem] lg:rounded-[2.5rem] border border-slate-100 bg-white space-y-4 shadow-sm"
                              >
                                <div className="flex items-center gap-3 lg:gap-4">
                                  <div className="flex flex-col items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary text-white shrink-0 shadow-lg shadow-primary/20">
                                    <span className="text-[7px] sm:text-[9px] font-black uppercase leading-none">Step</span>
                                    <span className="text-xs sm:text-base font-black leading-none">{i + 1}</span>
                                  </div>
                                  <div className="text-xl lg:text-2xl font-black text-primary font-mono break-all">{step.expression}</div>
                                </div>
                                <p className="text-lg lg:text-xl font-bold text-slate-900">{step.english}</p>
                                <div className="p-3 lg:p-4 rounded-xl bg-slate-50 border border-slate-100 text-[10px] lg:text-sm font-black text-slate-500 uppercase tracking-widest">
                                  Truth Value: <span className="text-primary">{step.truth_value}</span>
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      )}

                      {currentSlide.key_difference && (
                        <div className="p-6 lg:p-8 rounded-[1.5rem] lg:rounded-[2rem] border-2 border-amber-200 bg-amber-50 space-y-4">
                          <div className="flex items-center gap-3 text-amber-600">
                            <Info size={20} className="lg:size-24" />
                            <span className="text-[10px] lg:text-sm font-black uppercase tracking-widest">Key Difference</span>
                          </div>
                          <p className="text-lg lg:text-xl font-bold text-amber-900 leading-relaxed">{currentSlide.key_difference}</p>
                        </div>
                      )}

                      {currentSlide.laws && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
                          {currentSlide.laws.map((law: any, i: number) => (
                            <motion.div 
                              key={i}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.5 + (i * 0.1) }}
                              className="p-6 lg:p-8 rounded-[1.5rem] lg:rounded-[2rem] border border-slate-100 bg-white hover:border-primary transition-all group"
                            >
                              <div className="text-[10px] lg:text-sm font-black text-slate-400 uppercase tracking-widest mb-2">{law.name}</div>
                              <div className="text-xl lg:text-2xl font-black text-primary font-mono">{law.expression}</div>
                            </motion.div>
                          ))}
                        </div>
                      )}

                      {currentSlide.cases && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                          {currentSlide.cases.map((c: any, i: number) => (
                            <motion.div 
                              key={i}
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.5 + (i * 0.1) }}
                              className="p-6 lg:p-8 rounded-[1.5rem] lg:rounded-[2rem] bg-slate-900 text-white text-center space-y-2"
                            >
                              <div className="text-[10px] font-black text-primary uppercase tracking-widest">{c.variables} Variable{c.variables > 1 ? 's' : ''}</div>
                              <div className="text-2xl lg:text-4xl font-black">{c.rows} Rows</div>
                              <div className="text-[10px] font-mono text-slate-400">{c.calculation}</div>
                            </motion.div>
                          ))}
                        </div>
                      )}

                      {currentSlide.represented_by && (
                        <div className="flex items-center gap-4 p-4 lg:p-6 rounded-xl lg:rounded-2xl border border-slate-100 bg-white">
                          <span className="text-[10px] lg:text-sm font-black text-slate-400 uppercase tracking-widest">Represented by:</span>
                          <span className="text-2xl lg:text-3xl font-black text-primary font-mono">{currentSlide.represented_by}</span>
                        </div>
                      )}

                      {currentSlide.classic_example_statement && (
                        <div className="p-6 lg:p-8 rounded-[1.5rem] lg:rounded-[2rem] border border-slate-100 bg-white space-y-4">
                          <div className="text-[10px] lg:text-sm font-black text-slate-400 uppercase tracking-widest">Classic Example</div>
                          <p className="text-lg lg:text-xl font-bold text-slate-900">{currentSlide.classic_example_statement}</p>
                          {currentSlide.classic_example_expression && (
                            <div className="text-3xl lg:text-4xl font-black text-primary font-mono mt-4">{currentSlide.classic_example_expression}</div>
                          )}
                        </div>
                      )}

                      {currentSlide.notation && (
                        <div className="p-6 lg:p-8 rounded-[1.5rem] lg:rounded-[2rem] border border-primary/20 bg-primary/5 flex flex-col gap-2">
                          <div className="text-[10px] lg:text-sm font-black text-primary uppercase tracking-widest">Notation</div>
                          <div className="text-3xl lg:text-4xl font-black text-slate-900 font-mono">{currentSlide.notation}</div>
                          {currentSlide.notation_meaning && (
                            <div className="text-base lg:text-lg font-bold text-slate-500 italic">{currentSlide.notation_meaning}</div>
                          )}
                        </div>
                      )}

                      {currentSlide.key_point && (
                        <div className="flex gap-4 lg:gap-6 p-6 lg:p-8 rounded-[1.5rem] lg:rounded-[2rem] border border-indigo-100 bg-indigo-50/30">
                          <Sparkles size={24} className="text-indigo-500 shrink-0 lg:size-32" />
                          <div className="text-lg lg:text-xl font-medium text-indigo-900/80 leading-relaxed">
                            <TypewriterText text={currentSlide.key_point} delay={1} speed={0.03} />
                          </div>
                        </div>
                      )}

                      {currentSlide.analogy && (
                        <div className="flex gap-4 lg:gap-6 p-6 lg:p-8 rounded-[1.5rem] lg:rounded-[2rem] border border-amber-100 bg-amber-50/30">
                          <Info size={24} className="text-amber-500 shrink-0 lg:size-32" />
                          <div className="text-lg lg:text-xl font-medium text-amber-900/80 italic leading-relaxed">
                            <TypewriterText text={`Analogy: ${currentSlide.analogy}`} delay={1} speed={0.03} />
                          </div>
                        </div>
                      )}

                      {currentSlide.connectives && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
                          {currentSlide.connectives.map((conn: any, i: number) => (
                            <motion.div 
                              key={i}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.5 + (i * 0.1) }}
                              className="p-6 lg:p-8 rounded-[1.5rem] lg:rounded-[2rem] border border-slate-100 hover:border-primary transition-all group"
                            >
                              <div className="flex items-center justify-between mb-4">
                                <span className="text-[10px] lg:text-sm font-black text-slate-400 uppercase tracking-widest">{conn.name}</span>
                                <span className="text-3xl lg:text-4xl font-black text-primary">{conn.symbol}</span>
                              </div>
                              <p className="text-lg lg:text-xl font-bold text-slate-900">{conn.word}</p>
                              <p className="text-xs lg:text-sm text-slate-500 mt-2">{conn.meaning}</p>
                            </motion.div>
                          ))}
                        </div>
                      )}

                      {currentSlide.truth_table && (
                        <div className="space-y-4">
                          {currentSlide.truth_table.title && (
                            <h4 className="text-lg lg:text-xl font-black text-slate-900 uppercase tracking-widest">{currentSlide.truth_table.title}</h4>
                          )}
                          <div className="rounded-[1.5rem] lg:rounded-[3rem] border border-slate-100 overflow-hidden shadow-2xl shadow-slate-200/50">
                            <div className="overflow-x-auto no-scrollbar">
                              <table className="w-full text-left border-collapse min-w-[500px]">
                                <thead className="bg-slate-900 text-white font-mono text-[10px] uppercase tracking-[0.2em]">
                                  <tr>
                                    {currentSlide.truth_table.headers.map((h: string, i: number) => (
                                      <th key={i} className="px-6 lg:px-10 py-4 lg:py-6 font-black">{h}</th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 font-mono text-base lg:text-lg">
                                  {currentSlide.truth_table.rows.map((row: string[], i: number) => (
                                    <motion.tr 
                                      key={i}
                                      initial={{ opacity: 0 }}
                                      animate={{ opacity: 1 }}
                                      transition={{ delay: 0.5 + (i * 0.1) }}
                                      className="hover:bg-slate-50 transition-colors"
                                    >
                                      {row.map((cell: string, j: number) => (
                                        <td key={j} className={`px-6 lg:px-10 py-4 lg:py-6 ${cell === 'T' ? 'text-green-600 font-black' : cell === 'F' ? 'text-red-600 font-black' : 'text-slate-900 font-bold'}`}>
                                          {cell}
                                        </td>
                                      ))}
                                    </motion.tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                          {currentSlide.truth_table.conclusion && (
                            <div className="p-4 lg:p-6 rounded-[1rem] lg:rounded-[2rem] bg-slate-900 text-white font-bold text-sm lg:text-base">
                              {currentSlide.truth_table.conclusion}
                            </div>
                          )}
                        </div>
                      )}

                      {currentSlide.example && !Array.isArray(currentSlide.example) && (
                        <div className="space-y-6">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl lg:rounded-2xl bg-primary text-white flex items-center justify-center shrink-0">
                              <BookOpen size={20} className="lg:size-24" />
                            </div>
                            <h4 className="text-xl lg:text-2xl font-black text-slate-900 uppercase tracking-widest">{currentSlide.example.title || 'Example'}</h4>
                          </div>
                          <div className="p-6 lg:p-10 rounded-[1.5rem] lg:rounded-[3rem] border-2 border-slate-900 bg-white space-y-6">
                            <p className="text-lg lg:text-2xl font-bold text-slate-900">{currentSlide.example.problem}</p>
                            {currentSlide.example.solution && (
                              <div className="space-y-4 pt-6 border-t border-slate-100">
                                {Object.entries(currentSlide.example.solution).map(([key, value]: [string, any], i: number) => (
                                  <motion.div 
                                    key={key}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.5 + (i * 0.1) }}
                                    className={`flex items-start gap-3 lg:gap-4 ${key === 'conclusion' ? 'p-4 lg:p-6 bg-green-50 rounded-xl lg:rounded-2xl border border-green-100' : ''}`}
                                  >
                                    <div className={`w-6 h-6 lg:w-8 lg:h-8 rounded-full flex items-center justify-center shrink-0 text-[10px] lg:text-xs font-black ${key === 'conclusion' ? 'bg-green-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
                                      {key === 'conclusion' ? '✓' : i + 1}
                                    </div>
                                    <p className={`text-base lg:text-lg ${key === 'conclusion' ? 'font-black text-green-900' : 'font-bold text-slate-600'}`}>{value}</p>
                                  </motion.div>
                                ))}
                              </div>
                            )}
                            {currentSlide.example.truth_table && (
                               <div className="space-y-4">
                               <div className="rounded-[1rem] lg:rounded-[2rem] border border-slate-100 overflow-x-auto no-scrollbar">
                                 <table className="w-full text-left border-collapse min-w-[400px]">
                                   <thead className="bg-slate-50 text-slate-400 font-mono text-[10px] uppercase tracking-[0.2em]">
                                     <tr>
                                       {currentSlide.example.truth_table.headers.map((h: string, i: number) => (
                                         <th key={i} className="px-4 lg:px-6 py-3 lg:py-4 font-black">{h}</th>
                                       ))}
                                     </tr>
                                   </thead>
                                   <tbody className="divide-y divide-slate-100 font-mono text-xs lg:text-sm">
                                     {currentSlide.example.truth_table.rows.map((row: string[], i: number) => (
                                       <tr key={i} className="hover:bg-slate-50 transition-colors">
                                         {row.map((cell: string, j: number) => (
                                           <td key={j} className={`px-4 lg:px-6 py-3 lg:py-4 ${cell === 'T' ? 'text-green-600 font-black' : cell === 'F' ? 'text-red-600 font-black' : 'text-slate-900 font-bold'}`}>
                                             {cell}
                                           </td>
                                         ))}
                                       </tr>
                                     ))}
                                   </tbody>
                                 </table>
                               </div>
                               {currentSlide.example.truth_table.conclusion && (
                                 <div className="p-4 lg:p-6 rounded-xl lg:rounded-2xl bg-slate-900 text-white text-xs lg:text-sm font-bold">
                                   {currentSlide.example.truth_table.conclusion}
                                 </div>
                               )}
                             </div>
                            )}
                          </div>
                        </div>
                      )}

                      {currentSlide.satisfiability_by_type && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                          {currentSlide.satisfiability_by_type.map((item: any, i: number) => (
                            <motion.div 
                              key={i}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.5 + (i * 0.1) }}
                              className={`p-6 lg:p-8 rounded-[1.5rem] lg:rounded-[2.5rem] border-2 transition-all ${item.satisfiable ? 'border-green-100 bg-green-50/30' : 'border-red-100 bg-red-50/30'}`}
                            >
                              <div className="flex items-center justify-between mb-4">
                                <span className="text-[10px] lg:text-sm font-black text-slate-400 uppercase tracking-widest">{item.type}</span>
                                <div className={`w-8 h-8 lg:w-10 lg:h-10 rounded-full flex items-center justify-center shrink-0 ${item.satisfiable ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}`}>
                                  {item.satisfiable ? <CheckCircle2 size={14} className="lg:size-16" /> : <X size={14} className="lg:size-16" />}
                                </div>
                              </div>
                              <p className="text-lg lg:text-xl font-black text-slate-900 mb-2">{item.satisfiable ? 'Satisfiable' : 'Unsatisfiable'}</p>
                              <p className="text-xs lg:text-sm text-slate-500 leading-relaxed">{item.reason}</p>
                            </motion.div>
                          ))}
                        </div>
                      )}

                      {currentSlide.summary_table && (
                        <div className="rounded-[1.5rem] lg:rounded-[3rem] border border-slate-100 overflow-hidden shadow-2xl">
                          <div className="overflow-x-auto no-scrollbar">
                            <table className="w-full text-left border-collapse min-w-[600px]">
                              <thead className="bg-slate-900 text-white font-mono text-[10px] uppercase tracking-[0.2em]">
                                <tr>
                                  <th className="px-6 lg:px-10 py-4 lg:py-6 font-black">Type</th>
                                  <th className="px-6 lg:px-10 py-4 lg:py-6 font-black">Definition</th>
                                  <th className="px-6 lg:px-10 py-4 lg:py-6 font-black">Symbol</th>
                                  <th className="px-6 lg:px-10 py-4 lg:py-6 font-black">Example</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-100 text-sm lg:text-base">
                                {currentSlide.summary_table.map((row: any, i: number) => (
                                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 lg:px-10 py-4 lg:py-6 font-black text-slate-900">{row.type}</td>
                                    <td className="px-6 lg:px-10 py-4 lg:py-6 text-slate-600 font-bold">{row.definition}</td>
                                    <td className="px-6 lg:px-10 py-4 lg:py-6 font-mono font-black text-primary">{row.symbol}</td>
                                    <td className="px-6 lg:px-10 py-4 lg:py-6 font-mono font-bold text-slate-900">{row.example_expression}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {currentSlide.type === 'exercise' && (
                  <div className="space-y-8 lg:space-y-12">
                    <div className="flex items-end justify-between">
                      <div className="space-y-3 lg:space-y-4">
                        <span className="text-[10px] lg:text-xs font-black text-primary uppercase tracking-[0.3em]">Challenge</span>
                        <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tighter leading-tight">
                          <TypewriterText text={`Evaluate: ${currentSlide.expression}`} speed={0.08} />
                        </h3>
                      </div>
                    </div>

                    <div className="rounded-[1.5rem] lg:rounded-[3rem] border-2 lg:border-4 border-slate-900 overflow-hidden shadow-2xl">
                      <div className="overflow-x-auto no-scrollbar">
                        <table className="w-full text-left border-collapse min-w-[500px]">
                          <thead className="bg-slate-900 text-white font-mono text-[10px] uppercase tracking-[0.2em]">
                            <tr>
                              {currentSlide.truth_table.headers.map((h: string, i: number) => (
                                <th key={i} className="px-6 lg:px-10 py-4 lg:py-6 font-black">{h}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 font-mono text-base lg:text-lg bg-white">
                            {currentSlide.truth_table.rows.map((row: string[], i: number) => (
                              <motion.tr 
                                key={i}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5 + (i * 0.1) }}
                                className="hover:bg-slate-50 transition-colors"
                              >
                                {row.map((cell: string, j: number) => (
                                  <td key={j} className={`px-6 lg:px-10 py-4 lg:py-6 ${cell === 'T' ? 'text-green-600 font-black' : cell === 'F' ? 'text-red-600 font-black' : 'text-slate-900 font-bold'}`}>
                                    {cell}
                                  </td>
                                ))}
                              </motion.tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                    
                    {currentSlide.conclusion && (
                      <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.5 }}
                        className="p-6 lg:p-8 rounded-[1.5rem] lg:rounded-[2rem] bg-slate-900 text-white"
                      >
                        <p className="text-base sm:text-lg lg:text-xl font-bold leading-relaxed">
                          <span className="text-primary mr-2">Conclusion:</span> {currentSlide.conclusion}
                        </p>
                      </motion.div>
                    )}
                  </div>
                )}

                {currentSlide.type === 'summary' && (
                  <div className="space-y-8 lg:space-y-12">
                    <div className="text-center space-y-4">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 lg:w-24 lg:h-24 bg-green-100 text-green-600 rounded-xl sm:rounded-[1.5rem] lg:rounded-[2.5rem] flex items-center justify-center mx-auto mb-4 lg:mb-8">
                        <CheckCircle2 size={24} className="sm:size-32 lg:size-48" />
                      </div>
                      <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tighter leading-tight">Lecture Complete</h2>
                      <p className="text-base sm:text-lg lg:text-xl font-bold text-slate-400">You've mastered {data.lecture.title}</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
                      {currentSlide.takeaways.map((takeaway: string, i: number) => (
                        <motion.div 
                          key={i}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.5 + (i * 0.1) }}
                          className="p-5 lg:p-8 rounded-[1.5rem] lg:rounded-[2.5rem] border border-slate-100 bg-white shadow-lg shadow-slate-100/50 flex gap-4 lg:gap-6"
                        >
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-green-50 text-green-600 flex items-center justify-center shrink-0">
                        <CheckCircle2 size={14} className="sm:size-16 lg:size-20" />
                      </div>
                          <p className="text-sm sm:text-base lg:text-lg font-bold text-slate-700 leading-snug">{takeaway}</p>
                        </motion.div>
                      ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                      <motion.button 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.5 }}
                        onClick={handleTakeQuiz}
                        disabled={isLoadingQuiz}
                        className="flex-1 py-5 lg:py-8 bg-primary text-white rounded-[1.5rem] lg:rounded-[2.5rem] font-black text-lg sm:text-xl lg:text-2xl hover:bg-primary-dark transition-all shadow-2xl shadow-primary/30 flex items-center justify-center gap-3 lg:gap-4"
                      >
                        {isLoadingQuiz ? (
                          <div className="flex flex-col items-center gap-2">
                            <Loader2 size={20} className="animate-spin lg:size-32" />
                            <span className="text-[10px] lg:text-sm font-black tracking-widest">GROQ SPEED MODE ACTIVE...</span>
                          </div>
                        ) : (
                          <>
                            <BrainCircuit size={20} className="lg:size-32" />
                            TAKE AI QUIZ
                          </>
                        )}
                      </motion.button>
                      <motion.button 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.7 }}
                        onClick={() => {
                          setIsFinished(true);
                          if (onComplete) onComplete();
                          onClose();
                        }}
                        className="flex-1 py-5 lg:py-8 bg-slate-900 text-white rounded-[1.5rem] lg:rounded-[2.5rem] font-black text-lg sm:text-xl lg:text-2xl hover:bg-black transition-all shadow-2xl"
                      >
                        FINISH SESSION
                      </motion.button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
        </div>
        </div>

        {/* Notes Sidebar */}
        <AnimatePresence>
          {showNotes && (
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 lg:top-20 right-0 bottom-0 w-full sm:w-[400px] bg-white border-l border-slate-100 shadow-2xl z-[60] flex flex-col"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <StickyNote size={18} />
                  </div>
                  <h3 className="font-black text-xs uppercase tracking-widest text-slate-900">Lecture Notes</h3>
                </div>
                <button 
                  onClick={() => setShowNotes(false)}
                  className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-400"
                >
                  <X size={18} />
                </button>
              </div>
              
              <div className="flex-1 p-6">
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Type your notes here... These will be available for the AI to help you later."
                  className="w-full h-full resize-none border-none focus:ring-0 text-slate-600 font-medium leading-relaxed placeholder:text-slate-300"
                />
              </div>

              <div className="p-6 border-t border-slate-100 bg-slate-50/50">
                <button
                  onClick={handleSaveNotes}
                  disabled={isSavingNotes}
                  className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-black transition-all disabled:opacity-50"
                >
                  {isSavingNotes ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    <Save size={18} />
                  )}
                  {isSavingNotes ? 'SAVING...' : 'SAVE NOTES'}
                </button>
                <p className="text-[10px] text-slate-400 text-center mt-4 font-bold uppercase tracking-widest">
                  Notes are stored securely in your profile
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Controls */}
      {isStarted && (
        <footer className="h-24 lg:h-32 flex items-center justify-center px-4 lg:px-12 shrink-0 z-10 bg-white border-t border-slate-100">
          <div className="flex items-center gap-4 lg:gap-6 w-full max-w-xl">
            <button 
              onClick={handlePrev}
              disabled={currentIndex <= 1}
              className={`w-12 h-12 sm:w-14 sm:h-14 lg:w-20 lg:h-20 rounded-full flex items-center justify-center transition-all border-2 ${
                currentIndex <= 1 
                  ? 'border-slate-50 text-slate-200 cursor-not-allowed' 
                  : 'border-slate-100 text-slate-400 hover:border-slate-900 hover:text-slate-900'
              }`}
            >
              <ChevronLeft size={20} className="lg:size-32" />
            </button>
            
            <div className="flex-1 h-12 sm:h-14 lg:h-20 bg-slate-50 rounded-full p-1.5 lg:p-2 flex items-center">
              <div className="flex-1 px-4 lg:px-8">
                <div className="h-1 w-full bg-slate-200 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-slate-900"
                    animate={{ width: `${progress}%` }}
                  />
                </div>
              </div>
              <button 
                onClick={handleNext}
                disabled={currentIndex === slides.length - 1}
                className={`h-9 sm:h-10 lg:h-16 px-5 sm:px-6 lg:px-10 rounded-full font-black text-[10px] lg:text-sm uppercase tracking-widest transition-all ${
                  currentIndex === slides.length - 1
                    ? 'bg-slate-100 text-slate-300 cursor-not-allowed' 
                    : 'bg-slate-900 text-white hover:scale-105 shadow-xl shadow-slate-900/20'
                }`}
              >
                {currentIndex === slides.length - 1 ? 'End' : 'Continue'}
              </button>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
