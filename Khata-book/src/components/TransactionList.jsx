import React from 'react';
import { Trash2 } from 'lucide-react';

const TransactionList = ({ transactions, onDelete }) => {
  return (
    <div>
      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.15em] mb-4">
        Recent Ledger
      </h3>

      <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
        {transactions.length === 0 ? (
          <p className="text-center text-slate-300 italic text-sm">
            Empty ledger.
          </p>
        ) : (
          transactions.map((t) => (
            <div
              key={t.id}
              className="flex justify-between items-center p-4 rounded-xl bg-white border border-slate-100 hover:border-red-200 hover:bg-red-50/20 transition shadow-sm"
            >
              <span className="font-semibold text-sm">{t.text}</span>

              <div className="flex items-center gap-4">
                <span
                  className={`font-bold font-mono-ledger ${
                    t.amount > 0 ? 'text-emerald-600' : 'text-red-600'
                  }`}
                >
                  {t.amount > 0 ? '+' : ''}₹{Math.abs(t.amount).toFixed(2)}
                </span>

                <button
                  onClick={() => onDelete(t.id)}
                  className="text-slate-300 hover:text-red-600"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TransactionList;
