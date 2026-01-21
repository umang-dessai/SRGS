import { useState, useEffect } from 'react';
import { ArrowLeft, Bell, CheckCircle, AlertCircle, Info, Clock, Filter, Check } from 'lucide-react';

interface Notification {
  id: string;
  complaintId: string;
  title: string;
  message: string;
  type: 'status_update' | 'admin_remark' | 'reopen_approved' | 'reopen_rejected' | 'sla_breach' | 'info';
  isRead: boolean;
  timestamp: string;
}

interface NotificationsScreenProps {
  onBack: () => void;
  onNavigateToComplaint: (complaintId: string) => void;
}

export function NotificationsScreen({ onBack, onNavigateToComplaint }: NotificationsScreenProps) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const [showFilterMenu, setShowFilterMenu] = useState(false);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = () => {
    const stored = localStorage.getItem('userNotifications');
    if (stored) {
      setNotifications(JSON.parse(stored));
    } else {
      // Initialize with sample notifications
      const sampleNotifications: Notification[] = [
        {
          id: 'NOTIF001',
          complaintId: 'GRS2024001',
          title: 'Complaint Validated',
          message: 'Your complaint regarding potholes has been validated and forwarded to the concerned team.',
          type: 'status_update',
          isRead: false,
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 'NOTIF002',
          complaintId: 'GRS2024002',
          title: 'Admin Remark Added',
          message: 'The admin has added a remark to your complaint. Please check for updates.',
          type: 'admin_remark',
          isRead: false,
          timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 'NOTIF003',
          complaintId: 'GRS2024003',
          title: 'Complaint Resolved',
          message: 'Your complaint has been marked as resolved. Please provide your feedback.',
          type: 'status_update',
          isRead: true,
          timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
        }
      ];
      localStorage.setItem('userNotifications', JSON.stringify(sampleNotifications));
      setNotifications(sampleNotifications);
    }
  };

  const handleMarkAsRead = (notificationId: string) => {
    const updated = notifications.map(n => 
      n.id === notificationId ? { ...n, isRead: true } : n
    );
    setNotifications(updated);
    localStorage.setItem('userNotifications', JSON.stringify(updated));
  };

  const handleMarkAllAsRead = () => {
    const updated = notifications.map(n => ({ ...n, isRead: true }));
    setNotifications(updated);
    localStorage.setItem('userNotifications', JSON.stringify(updated));
  };

  const handleNotificationClick = (notification: Notification) => {
    handleMarkAsRead(notification.id);
    onNavigateToComplaint(notification.complaintId);
  };

  const getFilteredNotifications = () => {
    if (filter === 'unread') {
      return notifications.filter(n => !n.isRead);
    }
    return notifications;
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'status_update':
        return <CheckCircle size={20} className="text-green-600" />;
      case 'admin_remark':
        return <Info size={20} className="text-blue-600" />;
      case 'reopen_approved':
        return <CheckCircle size={20} className="text-green-600" />;
      case 'reopen_rejected':
        return <AlertCircle size={20} className="text-red-600" />;
      case 'sla_breach':
        return <Clock size={20} className="text-orange-600" />;
      default:
        return <Bell size={20} className="text-gray-600" />;
    }
  };

  const getTimeAgo = (timestamp: string) => {
    const now = new Date();
    const notifTime = new Date(timestamp);
    const diffMs = now.getTime() - notifTime.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return notifTime.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  };

  const filteredNotifications = getFilteredNotifications();
  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 sticky top-0 z-10 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <ArrowLeft size={24} />
            </button>
            <div>
              <h1 className="text-2xl mb-1">Notifications</h1>
              {unreadCount > 0 && (
                <p className="text-blue-100 text-sm">{unreadCount} unread</p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <button
                onClick={handleMarkAllAsRead}
                className="flex items-center gap-2 px-3 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors text-sm"
              >
                <Check size={16} />
                Mark all read
              </button>
            )}
            <button
              onClick={() => setShowFilterMenu(!showFilterMenu)}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors relative"
            >
              <Filter size={20} />
            </button>
          </div>
        </div>

        {/* Filter Menu */}
        {showFilterMenu && (
          <div className="absolute right-6 top-20 bg-white rounded-lg shadow-xl p-2 min-w-[160px] z-20">
            <button
              onClick={() => {
                setFilter('all');
                setShowFilterMenu(false);
              }}
              className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                filter === 'all' ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              All Notifications
            </button>
            <button
              onClick={() => {
                setFilter('unread');
                setShowFilterMenu(false);
              }}
              className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                filter === 'unread' ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              Unread Only
            </button>
          </div>
        )}

        {/* Filter Chips */}
        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-full text-sm transition-colors ${
              filter === 'all'
                ? 'bg-white text-blue-600'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            All ({notifications.length})
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`px-4 py-2 rounded-full text-sm transition-colors ${
              filter === 'unread'
                ? 'bg-white text-blue-600'
                : 'bg-white/20 text-white hover:bg-white/30'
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
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Bell size={32} className="text-gray-400" />
            </div>
            <h3 className="text-lg mb-2 text-gray-900">
              {filter === 'unread' ? 'No unread notifications' : 'No notifications yet'}
            </h3>
            <p className="text-gray-600 text-sm">
              {filter === 'unread'
                ? 'All caught up! Check back later for updates.'
                : "You'll be notified about complaint updates here."}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredNotifications.map(notification => (
              <button
                key={notification.id}
                onClick={() => handleNotificationClick(notification)}
                className={`w-full text-left bg-white rounded-xl shadow-sm p-4 transition-all hover:shadow-md ${
                  !notification.isRead ? 'border-l-4 border-blue-600' : 'border-l-4 border-transparent'
                }`}
              >
                <div className="flex gap-3">
                  <div className="flex-shrink-0 mt-1">
                    {getNotificationIcon(notification.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className={`text-sm ${!notification.isRead ? 'font-semibold text-gray-900' : 'text-gray-900'}`}>
                        {notification.title}
                      </h3>
                      <span className="text-xs text-gray-500 ml-2 flex-shrink-0">
                        {getTimeAgo(notification.timestamp)}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      {notification.message}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-blue-600 font-medium">
                        #{notification.complaintId}
                      </span>
                      {!notification.isRead && (
                        <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                      )}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
