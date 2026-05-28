import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { Leaf, ShieldAlert, ArrowRight, Truck } from 'lucide-react';
import { COLORS } from '../constants';

export const SplashScreen: React.FC = () => {
  const { theme, navigate } = useApp();
  const { user } = useAuth();
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    const t = setInterval(() => {
      setPulse(p => !p);
    }, 1500);
    return () => clearInterval(t);
  }, []);

  const handleGetStarted = () => {
    if (user) {
      navigate('HOME'); // Reconnect authenticated sessions directly
    } else {
      navigate('LOGIN');
    }
  };

  const isDark = theme === 'dark';

  return (
    <div className={`flex flex-col justify-between h-full p-6 text-center select-none ${isDark ? 'bg-[#14221A] text-white' : 'bg-[#F9FAF7] text-[#2D332F]'}`}>
      
      {/* Top Margin Decor */}
      <div className="flex justify-between items-center mt-2">
        <div className="flex items-center gap-1.5 font-bold text-xs uppercase tracking-widest text-[#006B3F]">
          <Leaf className="w-4 h-4 text-[#006B3F] animate-bounce" />
          <span>Accra Eco Network</span>
        </div>
        <div className="px-2 py-0.5 rounded text-[9px] font-bold font-mono bg-[#FFCC00] text-[#2D332F]">
          GHANA v1.2
        </div>
      </div>

      {/* Main Logo Card */}
      <div className="flex flex-col items-center my-auto gap-5">
        <div className={`relative p-8 rounded-full mb-3 flex items-center justify-center transition-all duration-500 ${isDark ? 'bg-[#006B3F]/20 border border-[#006B3F]/40' : 'bg-white shadow-md border border-[#E8ECE0]'}`}>
          <div className={`p-4 rounded-full bg-[#006B3F] text-white shadow-lg ${pulse ? 'scale-110' : 'scale-100'} transition-transform duration-1000`}>
            {/* Eco trash truck symbol */}
            <Truck className="w-16 h-16 stroke-[1.8] fill-[#F4F6F0]/10" />
          </div>
          <Leaf className="absolute top-4 right-4 w-7 h-7 text-[#006B3F]/70 fill-[#006B3F]/20 animate-pulse" />
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl font-black tracking-tight font-sans">
            Green<span className="text-[#006B3F]">Dispatch</span>
          </h1>
          <p className={`text-xs max-w-xs mx-auto leading-relaxed ${isDark ? 'text-gray-300' : 'text-[#717C75]'}`}>
            Call aboboyaa riders & municipal compaction trucks in real time. Pay securely with MTN MoMo, Telecel or AirtelTigo.
          </p>
        </div>
      </div>

      {/* Bottom Footer Action */}
      <div className="space-y-4 mb-2">
        <button
          id="splash-get-started-btn"
          onClick={handleGetStarted}
          className="w-full bg-[#006B3F] hover:bg-[#005230] text-white py-3.5 px-6 rounded-xl font-bold flex items-center justify-center gap-2 shadow-sm transition-all transform active:scale-[0.98] cursor-pointer"
        >
          <span>Get Started</span>
          <ArrowRight className="w-5 h-5" />
        </button>

        <div className="flex items-center justify-center gap-1.5 text-[10px] text-[#717C75] font-mono">
          <ShieldAlert className="w-3.5 h-3.5 text-[#FFCC00]" />
          <span>No plastic burning. Protect Gh environment.</span>
        </div>
      </div>

    </div>
  );
};
