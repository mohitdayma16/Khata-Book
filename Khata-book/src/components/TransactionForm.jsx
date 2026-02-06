import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';

const TransactionForm = ({ onAdd }) => {
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!text || !amount) return;

    onAdd({
      id: Date.now(),
      text,
      amount: parseFloat(amount),
    });

    setText('');
    setAmount('');
  };

  return (
    <div className="mb-8 bg-slate-50 p-6 rounded-2xl border border-slate-200">
      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.15em] mb-4">
        New Entry
      </h3>

      <form onSubmit={submit} className="space-y-4">
        <input
          className="w-full px-4 py-3.5 border border-slate-200 rounded-xl focus:ring-4 focus:ring-red-500/10 focus:border-red-600 outline-none"
          placeholder="Particulars (e.g., Grocery, Rent)..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <input
          type="number"
          className="w-full px-4 py-3.5 border border-slate-200 rounded-xl focus:ring-4 focus:ring-red-500/10 focus:border-red-600 outline-none font-mono-ledger"
          placeholder="Amount (Negative for Cash Out)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-xl font-bold uppercase tracking-widest shadow-lg shadow-red-200 flex items-center justify-center gap-2">
          <PlusCircle size={18} /> Update Khata
        </button>
      </form>
    </div>
  );
};

export default TransactionForm;
