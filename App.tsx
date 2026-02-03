import React, { useState, useEffect, useMemo } from 'react';
import { Transaction, ViewMode, SummaryStats } from './types';
import { getTransactions, saveTransactions } from './services/storageService';
import { SummaryCard } from './components/SummaryCard';
import { TransactionForm } from './components/TransactionForm';
import { TransactionList } from './components/TransactionList';
import { DateSelector } from './components/DateSelector';
import { StatsChart } from './components/StatsChart';
import { Plus, BarChart2, List } from 'lucide-react';

function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('month');

  // Load data on mount
  useEffect(() => {
    const data = getTransactions();
    setTransactions(data);
  }, []);

  // Save data on change
  useEffect(() => {
    if (transactions.length > 0) {
       saveTransactions(transactions);
    }
  }, [transactions]);

  // Filter transactions based on viewMode and currentDate
  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      const tDate = new Date(t.date);
      const isSameYear = tDate.getFullYear() === currentDate.getFullYear();
      if (viewMode === 'year') return isSameYear;
      return isSameYear && tDate.getMonth() === currentDate.getMonth();
    }).sort((a, b) => b.date - a.date);
  }, [transactions, currentDate, viewMode]);

  // Calculate stats
  const stats: SummaryStats = useMemo(() => {
    let income = 0;
    let expense = 0;
    filteredTransactions.forEach(t => {
      if (t.type === 'income') income += t.amount;
      else expense += t.amount;
    });
    return {
      totalIncome: income,
      totalExpense: expense,
      balance: income - expense
    };
  }, [filteredTransactions]);

  const handleAddTransaction = (newTx: Omit<Transaction, 'id'>) => {
    const tx: Transaction = {
      ...newTx,
      id: crypto.randomUUID(),
    };
    setTransactions(prev => [tx, ...prev]);
  };

  const handleDeleteTransaction = (id: string) => {
    if (confirm('确定要删除这条记录吗？')) {
        setTransactions(prev => prev.filter(t => t.id !== id));
    }
  };

  const toggleViewMode = () => {
    setViewMode(prev => prev === 'month' ? 'year' : 'month');
  };

  return (
    <div className="min-h-screen bg-gray-50 max-w-lg mx-auto relative shadow-2xl shadow-gray-200 overflow-hidden flex flex-col">
      
      {/* Top Bar */}
      <div className="pt-6 px-4 pb-2 bg-white sticky top-0 z-20 border-b border-gray-100">
        <div className="flex justify-between items-center mb-4">
             <h1 className="text-xl font-black text-gray-800 tracking-tight">LifeLedger</h1>
             <button 
                onClick={toggleViewMode}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 rounded-full text-xs font-bold text-gray-600 hover:bg-gray-200 transition-colors"
             >
                {viewMode === 'month' ? <List size={14} /> : <BarChart2 size={14} />}
                {viewMode === 'month' ? '切换年视图' : '切换月视图'}
             </button>
        </div>
        
        <div className="mb-4">
            <DateSelector 
                currentDate={currentDate} 
                onChange={setCurrentDate} 
                viewMode={viewMode}
            />
        </div>
      </div>

      {/* Main Content Scroll Area */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-4 pb-24 space-y-6">
        
        {/* Summary Card */}
        <SummaryCard stats={stats} />

        {/* Chart */}
        <StatsChart 
            transactions={filteredTransactions} 
            currentDate={currentDate} 
            viewMode={viewMode} 
        />

        {/* List Header */}
        <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-700">明细列表</h3>
            <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-md">
                {filteredTransactions.length} 笔交易
            </span>
        </div>

        {/* Transactions */}
        <TransactionList 
            transactions={filteredTransactions} 
            onDelete={handleDeleteTransaction} 
        />
      </div>

      {/* Floating Action Button */}
      <div className="absolute bottom-6 right-6 z-30">
        <button
          onClick={() => setIsFormOpen(true)}
          className="w-14 h-14 bg-gray-900 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-800 hover:scale-105 active:scale-95 transition-all"
        >
          <Plus size={28} />
        </button>
      </div>

      {/* Form Modal */}
      {isFormOpen && (
        <TransactionForm
          onClose={() => setIsFormOpen(false)}
          onSave={handleAddTransaction}
        />
      )}

    </div>
  );
}

export default App;
