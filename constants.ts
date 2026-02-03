import { CategoryOption } from './types';

export const EXPENSE_CATEGORIES: CategoryOption[] = [
  { id: 'study', label: '学习', icon: 'BookOpen', color: 'bg-blue-100 text-blue-600' },
  { id: 'shopping', label: '购物', icon: 'ShoppingBag', color: 'bg-pink-100 text-pink-600' },
  { id: 'topup', label: '充值', icon: 'Smartphone', color: 'bg-purple-100 text-purple-600' },
  { id: 'dining', label: '餐饮', icon: 'Utensils', color: 'bg-orange-100 text-orange-600' },
  { id: 'snacks', label: '零食水果', icon: 'Apple', color: 'bg-green-100 text-green-600' },
  { id: 'transport', label: '交通', icon: 'Bus', color: 'bg-indigo-100 text-indigo-600' },
  { id: 'other_exp', label: '其它', icon: 'MoreHorizontal', color: 'bg-gray-100 text-gray-600' },
];

export const INCOME_CATEGORIES: CategoryOption[] = [
  { id: 'parents', label: '父母转账', icon: 'Users', color: 'bg-yellow-100 text-yellow-600' },
  { id: 'scholarship', label: '奖学金', icon: 'Award', color: 'bg-red-100 text-red-600' },
  { id: 'subsidy', label: '补助', icon: 'HelpingHand', color: 'bg-teal-100 text-teal-600' },
  { id: 'parttime', label: '兼职', icon: 'Briefcase', color: 'bg-cyan-100 text-cyan-600' },
  { id: 'other_inc', label: '其它', icon: 'MoreHorizontal', color: 'bg-gray-100 text-gray-600' },
];

export const ALL_CATEGORIES = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];
