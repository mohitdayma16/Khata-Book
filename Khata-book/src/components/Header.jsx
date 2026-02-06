import React from 'react';
import { BookOpen, Activity } from 'lucide-react';

const Header = () => {
  return (
    <header className="flex items-center justify-between mb-8">
      <h1 className="text-2xl font-extrabold flex items-center gap-2 tracking-tight">
        <div className="bg-red-600 p-1.5 rounded-lg text-white shadow-lg shadow-red-200">
          <BookOpen size={20} />
        </div>
        Khata Book
      </h1>

      <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-red-600 font-bold bg-red-50 px-3 py-1.5 rounded-full border border-red-100">
        <Activity size={12} className="animate-pulse" />
        Live Accounts
      </div>
    </header>
  );
};

export default Header;
