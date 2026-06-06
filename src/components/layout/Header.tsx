'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/providers/ThemeProvider';
import {
  Menu, Bell, Sun, Moon, Search, ChevronDown,
  User, Settings, LogOut, CheckCircle, AlertCircle,
  Info, X, Clock
} from 'lucide-react';

interface Notification {
  id: string;
  type: 'success' | 'warning' | 'info';
  title: string;
  body: string;
  time: string;
  read: boolean;
}

const INITIAL_NOTIFICATIONS: Notification[] = [
  { id: '1', type: 'success', title: 'Certificate Issued', body: 'COC-A4F7B2 issued to Abebe Girma', time: '2m ago', read: false },
  { id: '2', type: 'warning', title: 'Offline Sync Pending', body: '3 practical exam sessions awaiting sync', time: '15m ago', read: false },
  { id: '3', type: 'info', title: 'New Candidates', body: '12 new candidates registered today', time: '1h ago', read: false },
  { id: '4', type: 'success', title: 'Theory Exam Passed', body: 'Tigist Haile passed with score 84%', time: '2h ago', read: true },
  { id: '5', type: 'warning', title: 'Payment Pending', body: 'Payment confirmation pending for 4 candidates', time: '3h ago', read: true },
];

const PAGE_TITLES: Record<string, string> = {
  '/candidate/dashboard': 'Dashboard',
  '/candidate': 'Candidates',
  '/exams': 'Exams',
  '/certificates': 'Certificates',
  '/school/candidates': 'Schools',
  '/payments': 'Payments',
  '/payouts': 'Payouts',
  '/admin/tenants': 'Tenant Management',
  '/admin/users': 'Users & Roles',
  '/audit': 'Audit Log',
  '/reports': 'Reports',
  '/settings': 'Settings',
};

