import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Settings as SettingsIcon, 
  LogOut, 
  Bell, 
  Search,
  User,
  ChevronLeft,
  ChevronRight,
  Menu
} from 'lucide-react';
import Overview from './Overview';
import MyCourses from './MyCourses';
import Settings from './Settings';
import CourseLectures from './CourseLectures';
import { profileService, StudentProfile } from '../../services/profileService';
import { supabase } from '../../lib/supabase';

interface DashboardLayoutProps {
  onLogout: () => void;
}

export default function DashboardLayout({ onLogout }: DashboardLayoutProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'courses' | 'settings' | 'lectures'>('overview');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [completedLectures, setCompletedLectures] = useState<Record<string, (string | number)[]>>({});
  const [courses, setCourses] = useState([
    { title: 'Discrete Mathematics', progress: 0, instructor: 'Dr. Sarah Mitchell', image: 'https://images.unsplash.com/photo-1509228468518-180dd48a579a?auto=format&fit=crop&w=800&q=80' },
  ]);

  useEffect(() => {
    async function loadUserData() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUserEmail(user.email || null);
        
        // Load profile to get progress
        const data = await profileService.getProfile();
        if (data) {
          setProfile(data);
          if (data.course_progress) {
            setCourses(prev => prev.map(course => ({
              ...course,
              progress: data.course_progress[course.title] || 0
            })));
          }
          if (data.completed_lectures) {
            setCompletedLectures(data.completed_lectures);
          }
        }
      }
    }
    loadUserData();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    onLogout();
  };

  const handleCourseClick = (title: string) => {
    setSelectedCourse(title);
    setActiveTab('lectures');
  };

  const handleProgressUpdate = async (title: string, progress: number, lectureId?: string | number) => {
    setCourses(prev => prev.map(c => c.title === title ? { ...c, progress } : c));
    
    if (lectureId !== undefined) {
      setCompletedLectures(prev => ({
        ...prev,
        [title]: [...(prev[title] || []), lectureId]
      }));
    }

    try {
      await profileService.updateCourseProgress(title, progress, lectureId);
      // Refresh profile to update stats
      const updatedProfile = await profileService.getProfile();
      if (updatedProfile) setProfile(updatedProfile);
    } catch (error: any) {
      console.error('Error saving progress:', error);
      if (error.message?.includes('column "course_progress" of relation "student_profiles" does not exist')) {
        alert('Database Error: Missing columns. Please go to Settings and run the "Fix Existing Database" SQL script.');
      } else {
        alert('Failed to save progress. Please check your internet connection or database setup.');
      }
    }
  };

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard size={20} /> },
    { id: 'courses', label: 'My Courses', icon: <BookOpen size={20} /> },
    { id: 'settings', label: 'Settings', icon: <SettingsIcon size={20} /> },
  ];

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden relative">
      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 lg:relative lg:flex
        ${isSidebarCollapsed ? 'lg:w-20' : 'lg:w-72'} 
        ${isMobileMenuOpen ? 'translate-x-0 w-72' : '-translate-x-full lg:translate-x-0'}
        bg-white border-r border-slate-200 flex flex-col transition-all duration-300
      `}>
        <div className={`p-8 flex items-center ${isSidebarCollapsed ? 'lg:justify-center' : 'justify-between'}`}>
          {(!isSidebarCollapsed || isMobileMenuOpen) && <span className="text-2xl font-bold tracking-tighter text-primary">SkillUp</span>}
          {isSidebarCollapsed && !isMobileMenuOpen && <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">S</div>}
          
          {/* Mobile Close Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(false)}
            className="lg:hidden p-2 text-slate-400 hover:text-slate-900"
          >
            <ChevronLeft size={24} />
          </button>
        </div>

        <button 
          onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          className="hidden lg:flex absolute -right-3 top-24 w-6 h-6 bg-white border border-slate-200 rounded-full items-center justify-center text-slate-400 hover:text-primary hover:border-primary transition-all shadow-sm z-10"
        >
          {isSidebarCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>

        <nav className="flex-1 px-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id as any);
                setSelectedCourse(null);
                setIsMobileMenuOpen(false);
              }}
              title={isSidebarCollapsed ? item.label : ''}
              className={`w-full flex items-center ${isSidebarCollapsed && !isMobileMenuOpen ? 'lg:justify-center' : 'gap-3'} px-4 py-3.5 rounded-2xl text-sm font-bold transition-all ${
                (activeTab === item.id || (activeTab === 'lectures' && item.id === 'courses'))
                  ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {item.icon}
              {(!isSidebarCollapsed || isMobileMenuOpen) && <span>{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <button 
            onClick={handleLogout}
            title={isSidebarCollapsed ? 'Logout' : ''}
            className={`w-full flex items-center ${isSidebarCollapsed && !isMobileMenuOpen ? 'lg:justify-center' : 'gap-3'} px-4 py-3.5 rounded-2xl text-sm font-bold text-red-500 hover:bg-red-50 transition-all`}
          >
            <LogOut size={20} />
            {(!isSidebarCollapsed || isMobileMenuOpen) && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 sm:h-20 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 shrink-0">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-xl transition-all"
            >
              <Menu size={24} />
            </button>
            <div className="relative w-48 sm:w-64 lg:w-96 hidden sm:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search your courses..." 
                className="w-full bg-slate-50 border-none rounded-xl py-2.5 pl-12 pr-4 focus:ring-2 focus:ring-primary/20 transition-all text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 lg:gap-6">
            <button className="relative p-2 text-slate-400 hover:text-primary transition-colors">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <div className="flex items-center gap-3 lg:pl-6 lg:border-l lg:border-slate-200">
              <div className="text-right hidden md:block">
                <p className="text-sm font-bold text-slate-900 truncate max-w-[150px]">{userEmail || 'Student Account'}</p>
                <p className="text-xs text-slate-500">Active Session</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <User size={20} />
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar p-4 lg:p-8">
          {activeTab === 'overview' && (
            <Overview 
              onCourseClick={handleCourseClick} 
              profile={profile} 
            />
          )}
          {activeTab === 'courses' && <MyCourses onCourseClick={handleCourseClick} courses={courses} />}
          {activeTab === 'settings' && <Settings />}
          {activeTab === 'lectures' && selectedCourse && (
            <CourseLectures 
              courseTitle={selectedCourse} 
              onBack={() => setActiveTab('courses')} 
              onProgressUpdate={(progress, lectureId) => handleProgressUpdate(selectedCourse, progress, lectureId)}
              initialCompletedLectures={completedLectures[selectedCourse] || []}
            />
          )}
        </div>
      </main>
    </div>
  );
}
