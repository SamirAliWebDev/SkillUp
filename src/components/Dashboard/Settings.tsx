import React, { useEffect, useState } from 'react';
import { User, ChevronRight } from 'lucide-react';
import { supabase } from '../../lib/supabase';

export default function Settings() {
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) setUserEmail(user.email || null);
    });
  }, []);

  const sections = [
    { title: 'Profile Information', icon: <User size={20} />, desc: 'Update your photo and personal details' },
  ];

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="text-slate-500">Manage your account settings and preferences</p>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-100 flex items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary relative group cursor-pointer">
            <User size={32} />
            <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-[10px] font-bold">
              CHANGE
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900">{userEmail?.split('@')[0] || 'Student Account'}</h3>
            <p className="text-slate-500 text-sm">{userEmail || 'Active Session'}</p>
            <button className="mt-2 text-xs font-bold text-primary hover:underline">Edit Profile</button>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {sections.map((section) => (
            <button 
              key={section.title}
              className="w-full p-6 flex items-center justify-between hover:bg-slate-50 transition-colors text-left group"
            >
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:text-primary group-hover:bg-primary/10 transition-all">
                  {section.icon}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{section.title}</h4>
                  <p className="text-xs text-slate-500">{section.desc}</p>
                </div>
              </div>
              <ChevronRight size={20} className="text-slate-300 group-hover:text-primary transition-colors" />
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-end gap-4">
        <button className="px-6 py-2.5 rounded-xl text-sm font-bold text-slate-500 hover:bg-slate-100 transition-all">Cancel</button>
        <button className="px-6 py-2.5 bg-primary text-white rounded-xl text-sm font-bold hover:bg-primary-dark transition-all shadow-lg shadow-primary/20">Save Changes</button>
      </div>
    </div>
  );
}
