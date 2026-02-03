export type TransactionType = 'expense' | 'income';

export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  category: string;
  description: string;
  date: number; // Timestamp
}

export interface CategoryOption {
  id: string;
  label: string;
  icon: string;
  color: string;
}

export type ViewMode = 'month' | 'year';

export interface SummaryStats {
  totalIncome: number;
  totalExpense: number;
  balance: number;
}
