import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  ChevronRight, 
  ChevronLeft, 
  HelpCircle, 
  Table as TableIcon,
  RotateCcw,
  Trophy,
  Loader2
} from 'lucide-react';
import { QuizData, MCQ, TruthTableTask } from '../../services/QuizService';

interface QuizViewProps {
  quizData: QuizData;
  onComplete: (score: number) => void;
  onRestart: () => void;
}

export default function QuizView({ quizData, onComplete, onRestart }: QuizViewProps) {
  const [currentStep, setCurrentStep] = useState<'mcqs' | 'truthTable' | 'result'>('mcqs');
  const [currentMcqIndex, setCurrentMcqIndex] = useState(0);
  const [mcqAnswers, setMcqAnswers] = useState<number[]>([]);
  const [truthTableAnswers, setTruthTableAnswers] = useState<string[][]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  // Initialize truth table answers with empty strings
  useEffect(() => {
    if (quizData.truthTableTask) {
      const initialRows = quizData.truthTableTask.expectedTable.rows.map(row => 
        row.map((_, i) => i < quizData.truthTableTask.variables.length ? row[i] : "")
      );
      setTruthTableAnswers(initialRows);
    }
  }, [quizData]);

  const handleMcqSelect = (optionIndex: number) => {
    const newAnswers = [...mcqAnswers];
    newAnswers[currentMcqIndex] = optionIndex;
    setMcqAnswers(newAnswers);
  };

  const handleTruthTableCellChange = (rowIdx: number, colIdx: number, value: string) => {
    const newAnswers = [...truthTableAnswers];
    newAnswers[rowIdx][colIdx] = value.toUpperCase();
    setTruthTableAnswers(newAnswers);
  };

  const calculateScore = () => {
    let mcqScore = 0;
    mcqAnswers.forEach((answer, index) => {
      if (answer === quizData.mcqs[index].correctAnswer) {
        mcqScore++;
      }
    });

    let truthTableScore = 0;
    let totalCells = 0;
    const { variables, expectedTable } = quizData.truthTableTask;
    
    truthTableAnswers.forEach((row, rIdx) => {
      row.forEach((cell, cIdx) => {
        if (cIdx >= variables.length) {
          totalCells++;
          if (cell === expectedTable.rows[rIdx][cIdx]) {
            truthTableScore++;
          }
        }
      });
    });

    const finalScore = Math.round((mcqScore / quizData.mcqs.length) * 80 + (truthTableScore / totalCells) * 20);
    setScore(finalScore);
    setIsSubmitted(true);
    setCurrentStep('result');
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      <AnimatePresence mode="wait">
        {currentStep === 'mcqs' && (
          <motion.div
            key="mcqs"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Part 1: Multiple Choice</span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tighter">Question {currentMcqIndex + 1} of {quizData.mcqs.length}</h2>
              </div>
              <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full border-2 sm:border-4 border-slate-100 border-t-primary flex items-center justify-center text-[10px] sm:text-xs font-black text-primary shrink-0">
                {currentMcqIndex + 1}/{quizData.mcqs.length}
              </div>
            </div>

            <div className="bg-white p-6 sm:p-10 rounded-[2rem] sm:rounded-[3rem] border border-slate-100 shadow-xl space-y-6 sm:space-y-8">
              <p className="text-xl sm:text-2xl font-bold text-slate-900 leading-tight">
                {quizData.mcqs[currentMcqIndex].question}
              </p>

              <div className="grid grid-cols-1 gap-3 sm:gap-4">
                {quizData.mcqs[currentMcqIndex].options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleMcqSelect(idx)}
                    className={`p-4 sm:p-6 rounded-xl sm:rounded-2xl border-2 text-left transition-all flex items-center justify-between group ${
                      mcqAnswers[currentMcqIndex] === idx
                        ? 'border-primary bg-primary/5 text-primary'
                        : 'border-slate-100 hover:border-slate-300 text-slate-600'
                    }`}
                  >
                    <span className="font-bold text-sm sm:text-base">{option}</span>
                    <div className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 flex items-center justify-center transition-all shrink-0 ml-2 ${
                      mcqAnswers[currentMcqIndex] === idx
                        ? 'border-primary bg-primary text-white'
                        : 'border-slate-200 group-hover:border-slate-400'
                    }`}>
                      {mcqAnswers[currentMcqIndex] === idx && <CheckCircle2 size={12} className="sm:size-14" />}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-4">
              <button
                onClick={() => setCurrentMcqIndex(prev => Math.max(0, prev - 1))}
                disabled={currentMcqIndex === 0}
                className="px-4 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-black text-[10px] sm:text-sm uppercase tracking-widest text-slate-400 hover:text-slate-900 disabled:opacity-30 transition-all"
              >
                Previous
              </button>
              {currentMcqIndex < quizData.mcqs.length - 1 ? (
                <button
                  onClick={() => setCurrentMcqIndex(prev => prev + 1)}
                  disabled={mcqAnswers[currentMcqIndex] === undefined}
                  className="px-6 sm:px-10 py-3 sm:py-4 bg-slate-900 text-white rounded-xl sm:rounded-2xl font-black text-[10px] sm:text-sm uppercase tracking-widest hover:scale-105 disabled:opacity-30 transition-all shadow-xl shadow-slate-900/20"
                >
                  Next
                </button>
              ) : (
                <button
                  onClick={() => setCurrentStep('truthTable')}
                  disabled={mcqAnswers[currentMcqIndex] === undefined}
                  className="px-6 sm:px-10 py-3 sm:py-4 bg-primary text-white rounded-xl sm:rounded-2xl font-black text-[10px] sm:text-sm uppercase tracking-widest hover:scale-105 disabled:opacity-30 transition-all shadow-xl shadow-primary/20"
                >
                  Truth Table
                </button>
              )}
            </div>
          </motion.div>
        )}

        {currentStep === 'truthTable' && (
          <motion.div
            key="truthTable"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <div className="space-y-1">
              <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Part 2: Truth Table Construction</span>
              <h2 className="text-xl sm:text-3xl font-black text-slate-900 tracking-tighter leading-tight">Complete the table for: {quizData.truthTableTask.expression}</h2>
            </div>

            <div className="bg-white p-4 sm:p-10 rounded-[2rem] sm:rounded-[3rem] border border-slate-100 shadow-xl overflow-hidden">
              <div className="overflow-x-auto no-scrollbar -mx-4 sm:mx-0">
                <div className="min-w-full inline-block align-middle">
                  <table className="min-w-full text-left border-collapse">
                    <thead className="bg-slate-900 text-white font-mono text-[10px] uppercase tracking-[0.2em]">
                      <tr>
                        {quizData.truthTableTask.expectedTable.headers.map((h, i) => (
                          <th key={i} className="px-4 sm:px-8 py-4 sm:py-6 font-black whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-mono text-sm sm:text-lg">
                      {truthTableAnswers.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-slate-50 transition-colors">
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="px-4 sm:px-8 py-3 sm:py-4">
                              {cIdx < quizData.truthTableTask.variables.length ? (
                                <span className="font-black text-slate-400">{cell}</span>
                              ) : (
                                <input
                                  type="text"
                                  maxLength={1}
                                  value={cell}
                                  onChange={(e) => handleTruthTableCellChange(rIdx, cIdx, e.target.value)}
                                  placeholder="?"
                                  className="w-10 h-10 sm:w-12 sm:h-12 bg-slate-50 border-2 border-slate-100 rounded-lg sm:rounded-xl text-center font-black text-primary focus:border-primary focus:outline-none transition-all uppercase"
                                />
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4">
              <button
                onClick={() => setCurrentStep('mcqs')}
                className="px-4 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-black text-[10px] sm:text-sm uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-all"
              >
                Back
              </button>
              <button
                onClick={calculateScore}
                className="px-8 sm:px-12 py-4 sm:py-5 bg-primary text-white rounded-xl sm:rounded-2xl font-black text-sm sm:text-lg uppercase tracking-widest hover:scale-105 transition-all shadow-2xl shadow-primary/30"
              >
                Submit
              </button>
            </div>
          </motion.div>
        )}

        {currentStep === 'result' && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-12 py-12"
          >
            <div className="relative inline-block">
              <motion.div
                initial={{ rotate: -20, scale: 0 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ type: 'spring', damping: 10 }}
                className="w-32 h-32 bg-amber-100 text-amber-600 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 shadow-xl shadow-amber-100/50"
              >
                <Trophy size={64} />
              </motion.div>
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-black animate-bounce">
                {score}%
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-4xl sm:text-6xl font-black text-slate-900 tracking-tighter">
                {score >= 80 ? 'Excellent Work!' : score >= 50 ? 'Good Effort!' : 'Keep Practicing!'}
              </h2>
              <p className="text-lg sm:text-xl font-bold text-slate-400 max-w-md mx-auto leading-relaxed px-4">
                You've completed the quiz for this lecture. Your performance shows a solid understanding of the material.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 max-w-2xl mx-auto px-4">
              <div className="p-6 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] bg-slate-50 border border-slate-100 text-left">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">MCQ Accuracy</span>
                <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">
                  {mcqAnswers.filter((a, i) => a === quizData.mcqs[i].correctAnswer).length} / {quizData.mcqs.length}
                </p>
              </div>
              <div className="p-6 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] bg-slate-50 border border-slate-100 text-left">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Table Accuracy</span>
                <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">
                  {score >= 80 ? 'High' : score >= 50 ? 'Medium' : 'Low'}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4">
              <button
                onClick={onRestart}
                className="w-full sm:w-auto px-10 sm:px-12 py-4 sm:py-6 bg-slate-900 text-white rounded-full font-black text-base sm:text-lg hover:scale-105 transition-all shadow-xl"
              >
                Retake Quiz
              </button>
              <button
                onClick={() => onComplete(score)}
                className="w-full sm:w-auto px-10 sm:px-12 py-4 sm:py-6 bg-primary text-white rounded-full font-black text-base sm:text-lg hover:scale-105 transition-all shadow-xl shadow-primary/20"
              >
                Dashboard
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
