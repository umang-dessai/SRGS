import { Menu } from 'lucide-react';
import { NotificationBell } from './NotificationBell';

interface HeaderProps {
  onMenuClick: () => void;
  onNotificationClick: () => void;
}

export function Header({ onMenuClick, onNotificationClick }: HeaderProps) {
  return (
    <header className="bg-blue-600 text-white p-4 sticky top-0 z-50 shadow-md">
      <div className="flex items-center justify-between">
        <button onClick={onMenuClick} className="p-2 hover:bg-blue-700 rounded-lg transition-colors">
          <Menu size={24} />
        </button>
        <h1 className="flex-1 text-center">Grievance Portal</h1>
        <NotificationBell onClick={onNotificationClick} role="citizen" />
      </div>
    </header>
  );
}