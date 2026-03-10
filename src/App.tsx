import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PartnerLogos from './components/PartnerLogos';
import SearchSection from './components/SearchSection';
import Benefits from './components/Benefits';
import PopularCourses from './components/PopularCourses';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import LoginPage from './components/LoginPage';
import DashboardLayout from './components/Dashboard/DashboardLayout';
import { supabase } from './lib/supabase';

type View = 'landing' | 'login' | 'dashboard';

export default function App() {
  const [view, setView] = useState<View>('landing');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        setView('dashboard');
      }
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        setView('dashboard');
      } else {
        setView('landing');
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) return null;

  const handleLogin = () => setView('dashboard');
  const handleLogout = () => setView('landing');
  const goToLogin = () => setView('login');
  const goToLanding = () => setView('landing');

  if (view === 'login') {
    return <LoginPage onLogin={handleLogin} onBack={goToLanding} />;
  }

  if (view === 'dashboard') {
    return <DashboardLayout onLogout={handleLogout} />;
  }

  return (
    <div className="min-h-screen bg-bg-light selection:bg-primary/20">
      <Navbar onSignInClick={goToLogin} />
      <main>
        <Hero onEnrolClick={goToLogin} />
        <PartnerLogos />
        <SearchSection />
        <Benefits />
        <PopularCourses />
        <Testimonials />
        <FAQ />
      </main>
      
      <footer className="py-12 text-center text-slate-400 text-sm border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-8">
          <p>© 2026 SkillUp E-Learning. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}



