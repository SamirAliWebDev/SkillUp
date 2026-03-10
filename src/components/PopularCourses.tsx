import React from 'react';
import { Star, BookOpen, Users } from 'lucide-react';

const courses = [
  {
    title: 'Discrete Mathematics',
    category: 'Mathematics',
    rating: 4.9,
    courses: 12,
    students: '1.2k+',
    price: '$49.00',
    instructor: 'Dr. Sarah Mitchell',
    image: 'https://images.unsplash.com/photo-1509228468518-180dd48a579a?auto=format&fit=crop&w=800&q=80',
    avatar: 'https://i.pravatar.cc/150?u=sarah'
  },
  {
    title: 'Digital Logic Design',
    category: 'Engineering',
    rating: 4.8,
    courses: 8,
    students: '850+',
    price: '$59.00',
    instructor: 'Prof. James Wilson',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
    avatar: 'https://i.pravatar.cc/150?u=james'
  }
];

export default function PopularCourses() {
  return (
    <section className="bg-primary pt-16 sm:pt-24 pb-20 sm:pb-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">Our Popular Courses</h2>
        <p className="text-white/70 text-sm sm:text-base max-w-2xl mx-auto mb-12 sm:mb-16 leading-relaxed">
          Develop your skills in a fresh, unique way by exploring hands-on experiences, creative problem-solving, and real-world applications. Embrace new techniques to unlock hidden talents and expand your expertise.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {courses.map((course, idx) => (
            <div key={idx} className="bg-white rounded-[2.5rem] overflow-hidden p-4 text-left group hover:translate-y-[-8px] transition-all duration-300 shadow-xl shadow-black/10">
              <div className="relative h-56 rounded-[2rem] overflow-hidden mb-6">
                <img 
                  src={course.image} 
                  alt={course.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold text-primary">
                  {course.category}
                </div>
                <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1">
                  <Star size={10} fill="currentColor" />
                  {course.rating}
                </div>
              </div>

              <div className="px-2">
                <h3 className="text-xl font-bold text-slate-900 mb-4 line-clamp-2">{course.title}</h3>
                <div className="flex items-center gap-6 text-slate-400 text-xs mb-6">
                  <div className="flex items-center gap-2">
                    <BookOpen size={14} />
                    {course.courses} Courses
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={14} />
                    {course.students} Students
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <span className="text-xl font-bold text-slate-900">{course.price}</span>
                  <div className="flex items-center gap-2">
                    <img src={course.avatar} alt={course.instructor} className="w-8 h-8 rounded-full border-2 border-white shadow-sm" />
                    <span className="text-xs font-semibold text-slate-600">{course.instructor}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
