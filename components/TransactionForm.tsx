import React, { useState } from 'react';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../constants';
import { Transaction, TransactionType } from '../types';
import { Icon } from './Icon';
import { X } from 'lucide-react';

interface TransactionFormProps {
  onClose: () => void;
  onSave: (transaction: Omit<Transaction, 'id'>) => void;
}

export const TransactionForm: React.FC<TransactionFormProps> = ({ onClose, onSave }) => {
  const [type, setType] = useState<TransactionType>('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<string>('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const categories = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !category) return;

    onSave({
      amount: parseFloat(amount),
      type,
      category,
      description: description || (categories.find(c => c.id === category)?.label || 'Record'),
      date: new Date(date).getTime(),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm transition-opacity">
      <div className="bg-white w-full max-w-md rounded-t-2xl sm:rounded-2xl p-6 shadow-2xl animate-in slide-in-from-bottom-10 fade-in duration-300">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">记一笔</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full text-gray-500">
            <X size={20} />
          </button>
        </div>

        {/* Type Toggle */}
        <div className="flex bg-gray-100 p-1 rounded-xl mb-6">
          <button
            type="button"
            onClick={() => { setType('expense'); setCategory(''); }}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
              type === 'expense' 
                ? 'bg-white text-indigo-600 shadow-sm' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            支出
          </button>
          <button
            type="button"
            onClick={() => { setType('income'); setCategory(''); }}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
              type === 'income' 
                ? 'bg-white text-green-600 shadow-sm' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            收入
          </button>
        </div>

        {/* Amount Input */}
        <div className="mb-6">
          <label className="block text-xs font-semibold text-gray-500 mb-1">金额</label>
          <div className="relative">
            <span className="absolute left-0 top-1/2 -translate-y-1/2 text-2xl font-bold text-gray-400">¥</span>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              autoFocus
              className="w-full pl-6 py-2 text-3xl font-bold text-gray-800 placeholder-gray-200 border-b border-gray-200 focus:border-indigo-500 outline-none transition-colors"
            />
          </div>
        </div>

        {/* Category Grid */}
        <div className="mb-6">
          <label className="block text-xs font-semibold text-gray-500 mb-2">分类</label>
          <div className="grid grid-cols-4 gap-3 max-h-40 overflow-y-auto no-scrollbar py-1">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all border-2 ${
                  category === cat.id 
                    ? 'border-indigo-500 bg-indigo-50 scale-105' 
                    : 'border-transparent hover:bg-gray-50'
                }`}
              >
                <div className={`p-2 rounded-full ${cat.color}`}>
                  <Icon name={cat.icon} size={18} />
                </div>
                <span className={`text-xs ${category === cat.id ? 'font-bold text-indigo-700' : 'text-gray-500'}`}>
                  {cat.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Extra Details */}
        <div className="flex gap-3 mb-8">
            <div className="flex-1">
                <label className="block text-xs font-semibold text-gray-500 mb-1">备注</label>
                <input
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="买了什么？"
                    className="w-full bg-gray-50 rounded-lg px-3 py-2 text-sm text-gray-700 focus:ring-2 focus:ring-indigo-100 outline-none"
                />
            </div>
            <div>
                 <label className="block text-xs font-semibold text-gray-500 mb-1">日期</label>
                 <input 
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="bg-gray-50 rounded-lg px-3 py-2 text-sm text-gray-700 focus:ring-2 focus:ring-indigo-100 outline-none"
                 />
            </div>
        </div>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={!amount || !category}
          className="w-full py-3.5 bg-gray-900 text-white rounded-xl font-bold text-lg hover:bg-gray-800 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          保存
        </button>
      </div>
    </div>
  );
};
