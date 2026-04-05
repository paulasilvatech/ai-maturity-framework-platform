'use client';

import { useState, useEffect } from 'react';
import { Bell, X, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { notifications as notificationsApi } from '@/lib/api';

interface Notification {
  id: string;
  type: string;
  message: string;
  time: string;
  read: boolean;
}

export function NotificationsPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [notificationList, setNotificationList] = useState<Notification[]>([]);

  useEffect(() => {
    notificationsApi.list()
      .then(data => {
        setNotificationList(data.map(n => ({
          id: n.id,
          type: n.notificationType,
          message: `${n.notificationType.replace(/_/g, ' ')} — ${n.recipientEmail}`,
          time: new Date(n.createdAt).toLocaleString(),
          read: n.status === 'sent',
        })));
      })
      .catch(() => {});
  }, [isOpen]); // Refresh when panel opens

  const unreadCount = notificationList.filter(n => !n.read).length;
  const notifications = notificationList;

  const getIcon = (type: string) => {
    switch (type) {
      case 'session_completed': return <CheckCircle2 size={16} className="text-emerald-500" />;
      case 'session_reminder_24h': return <Clock size={16} className="text-amber-500" />;
      default: return <AlertCircle size={16} className="text-blue-500" />;
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 relative cursor-pointer transition-colors focus:ring-2 focus:ring-blue-500 focus:outline-none"
        aria-label={`Notifications${unreadCount > 0 ? `, ${unreadCount} unread` : ''}`}
        aria-expanded={isOpen}
        aria-haspopup="true"
        title="Notifications"
      >
        <Bell size={18} />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl border border-slate-200 shadow-xl z-50 overflow-hidden" role="status" aria-live="polite" aria-label="Notifications panel">
            <div className="flex items-center justify-between p-4 border-b border-slate-100">
              <h3 className="text-sm font-semibold text-slate-900">Notifications</h3>
              <button onClick={() => setIsOpen(false)} aria-label="Close notifications" className="p-1 hover:bg-slate-100 rounded-lg text-slate-400 focus:ring-2 focus:ring-blue-500 focus:outline-none">
                <X size={16} />
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="p-6 text-center">
                  <Bell size={32} className="text-slate-200 mx-auto mb-2" />
                  <p className="text-xs text-slate-400">No notifications yet</p>
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {notifications.map(n => (
                    <div key={n.id} className={cn('p-4 hover:bg-slate-50 cursor-pointer', !n.read && 'bg-blue-50/30')}>
                      <div className="flex items-start gap-3">
                        {getIcon(n.type)}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-slate-800">{n.message}</p>
                          <p className="text-[10px] text-slate-400 mt-1">{n.time}</p>
                        </div>
                        {!n.read && <div className="w-2 h-2 rounded-full bg-blue-500 shrink-0 mt-1.5" />}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
