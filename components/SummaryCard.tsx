import React from 'react';
import { SummaryStats } from '../types';

interface SummaryCardProps {
  stats: SummaryStats;
}

export const SummaryCard: React.FC<SummaryCardProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-3 gap-4 bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-6 text-white shadow-lg shadow-indigo-200">
      <div className="flex flex-col">
        <span className="text-indigo-100 text-xs mb-1">收入</span>
        <span className="text-lg font-bold truncate">¥{stats.totalIncome.toFixed(2)}</span>
      </div>
      <div className="flex flex-col">
        <span className="text-indigo-100 text-xs mb-1">支出</span>
        <span className="text-lg font-bold truncate">¥{stats.totalExpense.toFixed(2)}</span>
      </div>
      <div className="flex flex-col border-l border-indigo-500 pl-4">
        <span className="text-indigo-100 text-xs mb-1">结余</span>
        <span className="text-xl font-extrabold truncate">¥{stats.balance.toFixed(2)}</span>
      </div>
    </div>
  );
};
