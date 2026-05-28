import React from 'react';
import { useApp } from '../context/AppContext';
import { CornerDownLeft, Star, Phone, ShieldCheck, Dumbbell, Award, Landmark } from 'lucide-react';
import { VEHICLE_DETAILS } from '../constants';

export const DriverDetailsScreen: React.FC = () => {
  const { theme, assignedDriver, navigate, triggerVoiceCall } = useApp();

  const isDark = theme === 'dark';

  if (!assignedDriver) {
    return (
      <div className={`p-6 text-center select-none h-full flex flex-col items-center justify-center ${isDark ? 'bg-gray-950 text-white' : 'bg-gray-50 text-gray-900'}`}>
        <p className="text-sm text-gray-400">No active driver assigned yet.</p>
        <button onClick={() => navigate('HOME')} className="mt-4 bg-emerald-600 px-4 py-2 rounded text-xs text-white">
          Go Home
        </button>
      </div>
    );
  }

  const vInfo = VEHICLE_DETAILS[assignedDriver.vehicleType as keyof typeof VEHICLE_DETAILS] || {
    name: 'Tricycle Cart',
    capacity: '200kg',
    desc: 'Local eco-tricycle'
  };

  return (
    <div className={`flex flex-col h-full overflow-y-auto select-none p-6 text-left ${isDark ? 'bg-gray-950 text-white' : 'bg-gray-50 text-gray-900'}`}>
      
      {/* Header back */}
      <button 
        id="driver-details-back-btn"
        onClick={() => navigate('TRACKING')}
        className={`mt-2 flex items-center gap-1.5 text-xs font-bold self-start p-1 bg-transparent border-0 cursor-pointer ${isDark ? 'text-gray-450 hover:text-white' : 'text-gray-500 hover:text-gray-800'}`}
      >
        <CornerDownLeft className="w-4 h-4" />
        <span>Back to Tracking</span>
      </button>

      {/* Driver profile summary */}
      <div className="flex flex-col items-center text-center my-5 space-y-3.5 pt-2">
        <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-emerald-500 shadow-xl">
          <img src={assignedDriver.avatarUrl} alt={assignedDriver.fullName} className="w-full h-full object-cover" />
        </div>
        <div>
          <h2 className="text-xl font-bold uppercase">{assignedDriver.fullName}</h2>
          <span className="text-[10px] font-mono bg-emerald-600 text-white py-0.5 px-2 rounded-full font-bold">
            Verified Eco-Rider
          </span>
        </div>
        
        {/* Rating and total trips highlights */}
        <div className="grid grid-cols-2 gap-4 w-full max-w-xs pt-1">
          <div className={`p-3 rounded-xl text-center border ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-emerald-50 shadow-sm'}`}>
            <div className="flex items-center justify-center gap-1 text-sm font-black text-amber-500 leading-none">
              <Star className="w-4 h-4 fill-amber-500 stroke-none" />
              <span>{assignedDriver.rating}</span>
            </div>
            <span className="text-[9px] text-gray-450 uppercase font-bold tracking-wider block mt-1">Average Star</span>
          </div>
          <div className={`p-3 rounded-xl text-center border ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-emerald-50 shadow-sm'}`}>
            <span className="text-sm font-black leading-none">{assignedDriver.totalTrips}</span>
            <span className="text-[9px] text-gray-450 uppercase font-bold tracking-wider block mt-1">Trips Done</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        
        {/* Vehicle information card */}
        <div className={`p-4 rounded-xl border space-y-2.5 ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-emerald-50 shadow-sm'}`}>
          <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-600 block">Assigned Transport Vehicle</span>
          <div>
            <h4 className="text-xs font-black">{vInfo.name}</h4>
            <p className="text-[10px] text-gray-500 mt-1 leading-relaxed">
              {vInfo.desc}
            </p>
          </div>
          <div className="pt-2 border-t border-gray-100/10 flex items-center justify-between text-[11px] font-mono">
            <span className="text-gray-450 font-sans">Plate Number</span>
            <span className="font-bold underline">{assignedDriver.vehiclePlate}</span>
          </div>
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-gray-450 font-sans">Max loading capacity</span>
            <span className="font-bold text-emerald-600">{vInfo.capacity}</span>
          </div>
        </div>

        {/* Credentials and Security Verification highlights */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-gray-550">Bylaw Accreditations</h4>
          <div className="space-y-1.5 text-xs text-left">
            {[
              { title: 'National Borla License Approved', icon: ShieldCheck },
              { title: 'Ama Recycling Permit v2-AS', icon: Award },
              { title: 'Registered with Ghana Waste Assembly', icon: Landmark }
            ].map((cred, idx) => (
              <div key={idx} className={`p-3 rounded-lg flex items-center gap-3 border ${isDark ? 'bg-gray-900/40 border-gray-800 text-gray-300' : 'bg-white border-gray-150 text-gray-700 shadow-xs'}`}>
                <cred.icon className="w-5 h-5 text-emerald-500 shrink-0" />
                <span className="font-semibold">{cred.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Hot buttons */}
        <div className="pt-3">
          <button
            id="driver-details-call-btn"
            onClick={triggerVoiceCall}
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-95"
          >
            <Phone className="w-4 h-4 fill-white" />
            <span>Call Driver ({assignedDriver.fullName.split(' ')[0]})</span>
          </button>
        </div>

      </div>

    </div>
  );
};
