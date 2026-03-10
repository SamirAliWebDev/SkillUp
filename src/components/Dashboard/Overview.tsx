import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { TrendingUp, Clock, Award, BookOpen, Loader2 } from 'lucide-react';
import { profileService, StudentProfile } from '../../services/profileService';

interface OverviewProps {
  onCourseClick: (title: string) => void;
  profile: StudentProfile | null;
}

export default function Overview({ onCourseClick, profile }: OverviewProps) {
  const stats = [
    { label: 'Completed Courses', value: profile?.completed_courses?.length || '0', icon: <Award className="text-purple-600" />, color: 'bg-purple-100' },
    { label: 'Lectures Completed', value: profile?.lectures_completed || '0', icon: <Clock className="text-blue-600" />, color: 'bg-blue-100' },
    { label: 'Courses in Progress', value: profile?.courses_in_progress?.length || '0', icon: <BookOpen className="text-pink-600" />, color: 'bg-pink-100' },
    { label: 'Learning Streak', value: `${profile?.learning_streak || 0} Days`, icon: <TrendingUp className="text-orange-600" />, color: 'bg-orange-100' },
  ];

  if (!profile) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="animate-spin text-primary" size={40} />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Welcome back! 👋</h1>
          <div className="text-slate-500 text-sm">
            {profile?.user_email ? `Logged in as ${profile.user_email}` : 'Start your learning journey today.'}
          </div>
        </div>
        <div className="bg-white px-4 py-2 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
            <Award size={16} />
          </div>
          <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">Top Student</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4"
          >
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${stat.color}`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{stat.label}</p>
              <p className="text-xl font-bold text-slate-900">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm"
        >
          <h3 className="text-lg font-bold text-slate-900 mb-6">Continue Learning</h3>
          {profile?.courses_in_progress && profile.courses_in_progress.length > 0 ? (
            <div className="space-y-4">
              {profile.courses_in_progress.map((courseTitle) => (
                <div 
                  key={courseTitle}
                  onClick={() => onCourseClick(courseTitle)}
                  className="p-4 rounded-2xl border border-slate-100 hover:border-primary/30 transition-all cursor-pointer group"
                >
                  <div className="flex justify-between items-center mb-2">
                    <p className="font-bold text-slate-900 group-hover:text-primary transition-colors">{courseTitle}</p>
                    <p className="text-xs font-bold text-primary">{profile.course_progress?.[courseTitle] || 0}%</p>
                  </div>
                  <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary rounded-full transition-all duration-1000" 
                      style={{ width: `${profile.course_progress?.[courseTitle] || 0}%` }} 
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center text-slate-300">
                <BookOpen size={32} />
              </div>
              <div>
                <p className="text-slate-900 font-bold">No courses in progress</p>
                <p className="text-sm text-slate-500">Explore our catalog to start learning.</p>
              </div>
            </div>
          )}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm"
        >
          <h3 className="text-lg font-bold text-slate-900 mb-6">Upcoming Live Sessions</h3>
          <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center text-slate-300">
              <TrendingUp size={32} />
            </div>
            <div>
              <p className="text-slate-900 font-bold">No upcoming sessions</p>
              <p className="text-sm text-slate-500">Check back later for new live classes.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
