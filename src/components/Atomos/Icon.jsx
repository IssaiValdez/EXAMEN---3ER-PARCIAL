import {
  Bell,
  User,
  SquarePen,
  Languages,
  MessageSquareText,
  Star,
  ArrowUpCircle,
  ChevronRight,
  Home,
  ClipboardList,
} from 'lucide-react';

const iconMap = {
  bell: Bell,
  user: User,
  edit: SquarePen,
  language: Languages,
  feedback: MessageSquareText,
  star: Star,
  version: ArrowUpCircle,
  chevron: ChevronRight,
  home: Home,
  notes: ClipboardList,
};

export const Icon = ({ name, size = 20, color = '#4b5563', fill = 'none' }) => {
  const LucideComponent = iconMap[name];
  if (!LucideComponent) return null;

  return <LucideComponent size={size} color={color} fill={fill} />;
};