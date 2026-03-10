import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, CheckCircle2, List, Table as TableIcon, Info, HelpCircle } from 'lucide-react';

interface Subsection {
  id: string;
  title: string;
  definition?: string;
  analogy?: string;
  examples?: any[];
  key_point?: string;
  connectives?: any[];
  given?: any;
  find?: string[];
  solution?: any[];
  translations?: any[];
  note?: string;
  rules?: string[];
  truth_table?: {
    headers: string[];
    rows: string[][];
  };
  formal_definition?: string;
  key_difference?: string;
}

interface Section {
  id: number;
  title: string;
  subsections?: Subsection[];
  exercises?: any[];
}

interface LectureData {
  course: string;
  university: string;
  semester: string;
  credit_hours: string;
  lecture: {
    number: number;
    title: string;
    contents: string[];
  };
  sections: Section[];
  summary: {
    key_takeaways: string[];
  };
}

export default function LectureContent({ data }: { data: LectureData }) {
  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-20">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm"
      >
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded-full uppercase tracking-wider">
            {data.university}
          </span>
          <span className="px-3 py-1 bg-slate-100 text-slate-500 text-[10px] font-bold rounded-full uppercase tracking-wider">
            {data.semester}
          </span>
          <span className="px-3 py-1 bg-slate-100 text-slate-500 text-[10px] font-bold rounded-full uppercase tracking-wider">
            Credits: {data.credit_hours}
          </span>
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-4">
          Lecture {data.lecture.number}: {data.lecture.title}
        </h1>
        <div className="space-y-2">
          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <List size={14} /> What we'll cover:
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {data.lecture.contents.map((item, i) => (
              <li key={i} className="text-sm text-slate-600 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      {/* Sections */}
      {data.sections.map((section, sIdx) => (
        <motion.section 
          key={section.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: sIdx * 0.1 }}
          className="space-y-8"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-2xl bg-primary text-white flex items-center justify-center font-bold shadow-lg shadow-primary/20">
              {section.id}
            </div>
            <h2 className="text-2xl font-bold text-slate-900">{section.title}</h2>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {section.subsections?.map((sub, subIdx) => (
              <div key={sub.id} className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                    <span className="text-primary/40 text-sm font-mono">{sub.id}</span>
                    {sub.title}
                  </h3>
                </div>

                {sub.definition && (
                  <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
                    <p className="text-sm text-blue-900 leading-relaxed">
                      <span className="font-bold">Definition:</span> {sub.definition}
                    </p>
                  </div>
                )}

                {sub.analogy && (
                  <div className="flex gap-3 p-4 bg-amber-50 rounded-2xl border border-amber-100">
                    <Info size={18} className="text-amber-600 shrink-0 mt-0.5" />
                    <p className="text-sm text-amber-900 italic">
                      <span className="font-bold not-italic">Analogy:</span> {sub.analogy}
                    </p>
                  </div>
                )}

                {sub.key_point && (
                  <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                    <p className="text-sm text-emerald-900">
                      <span className="font-bold">Key Point:</span> {sub.key_point}
                    </p>
                  </div>
                )}

                {sub.connectives && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    {sub.connectives.map((conn, i) => (
                      <div key={i} className="p-4 rounded-2xl border border-slate-100 bg-slate-50 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-slate-900">{conn.name} ({conn.word})</span>
                          <span className="text-lg font-bold text-primary">{conn.symbol}</span>
                        </div>
                        <p className="text-xs text-slate-500">{conn.meaning}</p>
                      </div>
                    ))}
                  </div>
                )}

                {sub.examples && !sub.solution && (
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Examples:</p>
                    <div className="space-y-2">
                      {sub.examples.map((ex, i) => (
                        <div key={i} className="text-sm text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100">
                          {typeof ex === 'string' ? ex : JSON.stringify(ex)}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {sub.given && (
                  <div className="p-4 bg-slate-900 rounded-2xl text-white space-y-2 font-mono text-xs">
                    <p className="text-primary font-bold">GIVEN:</p>
                    {Object.entries(sub.given).map(([key, val]) => (
                      <p key={key}>{key}: "{val as string}"</p>
                    ))}
                  </div>
                )}

                {sub.translations && (
                  <div className="space-y-3">
                    {sub.translations.map((t, i) => (
                      <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                        <span className="text-sm text-slate-700">{t.english || t.symbolic}</span>
                        <span className="text-sm font-bold text-primary font-mono">{t.symbolic || t.english}</span>
                      </div>
                    ))}
                  </div>
                )}

                {sub.solution && (
                  <div className="space-y-4">
                    {sub.solution.map((sol, i) => (
                      <div key={i} className="p-4 rounded-2xl border border-slate-100 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-primary font-mono">{sol.expression}</span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${sol.truth_value.includes('TRUE') ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                            {sol.truth_value}
                          </span>
                        </div>
                        <p className="text-sm text-slate-600 italic">"{sol.english}"</p>
                      </div>
                    ))}
                  </div>
                )}

                {sub.rules && (
                  <ul className="space-y-2">
                    {sub.rules.map((rule, i) => (
                      <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                        <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                        {rule}
                      </li>
                    ))}
                  </ul>
                )}

                {sub.truth_table && (
                  <div className="overflow-hidden rounded-2xl border border-slate-100">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-50 text-slate-500 font-mono text-xs">
                        <tr>
                          {sub.truth_table.headers.map((h, i) => (
                            <th key={i} className="px-4 py-3 font-bold">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-mono">
                        {sub.truth_table.rows.map((row, i) => (
                          <tr key={i} className="hover:bg-slate-50 transition-colors">
                            {row.map((cell, j) => (
                              <td key={j} className={`px-4 py-3 ${cell === 'T' ? 'text-green-600 font-bold' : cell === 'F' ? 'text-red-600 font-bold' : 'text-slate-700'}`}>
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {sub.formal_definition && (
                  <div className="p-4 bg-primary/5 rounded-2xl border border-primary/10">
                    <p className="text-sm text-primary">
                      <span className="font-bold">Formal Definition:</span> <code className="font-mono bg-white px-2 py-0.5 rounded border border-primary/20">{sub.formal_definition}</code>
                    </p>
                  </div>
                )}

                {sub.key_difference && (
                  <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                    <p className="text-sm text-indigo-900">
                      <span className="font-bold">Key Difference:</span> {sub.key_difference}
                    </p>
                  </div>
                )}
              </div>
            ))}

            {section.exercises?.map((ex, exIdx) => (
              <div key={ex.id} className="bg-slate-50 p-8 rounded-[2rem] border border-slate-200 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <HelpCircle size={20} className="text-primary" />
                    Exercise {ex.id}: {ex.expression}
                  </h3>
                  <span className="text-xs font-bold text-slate-400 uppercase">{ex.num_rows} Rows</span>
                </div>

                {ex.truth_table && (
                  <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-100 text-slate-500 font-mono text-xs">
                        <tr>
                          {ex.truth_table.headers.map((h, i) => (
                            <th key={i} className="px-4 py-3 font-bold">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-mono">
                        {ex.truth_table.rows.map((row, i) => (
                          <tr key={i} className="hover:bg-slate-50 transition-colors">
                            {row.map((cell, j) => (
                              <td key={j} className={`px-4 py-3 ${cell === 'T' ? 'text-green-600 font-bold' : cell === 'F' ? 'text-red-600 font-bold' : 'text-slate-700'}`}>
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {ex.conclusion && (
                  <div className="p-4 bg-white rounded-2xl border border-slate-200">
                    <p className="text-sm text-slate-600">
                      <span className="font-bold text-slate-900">Conclusion:</span> {ex.conclusion}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.section>
      ))}

      {/* Summary */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="bg-slate-900 p-10 rounded-[3rem] text-white shadow-2xl shadow-slate-900/20"
      >
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center">
            <BookOpen size={24} />
          </div>
          <h2 className="text-2xl font-bold">Lecture Summary</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.summary.key_takeaways.map((takeaway, i) => (
            <div key={i} className="flex gap-3">
              <CheckCircle2 size={18} className="text-primary shrink-0 mt-1" />
              <p className="text-sm text-slate-300 leading-relaxed">{takeaway}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
