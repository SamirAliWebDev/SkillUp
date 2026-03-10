import React from 'react';
import { Search as SearchIcon } from 'lucide-react';

export default function SearchSection() {
  return (
    <section className="max-w-7xl mx-auto px-6 sm:px-8 py-16 sm:py-24 text-center">
      <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-8 sm:mb-12">Search Courses</h2>
      <div className="max-w-2xl mx-auto relative flex flex-col sm:flex-row items-center gap-4">
        <div className="w-full relative flex items-center">
          <div className="absolute left-6 text-slate-400">
            <SearchIcon size={20} />
          </div>
          <input 
            type="text" 
            placeholder="Search for over 50+ courses" 
            className="w-full bg-white border border-slate-200 rounded-full py-4 sm:py-5 pl-14 pr-6 sm:pr-36 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-slate-600 shadow-sm"
          />
          <button className="hidden sm:block absolute right-2 bg-primary text-white px-10 py-3.5 rounded-full font-bold hover:bg-primary-dark transition-all">
            Search
          </button>
        </div>
        <button className="sm:hidden w-full bg-primary text-white py-4 rounded-full font-bold hover:bg-primary-dark transition-all shadow-lg shadow-primary/20">
          Search
        </button>
      </div>
    </section>
  );
}
