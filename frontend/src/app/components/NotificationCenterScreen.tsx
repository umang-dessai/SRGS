import { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  CheckCircle, 
  Clock, 
  FileText, 
  AlertTriangle, 
  Ban,
  Star,
  MessageSquare,
  Trash2,
  CheckCheck,
  Filter,
  Bell
} from 'lucide-react';

interface Notification {
  id: string;
  complaintId?: string;
  appealId?: string;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
  timestamp: string;
}

interface NotificationCenterScreenProps {
  onBack: () => void;
  onNavigate?: (screen: string, data?: any) => void;
  role?: 'citizen' | 'admin' | 'superadmin';
}

export function NotificationCenterScreen({ onBack, onNavigate, role = 'citizen' }: NotificationCenterScreenProps) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  useEffect(() => {
    loadNotifications();
  }, [role]);

  const loadNotifications = () => {
    let storageKey = 'userNotifications';
    if (role === 'admin') storageKey = 'adminNotifications';
    if (role === 'superadmin') storageKey = 'superAdminNotifications';
    
    const stored = localStorage.getItem(storageKey);
    if (stored) {
      setNotifications(JSON.parse(stored));
    }
  };

  const saveNotifications = (updated: Notification[]) => {
    let storageKey = 'userNotifications';
    if (role === 'admin') storageKey = 'adminNotifications';
    if (role === 'superadmin') storageKey = 'superAdminNotifications';
    
    localStorage.setItem(storageKey, JSON.stringify(updated));
    setNotifications(updated);
  };

  const markAsRead = (id: string) => {
    const updated = notifications.map(n => 
      n.id === id ? { ...n, isRead: true } : n
    );
    saveNotifications(updated);
  };

  const markAllAsRead = () => {
    const updated = notifications.map(n => ({ ...n, isRead: true }));
    saveNotifications(updated);
  };

  const deleteNotification = (id: string) => {
    const updated = notifications.filter(n => n.id !== id);
    saveNotifications(updated);
  };

  const clearAll = () => {
    if (confirm('Are you sure you want to clear all notifications?')) {
      saveNotifications([]);
    }
  };

  const handleNotificationClick = (notification: Notification) => {
    // Mark as read
    if (!notification.isRead) {
      markAsRead(notification.id);
    }

    // Navigate to relevant screen
    if (onNavigate) {
      if (notification.complaintId) {
        onNavigate('complaint-details', { complaintId: notification.complaintId });
      } else if (notification.type === 'feedback_request') {
        onNavigate('feedback', { complaintId: notification.complaintId });
      } else if (notification.appealId) {
        // For super admin - navigate to appeals screen
        onNavigate('appeals', { appealId: notification.appealId });
      }
    }
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'resolved':
        return { Icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-100' };
      case 'in_progress':
      case 'status_update':
        return { Icon: Clock, color: 'text-blue-600', bg: 'bg-blue-100' };
      case 'submitted':
        return { Icon: FileText, color: 'text-gray-600', bg: 'bg-gray-100' };
      case 'rejected':
        return { Icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-100' };
      case 'feedback_request':
        return { Icon: Star, color: 'text-yellow-600', bg: 'bg-yellow-100' };
      case 'ban_warning':
      case 'banned':
        return { Icon: Ban, color: 'text-red-600', bg: 'bg-red-100' };
      case 'appeal_submitted':
      case 'appeal_approved':
      case 'appeal_rejected':
        return { Icon: MessageSquare, color: 'text-purple-600', bg: 'bg-purple-100' };
      case 'new_assignment':
        return { Icon: FileText, color: 'text-blue-600', bg: 'bg-blue-100' };
      case 'high_priority':
        return { Icon: AlertTriangle, color: 'text-orange-600', bg: 'bg-orange-100' };
      case 'system_alert':
        return { Icon: Bell, color: 'text-indigo-600', bg: 'bg-indigo-100' };
      default:
        return { Icon: Bell, color: 'text-gray-600', bg: 'bg-gray-100' };
    }
  };

  const getFilteredNotifications = () => {
    let filtered = notifications;
    if (filter === 'unread') {
      filtered = filtered.filter(n => !n.isRead);
    }
    return filtered.sort((a, b) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  };

  const filteredNotifications = getFilteredNotifications();
  const unreadCount = notifications.filter(n => !n.isRead).length;

  const getTimeAgo = (timestamp: string) => {
    const now = new Date();
    const notifTime = new Date(timestamp);
    const diffMs = now.getTime() - notifTime.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return notifTime.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className={`sticky top-0 z-10 shadow-sm ${
        role === 'citizen' ? 'bg-gradient-to-r from-blue-600 to-blue-700' :
        role === 'admin' ? 'bg-gradient-to-r from-blue-600 to-blue-700' :
        'bg-gradient-to-r from-purple-600 to-purple-700'
      } text-white p-4`}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <ArrowLeft size={24} />
            </button>
            <div>
              <h1 className="text-xl">Notifications</h1>
              <p className="text-sm opacity-90">
                {unreadCount > 0 ? `${unreadCount} unread` : 'All caught up!'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                title="Mark all as read"
              >
                <CheckCheck size={20} />
              </button>
            )}
            {notifications.length > 0 && (
              <button
                onClick={clearAll}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                title="Clear all"
              >
                <Trash2 size={20} />
              </button>
            )}
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'all'
                ? 'bg-white/30'
                : 'bg-white/10 hover:bg-white/20'
            }`}
          >
            All ({notifications.length})
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'unread'
                ? 'bg-white/30'
                : 'bg-white/10 hover:bg-white/20'
            }`}
          >
            Unread ({unreadCount})
          </button>
        </div>
      </div>

      {/* Notifications List */}
      <div className="p-4">
        {filteredNotifications.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <Bell size={64} className="text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg mb-2 text-gray-900">No notifications</h3>
            <p className="text-gray-600 text-sm">
              {filter === 'unread'
                ? "You've read all your notifications!"
                : "You don't have any notifications yet."}
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {filteredNotifications.map(notification => {
              const { Icon, color, bg } = getNotificationIcon(notification.type);
              
              return (
                <div
                  key={notification.id}
                  onClick={() => handleNotificationClick(notification)}
                  className={`bg-white rounded-xl shadow-sm p-4 cursor-pointer transition-all hover:shadow-md ${
                    !notification.isRead ? 'border-l-4 border-blue-600' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-12 h-12 ${bg} rounded-full flex items-center justify-center flex-shrink-0`}>
                      <Icon size={24} className={color} />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className={`font-medium ${!notification.isRead ? 'text-gray-900' : 'text-gray-700'}`}>
                          {notification.title}
                        </h3>
                        {!notification.isRead && (
                          <span className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0 mt-2"></span>
                        )}
                      </div>
                      <p className={`text-sm mb-2 ${!notification.isRead ? 'text-gray-700' : 'text-gray-600'}`}>
                        {notification.message}
                      </p>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-gray-500 flex items-center gap-1">
                          <Clock size={12} />
                          {getTimeAgo(notification.timestamp)}
                        </p>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteNotification(notification.id);
                          }}
                          className="p-1 hover:bg-gray-100 rounded transition-colors"
                          title="Delete notification"
                        >
                          <Trash2 size={14} className="text-gray-400" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
