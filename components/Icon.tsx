import React from 'react';
import { 
  BookOpen, 
  ShoppingBag, 
  Smartphone, 
  Utensils, 
  Apple, 
  Bus, 
  MoreHorizontal, 
  Users, 
  Award, 
  HelpingHand, 
  Briefcase,
  Wallet,
  TrendingUp,
  TrendingDown,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Plus,
  X,
  PieChart
} from 'lucide-react';

export const IconMap: Record<string, React.ElementType> = {
  BookOpen, ShoppingBag, Smartphone, Utensils, Apple, Bus, MoreHorizontal,
  Users, Award, HelpingHand, Briefcase, Wallet, TrendingUp, TrendingDown,
  Calendar, ChevronLeft, ChevronRight, Plus, X, PieChart
};

interface IconProps {
  name: string;
  size?: number;
  className?: string;
}

export const Icon: React.FC<IconProps> = ({ name, size = 20, className }) => {
  const IconComponent = IconMap[name] || MoreHorizontal;
  return <IconComponent size={size} className={className} />;
};
