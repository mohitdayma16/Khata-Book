import React from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import SummaryCards from './components/SummaryCards';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import { useTransactions } from './hooks/useTransactions';

const App = () => {
  const {
    transactions,
    analytics,
    addTransaction,
    deleteTransaction
  } = useTransactions();

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-outfit">
      <div className="w-full max-w-xl bg-white rounded-3xl shadow-xl p-8 border">
        <Header />
        <Dashboard
          balance={analytics.balance}
          expenseRatio={analytics.expenseRatio}
        />
        <SummaryCards
          income={analytics.income}
          expense={analytics.expense}
        />
        <TransactionForm onAdd={addTransaction} />
        <TransactionList
          transactions={transactions}
          onDelete={deleteTransaction}
        />
      </div>
    </div>
  );
};

export default App;
