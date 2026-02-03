import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface DateSelectorProps {
  currentDate: Date;
  onChange: (date: Date) => void;
  viewMode: 'month' | 'year';
}

export const DateSelector: React.FC<DateSelectorProps> = ({ currentDate, onChange, viewMode }) => {
  
  const handlePrev = () => {
    const newDate = new Date(currentDate);
    if (viewMode === 'month') {
      newDate.setMonth(newDate.getMonth() - 1);
    } else {
      newDate.setFullYear(newDate.getFullYear() - 1);
    }
    onChange(newDate);
  };

  const handleNext = () => {
    const newDate = new Date(currentDate);
    if (viewMode === 'month') {
      newDate.setMonth(newDate.getMonth() + 1);
    } else {
      newDate.setFullYear(newDate.getFullYear() + 1);
    }
    onChange(newDate);
  };

  const displayDate = React.useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth() + 1;
    if (viewMode === 'year') {
      return `${year}年`;
    }
    return `${year}年 ${month.toString().padStart(2, '0')}月`;
  }, [currentDate, viewMode]);

  return (
    <div className="flex items-center justify-between bg-white rounded-xl shadow-sm p-2 w-full max-w-xs mx-auto border border-gray-100">
      <button 
        onClick={handlePrev}
        className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-500"
        aria-label="Previous"
      >
        <ChevronLeft size={24} />
      </button>
      
      <div className="flex flex-col items-center">
        <span className="text-lg font-bold text-gray-800 tracking-wide tabular-nums">
          {displayDate}
        </span>
        <span className="text-xs text-gray-400 font-medium uppercase tracking-wider">
          {viewMode === 'month' ? 'Month View' : 'Year View'}
        </span>
      </div>

      <button 
        onClick={handleNext}
        className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-500"
        aria-label="Next"
      >
        <ChevronRight size={24} />
      </button>
    </div>
  );
};
