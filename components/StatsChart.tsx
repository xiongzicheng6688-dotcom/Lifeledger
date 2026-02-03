import React from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Transaction, ViewMode } from '../types';

interface StatsChartProps {
  transactions: Transaction[];
  currentDate: Date;
  viewMode: ViewMode;
}

export const StatsChart: React.FC<StatsChartProps> = ({ transactions, currentDate, viewMode }) => {
  const data = React.useMemo(() => {
    const map = new Map<number, number>();
    
    // Initialize data points based on view mode
    if (viewMode === 'month') {
      const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
      for (let i = 1; i <= daysInMonth; i++) {
        map.set(i, 0);
      }
    } else {
      for (let i = 0; i < 12; i++) {
        map.set(i + 1, 0);
      }
    }

    // Sum expenses (ignoring income for the chart typically focuses on spending patterns, 
    // but the prompt implies consumption graph. Let's focus on expense as that's usually more fluctuating)
    transactions.forEach(t => {
      if (t.type === 'expense') {
        const d = new Date(t.date);
        const key = viewMode === 'month' ? d.getDate() : d.getMonth() + 1;
        map.set(key, (map.get(key) || 0) + t.amount);
      }
    });

    return Array.from(map.entries()).map(([key, value]) => ({
      name: viewMode === 'month' ? `${key}日` : `${key}月`,
      amount: value
    })).sort((a, b) => {
        // Simple parse int from name string for sorting
        const valA = parseInt(a.name);
        const valB = parseInt(b.name);
        return valA - valB;
    });
  }, [transactions, currentDate, viewMode]);

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 w-full h-64">
      <div className="flex justify-between items-center mb-4 px-2">
        <h3 className="text-sm font-bold text-gray-700">消费趋势图</h3>
        <div className="flex gap-2 items-center">
             <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
             <span className="text-xs text-gray-500">支出</span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height="80%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
          <XAxis 
            dataKey="name" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fontSize: 10, fill: '#9ca3af' }}
            interval={viewMode === 'month' ? 4 : 0} // Skip ticks if month view to avoid clutter
          />
          <YAxis 
            hide 
            padding={{ top: 20, bottom: 0 }}
          />
          <Tooltip 
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            itemStyle={{ color: '#4f46e5', fontWeight: 'bold' }}
            formatter={(value: number) => [`¥${value}`, '支出']}
          />
          <Line 
            type="monotone" 
            dataKey="amount" 
            stroke="#6366f1" 
            strokeWidth={2}
            dot={{ r: 4, fill: '#6366f1', strokeWidth: 2, stroke: '#fff' }}
            activeDot={{ r: 6, strokeWidth: 0 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
