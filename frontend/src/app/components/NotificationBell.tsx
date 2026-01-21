import { Bell } from 'lucide-react';
import { useState, useEffect } from 'react';

interface NotificationBellProps {
  onClick: () => void;
  role?: 'citizen' | 'admin' | 'superadmin';
}

export function NotificationBell({ onClick, role = 'citizen' }: NotificationBellProps) {
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    loadUnreadCount();
    
    // Poll for new notifications every 30 seconds
    const interval = setInterval(loadUnreadCount, 30000);
    return () => clearInterval(interval);
  }, [role]);

  const loadUnreadCount = () => {
    let storageKey = 'userNotifications';
    if (role === 'admin') storageKey = 'adminNotifications';
    if (role === 'superadmin') storageKey = 'superAdminNotifications';
    
    const notifications = JSON.parse(localStorage.getItem(storageKey) || '[]');
    const unread = notifications.filter((n: any) => !n.isRead).length;
    setUnreadCount(unread);
  };

  return (
    <button
      onClick={onClick}
      className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
      title="Notifications"
    >
      <Bell size={24} className={role === 'citizen' ? 'text-gray-700' : role === 'admin' ? 'text-blue-700' : 'text-purple-700'} />
      {unreadCount > 0 && (
        <span className="absolute top-0 right-0 w-5 h-5 bg-red-600 text-white text-xs flex items-center justify-center rounded-full border-2 border-white">
          {unreadCount > 9 ? '9+' : unreadCount}
        </span>
      )}
    </button>
  );
}
