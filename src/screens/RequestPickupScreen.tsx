import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { WASTE_CATEGORIES } from '../constants';
import { Trash2, CornerDownLeft, Info, Calendar, DollarSign, Camera, Check, ShieldCheck } from 'lucide-react';

export const RequestPickupScreen: React.FC = () => {
  const { theme, mapCenter, createPickupRequest, navigate } = useApp();

  const [selectedCategory, setSelectedCategory] = useState(WASTE_CATEGORIES[2].id); // Default to General Waste
  const [address, setAddress] = useState(mapCenter.name);
  const [notes, setNotes] = useState('');
  
  // Weights (Sack sizes multiplier)
  const [weightTier, setWeightTier] = useState<'small' | 'medium' | 'large'>('medium');
  
  // Image mock picker
  const [mockImageIndex, setMockImageIndex] = useState<number | null>(null);

  // Scheduling states
  const [isScheduled, setIsScheduled] = useState(false);
  const [scheduleDate, setScheduleDate] = useState('');
  const [scheduleTime, setScheduleTime] = useState('');

  // Auto update address if map center changes
  useEffect(() => {
    setAddress(mapCenter.name);
  }, [mapCenter]);

  // Image choices to simulate phone camera captures
  const MOCK_TRASH_IMAGES = [
    { title: 'Household trash Bags', url: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=300' },
    { title: 'Plastic sachet piles', url: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?w=300' },
    { title: 'E-Waste appliance sacks', url: 'https://images.unsplash.com/photo-1550009158-9ebf6d2d2167?w=300' },
  ];

  // Calculate price dynamically in GH₵
  const baseCategoryPrice = WASTE_CATEGORIES.find(c => c.id === selectedCategory)?.basePrice || 20;
  const multiplier = weightTier === 'small' ? 0.8 : (weightTier === 'large' ? 1.8 : 1.2);
  const estimatedPrice = Math.round(baseCategoryPrice * multiplier);

  const handleRequestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    let finalScheduleString: string | undefined = undefined;
    if (isScheduled && scheduleDate) {
      finalScheduleString = `${scheduleDate} ${scheduleTime || '12:00'}`;
    }

    await createPickupRequest({
      wasteType: selectedCategory,
      pickupAddress: address,
      notes: notes || undefined,
      imageUrl: mockImageIndex !== null ? MOCK_TRASH_IMAGES[mockImageIndex].url : undefined,
      scheduledTime: finalScheduleString,
      estimatedPrice: estimatedPrice
    });
  };

  const isDark = theme === 'dark';  return (
    <div className={`flex flex-col h-full overflow-y-auto select-none p-6 text-left ${isDark ? 'bg-[#14221A] text-white' : 'bg-[#F9FAF7] text-[#2D332F]'}`}>
      
      {/* Upper Back Nav header */}
      <button 
        id="request-back-btn"
        onClick={() => navigate('HOME')}
        className={`mt-2 flex items-center gap-1.5 text-xs font-bold self-start p-1 bg-transparent border-0 cursor-pointer ${isDark ? 'text-gray-400 hover:text-white' : 'text-[#717C75] hover:text-[#2D332F]'}`}
      >
        <CornerDownLeft className="w-4 h-4" />
        <span>Cancel</span>
      </button>

      {/* Screen title */}
      <div className="mt-4 mb-5 space-y-1">
        <h2 className="text-2xl font-black tracking-tight font-sans">
          Configure Pickup
        </h2>
        <p className={`text-xs ${isDark ? 'text-gray-300' : 'text-[#717C75]'}`}>
          Specify your garbage type and weight tier to view price estimates instantly.
        </p>
      </div>

      <form onSubmit={handleRequestSubmit} className="space-y-4">
        
        {/* Waste Category Selection list */}
        <div className="space-y-1.5">
          <label className={`text-[10.5px] font-black tracking-widest uppercase ${isDark ? 'text-gray-400' : 'text-[#2D332F]'}`}>
            Waste Type Category
          </label>
          <div className="grid grid-cols-1 gap-1.5">
            {WASTE_CATEGORIES.map(cat => (
              <button
                id={`cat-select-${cat.id}`}
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`p-2.5 rounded-xl border flex items-center justify-between text-left transition-all cursor-pointer ${selectedCategory === cat.id ? (isDark ? 'border-[#006B3F] bg-[#006B3F]/20 text-white' : 'border-[#006B3F] bg-[#F4F6F0] text-[#006B3F] font-bold') : (isDark ? 'border-gray-800 bg-gray-900/60 text-gray-450' : 'border-[#E8ECE0] bg-white text-[#717C75]')}`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">
                    {cat.id === 'organic' ? '🍏' : cat.id === 'plastic_recycling' ? '♻️' : cat.id === 'general_household' ? '🗑️' : cat.id === 'bulky_waste' ? '🪵' : '🔌'}
                  </span>
                  <div>
                    <h4 className="text-xs font-bold leading-normal">{cat.name}</h4>
                    <p className="text-[9px] opacity-75">{cat.ghanaTerm}</p>
                  </div>
                </div>
                {selectedCategory === cat.id && <div className="w-4 h-4 rounded-full bg-[#006B3F] text-white flex items-center justify-center text-[9px]">✓</div>}
              </button>
            ))}
          </div>
        </div>

        {/* Pickup Location textbox */}
        <div className="space-y-1">
          <label className={`text-[10.5px] font-black tracking-widest uppercase ${isDark ? 'text-gray-400' : 'text-[#2D332F]'}`}>
            Exact Pickup Address
          </label>
          <input
            id="pickup-address-input"
            type="text"
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className={`w-full text-xs px-3.5 py-2.5 rounded-xl border font-semibold focus:outline-none ${isDark ? 'border-gray-800 bg-gray-900 text-white' : 'border-[#E8ECE0] bg-white text-[#2D332F]'}`}
          />
        </div>

        {/* Quantities / Sack Size Selector */}
        <div className="space-y-1.5">
          <label className={`text-[10.5px] font-black tracking-widest uppercase ${isDark ? 'text-gray-400' : 'text-[#2D332F]'}`}>
            Bags / Heap Volume Estimation
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'small' as const, label: 'Small Box', desc: '1-2 sacks' },
              { id: 'medium' as const, label: 'Medium Heap', desc: '3-5 sacks' },
              { id: 'large' as const, label: 'Large Volume', desc: 'Full aboboyaa' }
            ].map(tier => (
              <button
                id={`weight-tier-${tier.id}`}
                key={tier.id}
                type="button"
                onClick={() => setWeightTier(tier.id)}
                className={`py-2 px-1 rounded-xl border flex flex-col items-center text-center gap-0.5 transition-all cursor-pointer ${weightTier === tier.id ? (isDark ? 'border-[#006B3F] bg-[#006B3F]/25 text-white' : 'border-[#006B3F] bg-[#F4F6F0] text-[#006B3F] font-bold') : (isDark ? 'border-gray-800 bg-gray-900 text-gray-450' : 'border-[#E8ECE0] bg-white text-[#717C75]')}`}
              >
                <span className="text-xs font-extrabold">{tier.label}</span>
                <span className="text-[9px] opacity-85 font-normal">{tier.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Optional Notes */}
        <div className="space-y-1">
          <label className={`text-[10.5px] font-black tracking-widest uppercase ${isDark ? 'text-gray-400' : 'text-[#2D332F]'}`}>
            Instructions for driver (eg. Gate code, Landmark)
          </label>
          <textarea
            id="pickup-notes-input"
            rows={2}
            placeholder="eg. Bags are sorted. Keep on the driveway near the green generator box..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className={`w-full text-xs px-3.5 py-2 rounded-xl border focus:outline-none ${isDark ? 'border-gray-800 bg-gray-900 text-white' : 'border-[#E8ECE0] bg-white text-[#2D332F]'}`}
          />
        </div>

        {/* Mock Waste Camera Capture File Upload Simulation */}
        <div className="space-y-1.5">
          <label className={`text-[10.5px] font-black tracking-widest uppercase ${isDark ? 'text-gray-400' : 'text-[#2D332F]'}`}>
            Attach Sacks Photo (Highly Recommended)
          </label>
          <div className="flex gap-2.5 overflow-x-auto pb-1">
            {MOCK_TRASH_IMAGES.map((img, idx) => (
              <button
                id={`mock-img-${idx}`}
                key={idx}
                type="button"
                onClick={() => setMockImageIndex(mockImageIndex === idx ? null : idx)}
                className={`relative shrink-0 w-24 h-16 rounded-lg overflow-hidden border-2 transition-all ${mockImageIndex === idx ? 'border-[#006B3F] scale-95 shadow-md' : 'border-transparent opacity-60'}`}
              >
                <img src={img.url} alt={img.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <span className="absolute bottom-0 inset-x-0 bg-black/60 text-[8px] text-white p-0.5 truncate text-center font-mono">
                  {img.title}
                </span>
                {mockImageIndex === idx && (
                  <div className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#006B3F] text-white flex items-center justify-center text-[7px] font-bold">
                    ✓
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Schedule Pickup Options */}
        <div className={`p-3.5 rounded-xl border space-y-2.5 text-left transition-all ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-[#E8ECE0] shadow-sm'}`}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#006B3F]" />
              <span>Schedule future collection?</span>
            </span>
            <input
              id="schedule-toggle-checkbox"
              type="checkbox"
              checked={isScheduled}
              onChange={(e) => setIsScheduled(e.target.checked)}
              className="w-4 h-4 text-[#006B3F] rounded bg-transparent focus:ring-0 border-[#006B3F] cursor-pointer"
            />
          </div>

          {isScheduled && (
            <div className="grid grid-cols-2 gap-2 pt-1 animate-fade-in text-xs">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-bold text-gray-450">Select Date</span>
                <input
                  id="schedule-date-input"
                  type="date"
                  value={scheduleDate}
                  onChange={(e) => setScheduleDate(e.target.value)}
                  className={`p-2 rounded-lg border font-mono ${isDark ? 'border-gray-800 bg-gray-950 text-white' : 'border-[#E8ECE0] bg-white text-gray-900'}`}
                />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-bold text-gray-450">Select Time</span>
                <input
                  id="schedule-time-input"
                  type="time"
                  value={scheduleTime}
                  onChange={(e) => setScheduleTime(e.target.value)}
                  className={`p-2 rounded-lg border font-mono ${isDark ? 'border-gray-800 bg-gray-950 text-white' : 'border-[#E8ECE0] bg-white text-gray-900'}`}
                />
              </div>
            </div>
          )}
        </div>

        {/* Estimates & dispatching check info button */}
        <div className={`p-3.5 rounded-2xl border flex items-center justify-between transition-colors ${isDark ? 'bg-[#006B3F]/20 border-[#006B3F]/40 text-[#DEE2D6]' : 'bg-[#F4F6F0] border-[#E8ECE0] text-[#2D332F]'}`}>
          <div className="flex flex-col items-start gap-0.5">
            <span className="text-[10px] opacity-80 uppercase font-black tracking-wider">Garbage Collection Estimate</span>
            <span className="text-xl font-black text-[#006B3F] font-mono">GH₵ {estimatedPrice}.00</span>
          </div>
          <div className="flex flex-col items-end text-right text-[10px] leading-tight">
            <span className="font-bold">Eco pricing tier</span>
            <span className="opacity-75">Incl. Accra disposal fee</span>
          </div>
        </div>

        <button
          id="confirm-pickup-request-btn"
          type="submit"
          className="w-full bg-[#006B3F] hover:bg-[#005230] text-white py-3.5 px-6 rounded-2xl font-black text-center shadow-sm transition-transform active:scale-[0.98] cursor-pointer"
        >
          {isScheduled ? 'Schedule Borla Pickup' : 'Confirm & Despatch Aboboyaa Rider 🚲'}
        </button>

      </form>
    </div>
  );
};
