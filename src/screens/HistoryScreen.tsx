import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BottomNavigation } from '../components/BottomNavigation';
import { Calendar, Trash2, ShieldAlert, ArrowRight, CornerRightUp, RefreshCw, Layers } from 'lucide-react';

export const HistoryScreen: React.FC = () => {
  const { theme, requests, navigate } = useApp();
  const [subTab, setSubTab] = useState<'all' | 'scheduled'>('all');

  const isDark = theme === 'dark';

  // Sort and filter requests
  const filteredRequests = requests.filter(req => {
    if (subTab === 'scheduled') return req.scheduledTime !== undefined;
    return true;
  });

  const getStatusStyle = (status: string) => {
    switch(status) {
      case 'completed': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
      case 'cancelled': return 'bg-red-500/10 text-red-500 border-red-500/20';
      case 'searching':
      case 'assigned':
      case 'driver_arrived':
      case 'picked_up': return 'bg-blue-500/10 text-blue-500 border-blue-500/20 animate-pulse';
      default: return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
    }
  };

  const getWasteIcon = (type: string) => {
    switch(type) {
      case 'organic': return '🍏';
      case 'plastic_recycling': return '♻️';
      case 'general_household': return '🗑️';
      case 'bulky_waste': return '🪵';
      case 'e_waste': return '🔌';
      default: return '🗑️';
    }
  };

  return (
    <div className={`flex flex-col h-full select-none ${isDark ? 'bg-gray-950 text-white' : 'bg-gray-50 text-gray-950'}`}>
      
      {/* Upper Navigation Tracker Header */}
      <div className={`p-4 flex flex-col gap-3 border-b ${isDark ? 'bg-gray-905 bg-gray-900' : 'bg-white'}`}>
        <div className="flex items-center justify-between text-left">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-600">
              Account Ledger
            </span>
            <h2 className="text-xl font-black">Borla Histories</h2>
          </div>
          <div className="px-2.5 py-1 bg-emerald-600/10 rounded-lg text-emerald-500 text-xs font-bold">
            GHS Receipts
          </div>
        </div>

        {/* Sub Navigation filters bar */}
        <div className="flex gap-2 p-1 bg-gray-200/50 dark:bg-gray-800 rounded-xl">
          <button
            id="subtab-all"
            onClick={() => setSubTab('all')}
            className={`flex-1 text-xs py-1.5 rounded-lg font-bold transition-colors cursor-pointer text-center ${subTab === 'all' ? (isDark ? 'bg-gray-700 text-white' : 'bg-white text-emerald-900 shadow-xs') : 'text-gray-500'}`}
          >
            All Pickups ({requests.length})
          </button>
          <button
            id="subtab-scheduled"
            onClick={() => setSubTab('scheduled')}
            className={`flex-1 text-xs py-1.5 rounded-lg font-bold transition-colors cursor-pointer text-center ${subTab === 'scheduled' ? (isDark ? 'bg-gray-700 text-white' : 'bg-white text-emerald-900 shadow-xs') : 'text-gray-500'}`}
          >
            Scheduled ({requests.filter(r => r.scheduledTime).length})
          </button>
        </div>
      </div>

      {/* History Items list */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
        {filteredRequests.length === 0 ? (
          <div className="text-center py-16 space-y-3">
            <div className="text-4xl text-gray-400">📋</div>
            <h3 className="font-bold text-sm">No Pickups Recorded</h3>
            <p className="text-xs text-gray-500 max-w-xs mx-auto leading-relaxed">
              Your Ghana history is clean! You have not scheduled or completed any Borla pickups yet on this ledger.
            </p>
            <button
              id="history-order-first-btn"
              onClick={() => navigate('REQUEST')}
              className="mt-4 bg-emerald-600 px-4 py-2 rounded-xl text-xs font-bold text-white shadow-md cursor-pointer"
            >
              Order Your First Pickup
            </button>
          </div>
        ) : (
          filteredRequests.map(req => (
            <div
              id={`history-item-${req.id}`}
              key={req.id}
              className={`p-3.5 rounded-2xl border text-left flex flex-col gap-2.5 transition-all ${isDark ? 'bg-gray-900 border-gray-850' : 'bg-white border-emerald-50 shadow-sm'}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl shrink-0">{getWasteIcon(req.wasteType)}</span>
                  <div>
                    <h3 className="text-xs font-black uppercase tracking-tight">
                      {req.wasteType.replace('_', ' ')} Waste
                    </h3>
                    <span className="text-[9.5px] text-gray-500 tracking-tight block">
                      {new Date(req.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })} at {new Date(req.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>

                {/* Status bubble */}
                <div className={`px-2 py-0.5 rounded text-[8.5px] tracking-widest font-bold uppercase border ${getStatusStyle(req.status)}`}>
                  {req.status.replace('_', ' ')}
                </div>
              </div>

              {/* Address detail */}
              <div className="text-[10.5px] text-gray-500 flex items-start gap-1">
                <span className="font-bold text-emerald-500 shrink-0">📍</span>
                <span className="line-clamp-1">{req.pickupAddress}</span>
              </div>

              {req.scheduledTime && (
                <div className="text-[10px] text-blue-500 bg-blue-500/5 px-2.5 py-1 rounded border border-blue-500/10 font-bold flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Scheduled for: {new Date(req.scheduledTime).toLocaleString()}</span>
                </div>
              )}

              {/* Price / Provider line */}
              <div className="pt-2 border-t border-gray-100/10 flex items-center justify-between">
                <span className="text-[10px] text-gray-400">Total Charged</span>
                <span className="text-xs font-black text-emerald-600 font-mono">
                  GH₵ {req.estimatedPrice}.00
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      <BottomNavigation />

    </div>
  );
};
