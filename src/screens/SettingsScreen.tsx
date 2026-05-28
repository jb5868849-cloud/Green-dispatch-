import React from 'react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { BottomNavigation } from '../components/BottomNavigation';
import { 
  Settings2, Sun, Moon, Languages, Bell, LogOut, 
  HelpCircle, ShieldCheck, Mail, Info, Trash, Check 
} from 'lucide-react';
import { COLORS } from '../constants';

export const SettingsScreen: React.FC = () => {
  const { 
    theme, 
    setTheme, 
    language, 
    setLanguage, 
    notifications, 
    markNotificationRead, 
    cleanNotifications,
    navigate
  } = useApp();

  const { logout } = useAuth();

  const isDark = theme === 'dark';

  const handleLogout = () => {
    logout();
    navigate('SPLASH');
  };

  const getNotificationIcon = (type: string) => {
    switch(type) {
      case 'status_update': return '🚙';
      case 'chat_message': return '💬';
      case 'payment_completed': return '💰';
      default: return '🔔';
    }
  };

  return (
    <div className={`flex flex-col h-full select-none ${isDark ? 'bg-gray-950 text-white' : 'bg-gray-50 text-gray-950'}`}>
      
      {/* Upper Navigation Tracker Header */}
      <div className={`p-4 border-b flex items-center justify-between transition-colors ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-emerald-50'}`}>
        <div className="text-left">
          <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-600">
            System Preferences
          </span>
          <h2 className="text-xl font-black">Preferences</h2>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-3xl bg-emerald-600/10 text-emerald-600">
          <Settings2 className="w-5 h-5" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        
        {/* Toggle Dark mode */}
        <div className={`p-4 rounded-xl border flex items-center justify-between ${isDark ? 'bg-gray-900 border-gray-850' : 'bg-white border-emerald-50 shadow-sm'}`}>
          <div className="flex items-center gap-3 text-left">
            <div className={`p-2 rounded-lg ${isDark ? 'bg-gray-805 bg-gray-800 text-amber-500' : 'bg-amber-100 text-amber-600'}`}>
              {isDark ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </div>
            <div>
              <h4 className="text-xs font-black">Visual Theme</h4>
              <span className="text-[9.5px] text-gray-450">Switch light and eye-safe modes</span>
            </div>
          </div>
          <button
            id="theme-toggler"
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            className={`w-12 h-6.5 rounded-full p-1 transition-all flex border items-center ${isDark ? 'bg-emerald-650 bg-emerald-700 border-emerald-500 justify-end' : 'bg-gray-200 border-gray-100 justify-start'}`}
          >
            <div className="w-4.5 h-4.5 rounded-full bg-white shadow-md" />
          </button>
        </div>

        {/* Ghana Language Dropdown selector */}
        <div className={`p-4 rounded-xl border space-y-3 text-left ${isDark ? 'bg-gray-900 border-gray-850' : 'bg-white border-emerald-50 shadow-sm'}`}>
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${isDark ? 'bg-gray-800 text-blue-400' : 'bg-blue-100 text-blue-600'}`}>
              <Languages className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-black">Localization Accent</h4>
              <span className="text-[9.5px] text-gray-450 font-sans">Toggle Ghanaian colloquial interfaces</span>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-1.5 pt-1 text-[10.5px] font-bold">
            {[
              { id: 'en' as const, label: 'English' },
              { id: 'twi' as const, label: 'Twi' },
              { id: 'ga' as const, label: 'Ga' },
              { id: 'fr' as const, label: 'Français' }
            ].map(lang => (
              <button
                id={`lang-sel-${lang.id}`}
                key={lang.id}
                onClick={() => setLanguage(lang.id)}
                className={`py-1.5 rounded-lg border-2 text-center transition-all cursor-pointer ${language === lang.id ? 'border-emerald-600 text-emerald-600 font-black bg-emerald-500/5' : (isDark ? 'border-gray-800 bg-gray-950 text-gray-500' : 'border-gray-200 bg-gray-50 text-gray-600')}`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>

        {/* Real-time Push Notifications Log Center (Simulates push delivery) */}
        <div className={`p-4 rounded-xl border space-y-3 text-left ${isDark ? 'bg-gray-900 border-gray-850' : 'bg-white border-emerald-50 shadow-sm'}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${isDark ? 'bg-gray-800 text-emerald-400' : 'bg-emerald-100 text-emerald-600'}`}>
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-black">E-Notifications Board</h4>
                <span className="text-[9.5px] text-gray-450">Active SMS and push message records</span>
              </div>
            </div>

            {notifications.length > 0 && (
              <button 
                id="clear-notifications"
                onClick={cleanNotifications}
                className="text-red-500 hover:text-red-400 flex items-center p-0.5"
              >
                <Trash className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* List items */}
          <div className="space-y-2 max-h-[175px] overflow-y-auto pt-1">
            {notifications.length === 0 ? (
              <div className="text-center py-5 text-[10px] text-gray-500">
                <span>Notification board is clean.</span>
              </div>
            ) : (
              notifications.map(notif => (
                <div 
                  id={`notif-${notif.id}`}
                  key={notif.id}
                  onClick={() => markNotificationRead(notif.id)}
                  className={`p-2 rounded-lg border flex items-start gap-2.5 transition-all text-left cursor-pointer ${notif.isRead ? 'opacity-55' : 'border-l-4 border-l-emerald-500'} ${isDark ? 'bg-gray-950 border-gray-850' : 'bg-gray-50 border-gray-150'}`}
                >
                  <span className="text-sm shrink-0 mt-0.5">{getNotificationIcon(notif.type)}</span>
                  <div className="flex-1 min-w-0">
                    <h5 className="text-[10.5px] font-black truncate">{notif.title}</h5>
                    <p className="text-[9.5px] text-gray-500 leading-snug">{notif.body}</p>
                    <span className="text-[8px] text-gray-450 block font-mono mt-0.5">
                      {new Date(notif.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  {!notif.isRead && (
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 self-center shrink-0" />
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Support panel */}
        <div className={`p-4 rounded-xl border space-y-2 text-left text-xs ${isDark ? 'bg-gray-900 border-gray-850' : 'bg-white border-emerald-50 shadow-sm'}`}>
          <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-600 block">Help & Environmental Support</span>
          <div className="space-y-1.5 font-medium">
            <a href="mailto:support@greendispatch.gh" className="flex items-center gap-2 text-gray-500 hover:text-emerald-500">
              <Mail className="w-4 h-4 text-emerald-500" />
              <span>support@greendispatch.gh</span>
            </a>
            <div className="flex items-center gap-2 text-gray-500">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>EPA Accredited Platform (v25)</span>
            </div>
          </div>
        </div>

        {/* Logout session item */}
        <div className="pt-2">
          <button
            id="settings-logout-btn"
            onClick={handleLogout}
            className="w-full py-3 px-5 rounded-xl border border-dashed border-red-500 hover:bg-red-500/5 text-red-500 font-bold flex items-center justify-center gap-2 transition-transform active:scale-95 text-xs"
          >
            <LogOut className="w-4 h-4" />
            <span>Terminate GreenDispatch Session</span>
          </button>
        </div>

      </div>

      <BottomNavigation />

    </div>
  );
};