export default function Header({ onMenuClick }: { onMenuClick: () => void }) {
  const pathname = usePathname();
  const { theme, toggle } = useTheme();
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const notifRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const pageTitle = PAGE_TITLES[pathname] ?? 'COC Platform';

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setShowNotifications(false);
      if (userRef.current && !userRef.current.contains(e.target as Node)) setShowUserMenu(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function markAllRead() {
    setNotifications((n) => n.map((item) => ({ ...item, read: true })));
  }

  function dismissNotification(id: string) {
    setNotifications((n) => n.filter((item) => item.id !== id));
  }

  const NotifIcon = ({ type }: { type: Notification['type'] }) => {
    if (type === 'success') return <CheckCircle size={14} className="text-emerald-500" />;
    if (type === 'warning') return <AlertCircle size={14} className="text-amber-500" />;
    return <Info size={14} className="text-blue-500" />;
  };

  return (
    <header className="h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700/60 flex items-center px-4 gap-3 sticky top-0 z-30 flex-shrink-0">
      {/* Mobile menu */}
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-gray-800"
      >
        <Menu size={20} />
      </button>

      {/* Page title */}
      <div className="flex-1 min-w-0">
        <h1 className="text-base font-semibold text-gray-900 dark:text-white truncate">{pageTitle}</h1>
        <p className="text-xs text-gray-400 dark:text-gray-500 hidden sm:block">
          {new Date().toLocaleDateString('en-ET', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>

      {/* Search bar (desktop) */}
      <div className="hidden md:flex items-center gap-2 bg-gray-100 dark:bg-gray-800 rounded-lg px-3 py-2 w-56">
        <Search size={15} className="text-gray-400 flex-shrink-0" />
        <input
          type="text"
          placeholder="Search..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="bg-transparent text-sm text-gray-700 dark:text-gray-200 placeholder-gray-400 outline-none w-full"
        />
      </div>

      {/* Mobile search toggle */}
      <button
        onClick={() => setShowSearch(!showSearch)}
        className="md:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
      >
        <Search size={18} />
      </button>

      {/* Theme toggle */}
      <button
        onClick={toggle}
        className="p-2 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-gray-800 transition-colors"
        title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        {theme === 'dark' ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} />}
      </button>

      {/* Notifications */}
      <div className="relative" ref={notifRef}>
        <button
          onClick={() => { setShowNotifications(!showNotifications); setShowUserMenu(false); }}
          className="relative p-2 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-gray-800 transition-colors"
        >
          <Bell size={18} />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-amber-500 rounded-full flex items-center justify-center text-white text-[9px] font-bold leading-none">
              {unreadCount}
            </span>
          )}
        </button>

        {showNotifications && (
          <div className="absolute right-0 top-12 w-80 bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 z-50 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-800">
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">Notifications</p>
                {unreadCount > 0 && <p className="text-xs text-gray-400">{unreadCount} unread</p>}
              </div>
              {unreadCount > 0 && (
                <button onClick={markAllRead} className="text-xs text-amber-600 dark:text-amber-400 hover:underline font-medium">
                  Mark all read
                </button>
              )}
            </div>
            <div className="max-h-72 overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-8 text-gray-400">
                  <Bell size={24} className="mb-2 opacity-40" />
                  <p className="text-sm">No notifications</p>
                </div>
              ) : (
                notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`flex items-start gap-3 px-4 py-3 border-b border-gray-50 dark:border-gray-800/60 hover:bg-gray-50 dark:hover:bg-gray-800/50 group transition-colors ${!n.read ? 'bg-amber-50/40 dark:bg-amber-950/20' : ''}`}
                  >
                    <div className="mt-0.5 flex-shrink-0"><NotifIcon type={n.type} /></div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-xs font-medium truncate ${!n.read ? 'text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400'}`}>{n.title}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-500 truncate mt-0.5">{n.body}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Clock size={10} className="text-gray-300" />
                        <p className="text-[10px] text-gray-400">{n.time}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => dismissNotification(n.id)}
                      className="opacity-0 group-hover:opacity-100 p-0.5 rounded text-gray-300 hover:text-gray-500 flex-shrink-0"
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))
              )}
            </div>
            <div className="px-4 py-2.5 border-t border-gray-100 dark:border-gray-800">
              <button className="text-xs text-amber-600 dark:text-amber-400 hover:underline font-medium w-full text-center">
                View all notifications
              </button>
            </div>
          </div>
        )}
      </div>

      {/* User menu */}
      <div className="relative" ref={userRef}>
        <button
          onClick={() => { setShowUserMenu(!showUserMenu); setShowNotifications(false); }}
          className="flex items-center gap-2 pl-2 pr-1 py-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
            AB
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-xs font-semibold text-gray-900 dark:text-white leading-tight">Abelti Beshana</p>
            <p className="text-[10px] text-gray-400 leading-tight">Platform Admin</p>
          </div>
          <ChevronDown size={14} className="text-gray-400 hidden sm:block" />
        </button>

        {showUserMenu && (
          <div className="absolute right-0 top-12 w-52 bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 z-50 overflow-hidden py-1">
            <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
              <p className="text-sm font-semibold text-gray-900 dark:text-white">Abelti Beshana</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">abelti.beshana.belay@gmail.com</p>
            </div>
            <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              <User size={15} className="text-gray-400" />
              Profile
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              <Settings size={15} className="text-gray-400" />
              Preferences
            </button>
            <div className="border-t border-gray-100 dark:border-gray-800 mt-1 pt-1">
              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors">
                <LogOut size={15} />
                Sign out
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Mobile search bar (expanded) */}
      {showSearch && (
        <div className="absolute top-full left-0 right-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-4 py-3 md:hidden z-40">
          <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 rounded-lg px-3 py-2">
            <Search size={15} className="text-gray-400" />
            <input
              autoFocus
              type="text"
              placeholder="Search candidates, exams, certificates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-sm text-gray-700 dark:text-gray-200 placeholder-gray-400 outline-none flex-1"
            />
            <button onClick={() => setShowSearch(false)} className="text-gray-400 hover:text-gray-600">
              <X size={15} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
