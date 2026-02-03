import React from 'react';
import { Transaction } from '../types';
import { ALL_CATEGORIES } from '../constants';
import { Icon } from './Icon';

interface TransactionListProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

export const TransactionList: React.FC<TransactionListProps> = ({ transactions, onDelete }) => {
  // Group by date string
  const grouped = React.useMemo(() => {
    const groups: Record<string, Transaction[]> = {};
    transactions.forEach(t => {
      const dateKey = new Date(t.date).toLocaleDateString('zh-CN', {
        month: '2-digit',
        day: '2-digit',
        weekday: 'short'
      });
      if (!groups[dateKey]) groups[dateKey] = [];
      groups[dateKey].push(t);
    });
    // Sort keys descending (newest first)
    return Object.entries(groups).sort((a, b) => {
        // Need to compare timestamps of the first item in each group for accurate sorting
        return b[1][0].date - a[1][0].date;
    });
  }, [transactions]);

  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-gray-400">
        <Icon name="Wallet" size={48} className="mb-4 text-gray-200" />
        <p className="text-sm">本月没有记录</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-24">
      {grouped.map(([dateLabel, items]) => (
        <div key={dateLabel} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="text-xs font-semibold text-gray-400 mb-3 flex justify-between">
            <span>{dateLabel}</span>
            <span>
                {/* Daily total could go here if desired */}
            </span>
          </div>
          <div className="space-y-4">
            {items.map(t => {
              const category = ALL_CATEGORIES.find(c => c.id === t.category);
              return (
                <div key={t.id} className="flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-full ${category?.color || 'bg-gray-100 text-gray-500'}`}>
                      <Icon name={category?.icon || 'MoreHorizontal'} size={18} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-bold text-gray-800">{t.description}</span>
                        <span className="text-xs text-gray-400">{category?.label}</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className={`text-sm font-bold ${t.type === 'expense' ? 'text-gray-900' : 'text-green-600'}`}>
                      {t.type === 'expense' ? '-' : '+'}¥{t.amount.toFixed(2)}
                    </span>
                    <button 
                        onClick={() => onDelete(t.id)}
                        className="text-xs text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                        删除
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};
