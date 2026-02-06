import React from 'react';

const ExpenseChart = ({ expenseRatio }) => {
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (expenseRatio / 100) * circumference;

  return (
    <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 flex flex-col items-center justify-center min-h-[180px]">
      <div className="relative w-36 h-36">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="72"
            cy="72"
            r={radius}
            stroke="currentColor"
            strokeWidth="10"
            fill="transparent"
            className="text-slate-200"
          />
          <circle
            cx="72"
            cy="72"
            r={radius}
            stroke="currentColor"
            strokeWidth="10"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="text-red-600"
            style={{ transition: 'stroke-dashoffset 1.5s ease' }}
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold font-mono-ledger">
            {Math.round(expenseRatio)}%
          </span>
          <span className="text-[9px] uppercase tracking-widest text-slate-400 font-bold">
            Expense
          </span>
        </div>
      </div>

      <div className="flex gap-4 mt-4 text-[9px] font-bold uppercase text-slate-500">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 bg-red-600 rounded-full"></span>
          Spent
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 bg-slate-200 rounded-full"></span>
          Budget
        </div>
      </div>
    </div>
  );
};

export default ExpenseChart;
