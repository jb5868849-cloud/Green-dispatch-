import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { Phone, ArrowRight, CornerDownLeft, Lock, Info } from 'lucide-react';
import { MOMO_PROVIDERS } from '../constants';

export const LoginScreen: React.FC = () => {
  const { login } = useAuth();
  const { theme, navigate } = useApp();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Validate Ghana number prefix
  const validateGhanaNumber = (num: string) => {
    const cleaned = num.replace(/\D/g, ''); // leave only digits

    if (cleaned.length !== 10) {
      return 'Ghana phone numbers must be exactly 10 digits (e.g., 0244123456).';
    }

    const prefix = cleaned.substring(0, 3);
    const isValidPrefix = MOMO_PROVIDERS.some(prov => prov.prefixes.includes(prefix));

    if (!isValidPrefix) {
      return `Invalid telco prefix "${prefix}". Standard Ghana numbers start with MTN (024, 054, etc.), Telecel (020, 050), or AirtelTigo (026, 027, etc.).`;
    }

    return '';
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const validationError = validateGhanaNumber(phoneNumber);
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    try {
      // Initiate OTP receipt simulation
      const otpCode = await login(phoneNumber);
      setLoading(false);
      
      // Auto display OTP in alert so user can enter it!
      alert(`[SIMULATION] GreenDispatch OTP sent successfully to ${phoneNumber}.\nYour verification code is: ${otpCode}`);
      
      navigate('OTP');
    } catch (err: any) {
      setLoading(false);
      setError('An authentication error occurred. Please retry.');
    }
  };

  const isDark = theme === 'dark';

  return (
    <div className={`flex flex-col justify-between h-full p-6 select-none ${isDark ? 'bg-[#14221A] text-white' : 'bg-[#F9FAF7] text-[#2D332F]'}`}>
      
      {/* Upper Navigation Header */}
      <button 
        id="login-back-btn"
        onClick={() => navigate('SPLASH')}
        className={`mt-2 flex items-center gap-1 text-xs font-semibold self-start p-1 bg-transparent border-0 cursor-pointer ${isDark ? 'text-gray-400 hover:text-white' : 'text-[#717C75] hover:text-[#2D332F]'}`}
      >
        <CornerDownLeft className="w-4 h-4" />
        <span>Back</span>
      </button>

      {/* Main Login Content Card */}
      <div className="my-auto space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-black tracking-tight font-sans">
            Welcome to <span className="text-[#006B3F]">GreenDispatch</span>
          </h2>
          <p className={`text-xs ${isDark ? 'text-gray-300' : 'text-[#717C75]'}`}>
            Enter your active Ghana mobile number to log in and order collection riders near you.
          </p>
        </div>

        {/* Inputs Form */}
        <form onSubmit={handleLoginSubmit} className="space-y-4">
          <div className="space-y-1.5 text-left">
            <label className={`text-xs font-extrabold tracking-wide uppercase ${isDark ? 'text-gray-300' : 'text-[#2D332F]'}`}>
              Ghana Phone Number
            </label>
            <div className={`flex items-center gap-3 px-3.5 py-3 rounded-xl border-2 transition-all ${error ? 'border-red-500 bg-red-50/5' : (isDark ? 'border-[#006B3F]/40 bg-gray-900 focus-within:border-[#006B3F]' : 'border-[#E8ECE0] bg-white focus-within:border-[#006B3F]')}`}>
              <Phone className={`w-5 h-5 ${isDark ? 'text-gray-600' : 'text-[#717C75]'}`} />
              <input
                id="login-phone-input"
                type="tel"
                placeholder="0244123456"
                maxLength={10}
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                disabled={loading}
                className="w-full bg-transparent text-sm focus:outline-none focus:ring-0 placeholder:text-gray-500 font-mono text-[#2D332F] dark:text-white"
              />
            </div>
          </div>

          {/* Validation Feedback */}
          {error && (
            <div className="bg-red-500/10 text-red-500 p-3 rounded-lg text-xs font-mono text-left leading-relaxed">
              {error}
            </div>
          )}

          {/* Prompt/Info Badge */}
          <div className={`p-3 rounded-lg flex items-start gap-2 text-[10.5px] leading-snug text-left ${isDark ? 'bg-[#006B3F]/20 text-emerald-200' : 'bg-[#F4F6F0] text-[#2D332F]'}`}>
            <Info className="w-5 h-5 shrink-0 text-[#006B3F]" />
            <span>Registration automatically accepts Ghana environmental bylaws. OTP verifies your SIM card securely.</span>
          </div>

          {/* Action Trigger */}
          <button
            id="login-submit-btn"
            type="submit"
            disabled={loading}
            className={`w-full py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-[0.98] cursor-pointer ${loading ? 'bg-gray-700 text-gray-400 cursor-not-allowed' : 'bg-[#006B3F] hover:bg-[#005230] text-white'}`}
          >
            <span>{loading ? 'Sending OTP SMS...' : 'Continue'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Switch to Registration */}
      <div className="pt-4 border-t border-[#E8ECE0] text-center text-xs space-y-1">
        <span className={isDark ? 'text-gray-500' : 'text-[#717C75]'}>New to GreenDispatch? </span>
        <button 
          id="login-to-register-btn"
          onClick={() => navigate('REGISTER')}
          className="text-[#006B3F] hover:underline font-bold bg-transparent border-0 cursor-pointer"
        >
          Create Ghanaian Account
        </button>
      </div>

    </div>
  );
};
