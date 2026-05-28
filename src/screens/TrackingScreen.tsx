import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MapSimulator } from '../components/MapSimulator';
import { 
  Phone, MessageSquare, ShieldAlert, X, Shield, Star, 
  MapPin, ShieldCheck, Compass, CheckCircle2, RefreshCw, Radio
} from 'lucide-react';
import { COLORS } from '../constants';

export const TrackingScreen: React.FC = () => {
  const { 
    theme, 
    activeRequest, 
    assignedDriver, 
    etaMinutes, 
    cancelActiveRequest, 
    unreadMessageCount,
    triggerVoiceCall,
    navigate,
    startMatchingSimulation
  } = useApp();

  const [showCancelConfirmation, setShowCancelConfirmation] = useState(false);

  const isDark = theme === 'dark';

  if (!activeRequest) {
    return (
      <div className={`flex flex-col items-center justify-center h-full p-6 text-center select-none ${isDark ? 'bg-gray-950 text-white' : 'bg-gray-50 text-gray-900'}`}>
        <div className="p-4 rounded-full bg-red-100 text-red-600 mb-3 animate-pulse">
          <ShieldAlert className="w-10 h-10" />
        </div>
        <h3 className="font-bold text-lg">No Active Request</h3>
        <p className="text-xs text-gray-500 max-w-xs mt-1">
          You currently don't have any active waste collection request matching. Go back home to trigger one!
        </p>
        <button 
          id="tracking-to-home-btn"
          onClick={() => navigate('HOME')}
          className="mt-5 bg-emerald-600 px-5 py-2.5 rounded-xl text-xs font-bold text-white shadow"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  // Define descriptive statuses
  const getProgressPercentage = () => {
    switch(activeRequest.status) {
      case 'searching': return 20;
      case 'assigned': return 50;
      case 'driver_arrived': return 75;
      case 'picked_up': return 90;
      case 'completed': return 100;
      default: return 0;
    }
  };

  const getStatusText = () => {
    switch(activeRequest.status) {
      case 'searching': return 'Searching for nearby aboboyaa drivers...';
      case 'assigned': return 'Collector dispatched & heading to your home';
      case 'driver_arrived': return 'Collector has arrived! Waiting outside';
      case 'picked_up': return 'Waste loaded safely. Transferring to Accra Eco-Hub';
      case 'completed': return 'Eco-friendly disposal completed successfully!';
      default: return 'Request active';
    }
  };

  return (
    <div className={`flex flex-col h-full select-none ${isDark ? 'bg-gray-950 text-white' : 'bg-gray-50 text-gray-950'}`}>
      
      {/* Upper Navigation Tracker Header */}
      <div className={`p-4 flex items-center justify-between border-b ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-emerald-50'}`}>
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <h2 className="text-sm font-black tracking-tight flex items-center gap-1.5 uppercase">
            <Radio className="w-4 h-4 text-emerald-500 animate-spin" style={{ animationDuration: '4s' }} />
            <span>Green Dispatch GPS tracking</span>
          </h2>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] bg-red-500/10 text-red-500 font-bold px-2.5 py-1 rounded-full border border-red-500/20">
          <span>Active Pickup</span>
        </div>
      </div>

      {/* Embedded Live Map visualizer */}
      <div className="h-[210px] shrink-0 relative">
        <MapSimulator />
        
        {/* Dynamic Float Details */}
        {activeRequest.status === 'searching' && (
          <div className="absolute inset-0 bg-black/50 backdrop-blur-xs flex flex-col items-center justify-center text-center p-4">
            <div className="p-3 bg-emerald-600 text-white rounded-full animate-spin mb-3">
              <RefreshCw className="w-5 h-5" />
            </div>
            <span className="text-white text-xs font-bold">Scanning Accra Region for local tricycles...</span>
            <span className="text-gray-300 text-[10px] mt-1 font-mono">Bypassing local cell towers...</span>
          </div>
        )}
      </div>

      {/* Screen Operations / Drawer */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col justify-between">
        
        {/* Active Progress Status Block */}
        <div className="space-y-3 Text-left">
          
          <div className="flex items-center justify-between text-xs font-bold">
            <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>Collection Progress</span>
            <span className="text-emerald-500 uppercase tracking-widest text-[9px] font-black font-mono">
              {activeRequest.status.replace('_', ' ')}
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 h-2.5 rounded-full overflow-hidden transition-all">
            <div 
              className="bg-emerald-600 h-full rounded-full transition-all duration-1000" 
              style={{ width: `${getProgressPercentage()}%` }}
            />
          </div>

          {/* Status explanation */}
          <p className="text-xs font-extrabold text-left py-1 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>{getStatusText()}</span>
          </p>
        </div>

        {/* Assigned Rider Info Sheet */}
        {assignedDriver ? (
          <div className={`p-4 rounded-2xl border text-left mt-3 flex flex-col gap-3 ${isDark ? 'bg-gray-950 border-gray-800' : 'bg-white border-emerald-50 shadow-sm'}`}>
            <div className="flex items-center justify-between">
              <div 
                id="view-driver-details"
                onClick={() => navigate('DRIVER_DETAILS')}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-emerald-550 shrink-0">
                  <img src={assignedDriver.avatarUrl} alt={assignedDriver.fullName} className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-xs font-black group-hover:text-emerald-550 transition-colors uppercase">
                      {assignedDriver.fullName}
                    </h3>
                    <div className="flex items-center text-[10px] text-amber-500 font-bold">
                      <Star className="w-3 h-3 fill-amber-500 stroke-none" />
                      <span>{assignedDriver.rating}</span>
                    </div>
                  </div>
                  <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded font-black ${isDark ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-gray-700'}`}>
                    {assignedDriver.vehiclePlate} ({assignedDriver.vehicleType.toUpperCase()})
                  </span>
                </div>
              </div>

              {/* ETA minutes Indicator */}
              <div className="text-right flex flex-col items-end">
                <span className="text-[10px] opacity-75 uppercase font-bold tracking-tight">ETA</span>
                <span className="text-lg font-black font-mono text-emerald-500 animate-pulse">
                  {etaMinutes} <span className="text-[10px] font-sans">mins</span>
                </span>
              </div>
            </div>

            {/* Quick action triggers (Chat, Call keys) */}
            <div className="grid grid-cols-2 gap-2">
              <button
                id="tracking-to-chat-btn"
                onClick={() => navigate('CHAT')}
                className={`py-2 px-3 rounded-xl border flex items-center justify-center gap-2 text-xs font-bold transition-all relative ${isDark ? 'bg-gray-900 border-gray-800 text-white' : 'bg-gray-50 border-gray-200 text-gray-800'}`}
              >
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                <span>Chat with Rider</span>
                {unreadMessageCount > 0 && (
                  <span className="absolute top-1 right-2 bg-red-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full">
                    {unreadMessageCount} new
                  </span>
                )}
              </button>
              
              <button
                id="tracking-call-driver-btn"
                onClick={triggerVoiceCall}
                className={`py-2 px-3 rounded-xl border flex items-center justify-center gap-2 text-xs font-bold transition-all ${isDark ? 'bg-gray-900 border-gray-800 text-white' : 'bg-gray-50 border-gray-200 text-gray-800'}`}
              >
                <Phone className="w-4 h-4 text-emerald-600" />
                <span>Call Dispatcher</span>
              </button>
            </div>
          </div>
        ) : (
          <div className={`p-4 rounded-xl border border-dashed text-center text-xs text-gray-500 py-6 mt-3 ${isDark ? 'bg-gray-900/40 border-gray-800' : 'bg-emerald-50/20 border-emerald-100'}`}>
            <span>Assigning closest eco-rider... please wait fine.</span>
          </div>
        )}

        {/* Bottom cancellation drawer trigger */}
        <div className="mt-4 pt-3 border-t border-gray-150/10 flex flex-col gap-2">
          {!showCancelConfirmation ? (
            <button
              id="show-cancel-prompt-btn"
              onClick={() => setShowCancelConfirmation(true)}
              className="text-[11px] font-mono text-red-500 hover:text-red-400 font-bold underline bg-transparent border-0 cursor-pointer text-center"
            >
              Cancel Borla Collection Request?
            </button>
          ) : (
            <div className={`p-3 rounded-xl border-2 border-red-500/25 bg-red-500/5 text-left text-xs space-y-3 animate-fade-in`}>
              <div className="flex gap-2 text-red-500 font-bold items-center leading-none">
                <ShieldAlert className="w-4 h-4" />
                <span>Confirm Collection Cancellation?</span>
              </div>
              <p className={`text-[10px] leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Aboboyaa riders expend petrol navigating to you. Cancelling when assigned may trigger a GHS 5 penalty on your subsequent order.
              </p>
              <div className="flex gap-2">
                <button
                  id="confirm-cancel-request-btn"
                  onClick={cancelActiveRequest}
                  className="bg-red-500 hover:bg-red-600 text-white text-[10px] font-bold py-1.5 px-3.5 rounded"
                >
                  Yes, Cancel Request
                </button>
                <button
                  id="dismiss-cancel-prompt-btn"
                  onClick={() => setShowCancelConfirmation(false)}
                  className={`text-[10px] font-bold py-1.5 px-2 rounded ${isDark ? 'bg-gray-800 text-white' : 'bg-gray-200 text-gray-800'}`}
                >
                  Keep Order
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
