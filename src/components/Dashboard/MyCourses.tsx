import React from 'react';
import { motion } from 'motion/react';
import { Play, MoreVertical, Star } from 'lucide-react';

interface MyCoursesProps {
  onCourseClick: (title: string) => void;
  courses: any[];
}

export default function MyCourses({ onCourseClick, courses }: MyCoursesProps) {

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Courses</h1>
          <p className="text-slate-500">Manage and track your learning progress</p>
        </div>
        <div className="flex gap-2">
          <button className="flex-1 sm:flex-none px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all">All</button>
          <button className="flex-1 sm:flex-none px-4 py-2 bg-primary text-white rounded-xl text-sm font-bold hover:bg-primary-dark transition-all">Active</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {courses.map((course, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            onClick={() => onCourseClick(course.title)}
            className="bg-white rounded-[2.5rem] overflow-hidden p-4 border border-slate-100 shadow-sm group cursor-pointer"
          >
            <div className="relative h-48 rounded-[2rem] overflow-hidden mb-6">
              <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              {course.progress === 100 && (
                <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1">
                  Completed
                </div>
              )}
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-primary shadow-xl">
                  <Play size={20} fill="currentColor" />
                </button>
              </div>
            </div>

            <div className="px-2">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-lg font-bold text-slate-900 line-clamp-1">{course.title}</h3>
                <button className="text-slate-400 hover:text-slate-600"><MoreVertical size={18} /></button>
              </div>
              <p className="text-xs text-slate-500 mb-6">by {course.instructor}</p>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-400">Progress</span>
                  <span className="text-primary">{course.progress}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ${course.progress === 100 ? 'bg-green-500' : 'bg-primary'}`} 
                    style={{ width: `${course.progress}%` }} 
                  />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
