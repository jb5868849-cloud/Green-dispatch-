import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { BottomNavigation } from '../components/BottomNavigation';
import { User, Mail, Phone, Wallet, Smartphone, ShieldCheck, CheckCircle } from 'lucide-react';

export const ProfileScreen: React.FC = () => {
  const { user, updateProfile } = useAuth();
  const { theme, showCustomToast } = useApp();

  const [name, setName] = useState(user?.fullName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [momoProvider, setMomoProvider] = useState<'MTN' | 'Telecel' | 'AirtelTigo'>(user?.momoProvider || 'MTN');
  const [momoNo, setMomoNo] = useState(user?.momoNumber || '');
  
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setLoading(true);
    await updateProfile(name, email, momoProvider, momoNo);
    setLoading(false);
    
    setSaved(true);
    showCustomToast("Profile Verified! ✨", "Your Ghana dispatcher settings have been synced successfully.");
    setTimeout(() => setSaved(false), 2500);
  };

  const isDark = theme === 'dark';

  return (
    <div className={`flex flex-col h-full select-none ${isDark ? 'bg-gray-950 text-white' : 'bg-gray-50 text-gray-950'}`}>
      
      {/* Upper Navigation Tracker Header */}
      <div className={`p-4 border-b flex items-center justify-between transition-colors ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-emerald-50'}`}>
        <div className="text-left">
          <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-600">
            Account Preferences
          </span>
          <h2 className="text-xl font-black">My Profile</h2>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-3xl bg-emerald-600/10 text-emerald-600 text-lg">
          👤
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        
        {/* Eco points progress bar */}
        <div className={`p-4 rounded-2xl border text-left flex flex-col gap-2.5 ${isDark ? 'bg-emerald-950/15 border-emerald-900/40 text-emerald-350' : 'bg-emerald-50 border-emerald-100 text-emerald-900 shadow-sm'}`}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider">Ghana Eco loyalty points</span>
            <span className="text-xs font-black font-sans bg-emerald-600 text-white px-2 py-0.5 rounded-full">340 Points</span>
          </div>
          <div className="w-full bg-gray-250 dark:bg-emerald-950 h-2 rounded-full overflow-hidden">
            <div className="bg-emerald-500 h-full rounded-full" style={{ width: '68%' }} />
          </div>
          <p className="text-[10px] leading-relaxed">
            🌿 Keep Ghana Green! Accumulate 500 EcoPts (complete 2 more pickups) to redeem a free <strong className="font-bold underline">GH₵ 10 MTN MoMo / Telecel cash bonus voucher!</strong>
          </p>
        </div>

        {/* Profiles Update Form */}
        <form onSubmit={handleUpdate} className="space-y-3.5 text-left">
          
          <div className="space-y-1">
            <label className={`text-[10px] font-black tracking-widest uppercase ${isDark ? 'text-gray-405 text-gray-400' : 'text-gray-700'}`}>
              Full Name
            </label>
            <div className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl border ${isDark ? 'border-gray-800 bg-gray-900/60' : 'border-emerald-100 bg-white'}`}>
              <User className="w-4 h-4 text-emerald-600 shrink-0" />
              <input
                id="profile-name"
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-transparent text-xs font-semibold focus:outline-none focus:ring-0"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className={`text-[10px] font-black tracking-widest uppercase ${isDark ? 'text-gray-404 text-gray-400' : 'text-gray-700'}`}>
              Email Address
            </label>
            <div className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl border ${isDark ? 'border-gray-800 bg-gray-900/60' : 'border-emerald-100 bg-white'}`}>
              <Mail className="w-4 h-4 text-emerald-600 shrink-0" />
              <input
                id="profile-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent text-xs font-semibold focus:outline-none focus:ring-0 animate-none"
              />
            </div>
          </div>

          {/* Static Phone Number (Verified SIM) */}
          <div className="space-y-1">
            <label className={`text-[10px] font-black tracking-widest uppercase ${isDark ? 'text-gray-450' : 'text-gray-700'}`}>
              Verified Telephone SIM (Standard Key)
            </label>
            <div className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl border bg-gray-500/10 cursor-not-allowed`}>
              <Phone className="w-4 h-4 text-gray-500 shrink-0" />
              <input
                id="profile-phone-static"
                disabled
                type="text"
                value={user?.phoneNumber || '+233 24 555 1234'}
                className="w-full bg-transparent text-xs font-mono font-bold focus:outline-none text-gray-500"
              />
            </div>
          </div>

          {/* MoMo selection */}
          <div className="space-y-1.5">
            <label className={`text-[10px] font-black tracking-widest uppercase ${isDark ? 'text-gray-400' : 'text-gray-700'}`}>
              Preferred MoMo Network
            </label>
            <div className="grid grid-cols-3 gap-2 text-xs">
              {(['MTN', 'Telecel', 'AirtelTigo'] as const).map(p => (
                <button
                  id={`pref-momo-${p}`}
                  key={p}
                  type="button"
                  onClick={() => setMomoProvider(p)}
                  className={`py-2 px-1 rounded-xl border text-center font-bold tracking-tight transition-all select-none cursor-pointer ${momoProvider === p ? (isDark ? 'border-emerald-500 bg-emerald-950/25' : 'border-emerald-600 bg-emerald-50 text-emerald-900') : (isDark ? 'border-gray-800 bg-gray-900 text-gray-400' : 'border-gray-200 bg-white text-gray-500')}`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <label className={`text-[10px] font-black tracking-widest uppercase ${isDark ? 'text-gray-400' : 'text-gray-700'}`}>
              MoMo Account Number
            </label>
            <div className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl border ${isDark ? 'border-gray-800 bg-gray-900/60' : 'border-emerald-100 bg-white'}`}>
              <Smartphone className="w-4 h-4 text-emerald-600 shrink-0" />
              <input
                id="profile-momo-number"
                type="tel"
                maxLength={10}
                placeholder="0244123456"
                value={momoNo}
                onChange={(e) => setMomoNo(e.target.value)}
                className="w-full bg-transparent text-xs font-mono font-bold focus:outline-none focus:ring-0"
              />
            </div>
          </div>

          {/* Saved feedback */}
          {saved && (
            <div className="bg-emerald-500/10 text-emerald-500 p-3 text-xs font-bold rounded-xl flex items-center gap-2 animate-pulse text-left">
              <CheckCircle className="w-4 h-4" />
              <span>MoMo configurations updated fine!</span>
            </div>
          )}

          <button
            id="profile-save-btn"
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-6 rounded-xl shadow transition-transform active:scale-[0.98]"
          >
            {loading ? 'Saving Preferences...' : 'Update Eco Preferences'}
          </button>

        </form>

      </div>

      <BottomNavigation />

    </div>
  );
};
