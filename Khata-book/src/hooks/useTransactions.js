import { useState, useMemo } from 'react';

export const useTransactions = () => {
  const [transactions, setTransactions] = useState([]);

  const analytics = useMemo(() => {
    const amounts = transactions.map(t => t.amount);

    const income = amounts
      .filter(a => a > 0)
      .reduce((a, b) => a + b, 0);

    const expense = Math.abs(
      amounts.filter(a => a < 0).reduce((a, b) => a + b, 0)
    );

    const balance = (income - expense).toFixed(2);

    const expenseRatio =
      income > 0 ? Math.min((expense / income) * 100, 100)
      : expense > 0 ? 100
      : 0;

    return {
      income: income.toFixed(2),
      expense: expense.toFixed(2),
      balance,
      expenseRatio
    };
  }, [transactions]);

  const addTransaction = (tx) => {
    setTransactions(prev => [tx, ...prev]);
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  return { transactions, analytics, addTransaction, deleteTransaction };
};
