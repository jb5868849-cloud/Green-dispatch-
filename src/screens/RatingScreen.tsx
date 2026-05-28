import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { Leaf, Star, CornerDownLeft, ShieldCheck, Heart } from 'lucide-react';

export const RatingScreen: React.FC = () => {
  const { theme, assignedDriver, submitDriverRating, navigate } = useApp();
  const { user } = useAuth();
  
  const [stars, setStars] = useState(5);
  const [feedback, setFeedback] = useState('');
  const [loading, setLoading] = useState(false);

  const isDark = theme === 'dark';

  const handleRatingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await submitDriverRating(stars, feedback);
    setLoading(false);
  };

  const driverName = assignedDriver?.fullName || 'Kofi Mensah (Aboboyaa)';

  return (
    <div className={`flex flex-col h-full overflow-y-auto select-none p-6 text-center ${isDark ? 'bg-gray-950 text-white' : 'bg-gray-50 text-gray-900'}`}>
      
      {/* Upper back Navigation */}
      <button 
        id="rating-back-btn"
        onClick={() => navigate('HOME')}
        className={`mt-2 flex items-center gap-1.5 text-xs font-bold self-start p-1 bg-transparent border-0 cursor-pointer ${isDark ? 'text-gray-450 hover:text-white' : 'text-gray-500 hover:text-gray-800'}`}
      >
        <CornerDownLeft className="w-4 h-4" />
        <span>Skip Rating</span>
      </button>

      {/* Hero Eco Illustration banner */}
      <div className="my-auto space-y-6 max-w-sm mx-auto">
        <div className="flex flex-col items-center gap-2">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-3xl animate-pulse">
            🌱
          </div>
          <h2 className="text-2xl font-black text-emerald-600">Borla Cleared!</h2>
          <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-650'}`}>
            Ghana greener today! Your waste bags are secure with {driverName}. Rate their services here:
          </p>
        </div>

        {/* Dynamic Star selector */}
        <form onSubmit={handleRatingSubmit} className="space-y-4">
          <div className="flex items-center justify-center gap-2.5 py-1">
            {[1, 2, 3, 4, 5].map(st => (
              <button
                id={`rating-star-btn-${st}`}
                key={st}
                type="button"
                onClick={() => setStars(st)}
                className="p-1 focus:outline-none transition-transform hover:scale-115 active:scale-90"
              >
                <Star 
                  className={`w-9 h-9 ${st <= stars ? 'fill-amber-500 text-amber-500 stroke-[1.5]' : 'text-gray-400 stroke-[1]'}`} 
                />
              </button>
            ))}
          </div>

          {/* Feedback comment Area */}
          <div className="space-y-1.5 text-left">
            <label className={`text-[10px] font-black tracking-widest uppercase ${isDark ? 'text-gray-400' : 'text-gray-700'}`}>
              Write a Review (Optional)
            </label>
            <textarea
              id="rating-feedback-input"
              rows={3}
              placeholder="eg. Kofi arrived very fast, was helpful pulling sacks out of the warehouse gate..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              className={`w-full text-xs px-3.5 py-2.5 rounded-xl border focus:outline-none ${isDark ? 'border-gray-800 bg-gray-900 text-white' : 'border-emerald-100 bg-white text-gray-900'}`}
            />
          </div>

          <div className={`p-3.5 rounded-xl border flex gap-3 text-left text-[11px] leading-relaxed ${isDark ? 'bg-emerald-950/25 border-emerald-900/40 text-emerald-350' : 'bg-emerald-50 border-emerald-100 text-emerald-900'}`}>
            <Heart className="w-5 h-5 text-emerald-500 shrink-0" />
            <span>High ratings allow Ghanaian aboboyaa riders to gain ecological bonus payments. We reward green actions!</span>
          </div>

          <button
            id="rating-submit-btn"
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-3.5 px-6 rounded-xl font-bold shadow-md transform active:scale-[0.98]"
          >
            {loading ? 'Submitting review...' : 'Submit Review'}
          </button>
        </form>
      </div>

    </div>
  );
};
