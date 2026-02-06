import React from 'react';
import ExpenseChart from './ExpenseChart';

const Dashboard = ({ balance, expenseRatio }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      <div className="flex flex-col justify-center space-y-6">
        <div>
          <p className="text-[10px] uppercase text-slate-400 font-bold tracking-[0.25em] mb-1">
            Total Balance
          </p>
          <h2 className={`text-4xl font-extrabold tracking-tighter font-mono-ledger ${parseFloat(balance) >= 0 ? 'text-slate-900' : 'text-red-600'}`}>
            ₹{balance}
          </h2>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-end">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
              Budget Usage
            </span>
            <span className="text-sm font-bold text-red-600 font-mono-ledger">
              {Math.round(expenseRatio)}%
            </span>
          </div>

          <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
            <div
              className="h-full bg-red-600 transition-all duration-1000 ease-out"
              style={{ width: `${expenseRatio}%` }}
            />
          </div>
        </div>
      </div>

      <ExpenseChart expenseRatio={expenseRatio} />
    </div>
  );
};

export default Dashboard;
