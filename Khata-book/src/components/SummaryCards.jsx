import React from 'react';
import { ArrowUpCircle, ArrowDownCircle } from 'lucide-react';

const SummaryCards = ({ income, expense }) => {
  return (
    <div className="flex gap-3 mb-8">
      <div className="flex-1 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm hover:scale-[1.02] transition">
        <div className="flex justify-between items-center mb-2 text-emerald-600">
          <ArrowUpCircle size={18} />
          <span className="text-[8px] font-bold bg-emerald-50 px-2 py-0.5 rounded uppercase">
            Cash In
          </span>
        </div>
        <p className="text-xl font-bold font-mono-ledger">₹{income}</p>
      </div>

      <div className="flex-1 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm hover:scale-[1.02] transition">
        <div className="flex justify-between items-center mb-2 text-red-600">
          <ArrowDownCircle size={18} />
          <span className="text-[8px] font-bold bg-red-50 px-2 py-0.5 rounded uppercase">
            Cash Out
          </span>
        </div>
        <p className="text-xl font-bold font-mono-ledger">₹{expense}</p>
      </div>
    </div>
  );
};

export default SummaryCards;
