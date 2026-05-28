import React from 'react';
import { useApp } from '../context/AppContext';
import { Home, ClipboardList, User, Settings, AlertCircle } from 'lucide-react';
import { COLORS } from '../constants';

export const BottomNavigation: React.FC = () => {
  const { theme, activeTab, navigate, unreadMessageCount, notifications } = useApp();

  const isDark = theme === 'dark';
  
  // Calculate unread general notifications
  const unreadNotificationsCount = notifications.filter(n => !n.isRead).length;

  const tabs = [
    { id: 'home' as const, label: 'Home', screen: 'HOME', icon: Home },
    { 
      id: 'history' as const, 
      label: 'Borla History', 
      screen: 'HISTORY', 
      icon: ClipboardList,
    },
    { 
      id: 'profile' as const, 
      label: 'My Account', 
      screen: 'PROFILE', 
      icon: User,
    },
    { 
      id: 'settings' as const, 
      label: 'Setup', 
      screen: 'SETTINGS', 
      icon: Settings,
      badge: unreadNotificationsCount > 0 ? unreadNotificationsCount : undefined 
    }
  ];

  return (
    <div className={`flex items-center justify-around h-16 border-t-2 rounded-t-2xl px-2 relative z-10 select-none transition-colors ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-emerald-50'}`}>
      {tabs.map(tab => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <button
            id={`tab-button-${tab.id}`}
            key={tab.id}
            onClick={() => navigate(tab.screen)}
            className="flex flex-col items-center justify-center flex-1 h-full py-1 relative focus:outline-none transition-transform active:scale-95 duration-100"
          >
            {/* Active Glow background */}
            {isActive && (
              <span className={`absolute top-0 w-8 h-1 rounded-full ${isDark ? 'bg-emerald-400' : 'bg-emerald-600'}`} />
            )}

            <div className={`p-1 relative transition-all duration-200 ${isActive ? (isDark ? 'text-emerald-400 scale-110' : 'text-emerald-600 scale-110') : (isDark ? 'text-gray-500' : 'text-gray-400')}`}>
              <Icon className="w-5 h-5 stroke-[2.2]" />
              
              {/* Badges representation */}
              {tab.id === 'home' && unreadMessageCount > 0 && (
                <span className="absolute -top-1 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white ring-2 ring-white">
                  {unreadMessageCount}
                </span>
              )}

              {tab.badge && (
                <span className="absolute -top-1 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-yellow-500 text-[9px] font-bold text-gray-900 ring-2 ring-white animate-pulse">
                  {tab.badge}
                </span>
              )}
            </div>

            <span className={`text-[10px] font-bold tracking-tight transform transition-colors mt-0.5 ${isActive ? (isDark ? 'text-emerald-300' : 'text-emerald-800') : (isDark ? 'text-gray-500 font-medium' : 'text-gray-450')}`}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};
