import React from 'react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { MapSimulator } from '../components/MapSimulator';
import { BottomNavigation } from '../components/BottomNavigation';
import { MapPin, Compass, Trash2, Calendar, ShieldCheck, ArrowRight, Star, Settings } from 'lucide-react';
import { WASTE_CATEGORIES, GHANA_REGIONS } from '../constants';

export const HomeScreen: React.FC = () => {
  const { user } = useAuth();
  const { 
    theme, 
    mapCenter, 
    setMapCenterByRegion, 
    nearbyDrivers, 
    activeRequest, 
    navigate,
    etaMinutes,
    assignedDriver
  } = useApp();

  const isDark = theme === 'dark';

  return (
    <div className={`flex flex-col h-full select-none ${isDark ? 'bg-[#14221A] text-white' : 'bg-[#F9FAF7] text-[#2D332F]'}`}>
      
      {/* Top Banner & Profile Bar */}
      <div className={`px-4 pt-4 pb-3 flex items-center justify-between transition-colors border-b ${isDark ? 'bg-[#14221A] border-gray-800' : 'bg-white border-[#E8ECE0]'}`}>
        <div className="flex items-center gap-3 text-left">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#006B3F]">
            <img 
               src={user?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'} 
              alt="avatar" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <span className={`text-[10px] uppercase font-bold tracking-wider ${isDark ? 'text-gray-400' : 'text-[#717C75]'}`}>
              Ghana Waste Despatch
            </span>
            <h3 className="text-sm font-bold truncate max-w-[150px]">
              Hi, {user?.fullName.split(' ')[0] || 'Premium Guest'} 👋
            </h3>
          </div>
        </div>

        {/* Eco points indicators */}
        <div className="flex items-center gap-1.5 text-white px-2.5 py-1.5 rounded-full bg-[#006B3F] text-[10.5px] font-extrabold shadow-sm">
          <span>♻️ 340 EcoPts</span>
        </div>
      </div>

      {/* Main Map / Operations Area */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
        
        {/* Ghana Location switcher drop menu */}
        <div className="space-y-1 text-left">
          <label className={`text-[10px] font-black tracking-widest uppercase ${isDark ? 'text-gray-400 font-medium' : 'text-[#717C75]'}`}>
            Operating Ghana Region
          </label>
          <div className={`flex items-center gap-3 px-3 py-2 rounded-xl border transition-all ${isDark ? 'border-gray-800 bg-gray-900' : 'border-[#E8ECE0] bg-white'}`}>
            <MapPin className="w-4 h-4 text-[#006B3F] shrink-0" />
            <select
              id="region-selector"
              value={mapCenter.name.split(',')[0]}
              onChange={(e) => setMapCenterByRegion(e.target.value)}
              className="w-full bg-transparent text-xs font-semibold focus:outline-none focus:ring-0 border-none cursor-pointer text-[#2D332F] dark:text-white"
            >
              {GHANA_REGIONS.map(reg => (
                <option key={reg.name} value={reg.name} className={isDark ? 'bg-[#14221A] text-white' : 'bg-white text-[#2D332F]'}>
                  {reg.name} ({reg.city})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Map view section */}
        <div className="h-[220px] shrink-0">
          <MapSimulator />
        </div>

        {/* Nearby Drivers Indicator */}
        <div className={`px-3 py-2.5 rounded-xl text-left border flex items-center justify-between text-[11px] select-none ${isDark ? 'bg-[#006B3F]/20 border-[#006B3F]/40' : 'bg-[#F4F6F0] border-[#E8ECE0]'}`}>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#006B3F] animate-pulse" />
            <span className="text-[#2D332F] dark:text-white">Nearby dispatchers online:</span>
          </div>
          <span className="font-bold underline text-[#006B3F]">
            {nearbyDrivers.length} collectors active
          </span>
        </div>

        {/* Active Trip Sticky Bar if matched or searching */}
        {activeRequest && (
          <div 
            id="active-trip-sticky-bar"
            onClick={() => navigate('TRACKING')}
            className="bg-[#006B3F] active:bg-[#005230] text-white p-3.5 rounded-2xl shadow-md flex items-center justify-between cursor-pointer transform hover:scale-[1.01] transition-all animate-bounce"
            style={{ animationDuration: '3s' }}
          >
            <div className="flex items-center gap-3 text-left">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold text-lg">
                🚗
              </div>
              <div>
                <span className="text-[10px] text-emerald-100 font-bold uppercase tracking-wider">
                  Request Active ({activeRequest.status.replace('_', ' ')})
                </span>
                <h4 className="text-xs font-extrabold">
                  {activeRequest.status === 'searching' 
                    ? 'Connecting with nearby aboboyaas...' 
                    : `${assignedDriver?.fullName || 'Collector'} arrived / nearby (ETA ${etaMinutes}m)`}
                </h4>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 stroke-[3]" />
          </div>
        )}

        {/* Services / Waste Categories Menu */}
        <div className="space-y-2">
          <h4 className="text-xs font-black tracking-widest text-left uppercase text-[#717C75]">
            Request Waste Pickup
          </h4>
          <div className="grid grid-cols-2 gap-2 text-left">
            {WASTE_CATEGORIES.map(waste => (
              <button
                id={`waste-btn-${waste.id}`}
                key={waste.id}
                onClick={() => {
                  // Direct to request flow with preset type
                  navigate('REQUEST');
                }}
                className={`p-3 rounded-2xl border transition-all text-left flex flex-col justify-between h-[100px] hover:scale-[1.02] cursor-pointer ${isDark ? 'bg-gray-900 border-gray-800 hover:border-[#006B3F]' : 'bg-white border-[#E8ECE0] hover:border-[#006B3F] shadow-sm'}`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="text-xl">
                    {waste.id === 'organic' ? '🍏' : waste.id === 'plastic_recycling' ? '♻️' : waste.id === 'general_household' ? '🗑️' : waste.id === 'bulky_waste' ? '🪵' : '🔌'}
                  </span>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded font-black ${isDark ? 'bg-gray-800 text-[#006B3F]' : 'bg-[#F4F6F0] text-[#006B3F]'}`}>
                    Fr. GH₵{waste.basePrice}
                  </span>
                </div>
                <div>
                  <h3 className="text-xs font-extrabold truncate text-[#2D332F] dark:text-white">{waste.name}</h3>
                  <p className={`text-[9px] truncate ${isDark ? 'text-gray-400' : 'text-[#717C75]'}`}>
                    {waste.ghanaTerm}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Bottom Sticky action and mobile tab bar */}
      <BottomNavigation />

    </div>
  );
};
