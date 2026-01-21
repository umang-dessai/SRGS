import { LucideIcon } from 'lucide-react';

interface CategoryButtonProps {
  icon: LucideIcon;
  label: string;
  onClick: () => void;
}

export function CategoryButton({ icon: Icon, label, onClick }: CategoryButtonProps) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:bg-blue-50 active:scale-95 transition-all min-w-[80px]"
    >
      <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
        <Icon size={24} className="text-blue-600" />
      </div>
      <span className="text-xs text-center">{label}</span>
    </button>
  );
}