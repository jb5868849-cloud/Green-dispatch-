import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { CornerDownLeft, User, Mail, Phone, ArrowRight, ShieldCheck } from 'lucide-react';
import { MOMO_PROVIDERS } from '../constants';

export const RegisterScreen: React.FC = () => {
  const { register } = useAuth();
  const { theme, navigate } = useApp();
  
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [momoProvider, setMomoProvider] = useState<'MTN' | 'Telecel' | 'AirtelTigo'>('MTN');
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!fullName.trim()) {
      setError('Please provide your full legal name for matching dispatch drivers.');
      return;
    }
    
    // Validate Ghana phone number
    const cleaned = phoneNumber.replace(/\D/g, '');
    if (cleaned.length !== 10) {
      setError('Phone numbers must be exactly 10 digits.');
      return;
    }

    const prefix = cleaned.substring(0, 3);
    const isValidPrefix = MOMO_PROVIDERS.some(prov => prov.prefixes.includes(prefix));
    if (!isValidPrefix) {
      setError(`Phone prefix "${prefix}" is invalid in Ghana.`);
      return;
    }

    setLoading(true);
    try {
      const otpCode = await register(phoneNumber, fullName, email);
      setLoading(false);
      
      alert(`[SIMULATION] Verification SMS dispatched!\nSubscriber: ${fullName}\nCode: ${otpCode}`);
      navigate('OTP');
    } catch (err) {
      setLoading(false);
      setError('Registration failed. Please attempt again.');
    }
  };

  const isDark = theme === 'dark';

  return (
    <div className={`flex flex-col justify-between h-full p-6 overflow-y-auto select-none ${isDark ? 'bg-[#14221A] text-white' : 'bg-[#F9FAF7] text-[#2D332F]'}`}>
      
      {/* Header back navigate */}
      <button 
        id="register-back-btn"
        onClick={() => navigate('LOGIN')}
        className={`mt-2 flex items-center gap-1 text-xs font-semibold self-start p-1 bg-transparent border-0 cursor-pointer ${isDark ? 'text-gray-400 hover:text-white' : 'text-[#717C75] hover:text-[#2D332F]'}`}
      >
        <CornerDownLeft className="w-4 h-4" />
        <span>Back to Login</span>
      </button>

      {/* Register card content */}
      <div className="my-auto py-4 space-y-5">
        <div className="space-y-1.5 text-left">
          <h2 className="text-2xl font-black tracking-tight font-sans">
            Create Eco-Account
          </h2>
          <p className={`text-xs ${isDark ? 'text-gray-300' : 'text-[#717C75]'}`}>
            Register on the GreenDispatch Accra network to connect with aboboyaa collectors instantly.
          </p>
        </div>

        <form onSubmit={handleRegisterSubmit} className="space-y-3.5 text-left">
          
          {/* Full Name */}
          <div className="space-y-1">
            <label className={`text-[11px] font-extrabold tracking-wider uppercase ${isDark ? 'text-gray-400' : 'text-[#2D332F]'}`}>
              Full Legal Name
            </label>
            <div className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl border-2 transition-all ${isDark ? 'border-gray-800 bg-gray-900 focus-within:border-[#006B3F]' : 'border-[#E8ECE0] bg-white focus-within:border-[#006B3F]'}`}>
              <User className={`w-4 h-4 ${isDark ? 'text-gray-650' : 'text-[#717C75]'}`} />
              <input
                id="register-name-input"
                type="text"
                placeholder="eg. Kofi Boakye"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                disabled={loading}
                className="w-full bg-transparent text-sm focus:outline-none text-[#2D332F] dark:text-white"
              />
            </div>
          </div>

          {/* Email */}
          <div className="space-y-1">
            <label className={`text-[11px] font-extrabold tracking-wider uppercase ${isDark ? 'text-gray-400' : 'text-[#2D332F]'}`}>
              Email Address (Optional)
            </label>
            <div className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl border-2 transition-all ${isDark ? 'border-gray-800 bg-gray-900 focus-within:border-[#006B3F]' : 'border-[#E8ECE0] bg-white focus-within:border-[#006B3F]'}`}>
              <Mail className={`w-4 h-4 ${isDark ? 'text-gray-650' : 'text-[#717C75]'}`} />
              <input
                id="register-email-input"
                type="email"
                placeholder="eg. kofi@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                className="w-full bg-transparent text-sm focus:outline-none text-[#2D332F] dark:text-white"
              />
            </div>
          </div>

          {/* Phone Number */}
          <div className="space-y-1">
            <label className={`text-[11px] font-extrabold tracking-wider uppercase ${isDark ? 'text-gray-400' : 'text-[#2D332F]'}`}>
              Ghana Phone Number (MoMo Account)
            </label>
            <div className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl border-2 transition-all ${isDark ? 'border-gray-800 bg-gray-900 focus-within:border-[#006B3F]' : 'border-[#E8ECE0] bg-white focus-within:border-[#006B3F]'}`}>
              <Phone className={`w-4 h-4 ${isDark ? 'text-gray-650' : 'text-[#717C75]'}`} />
              <input
                id="register-phone-input"
                type="tel"
                placeholder="0244123456"
                maxLength={10}
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                disabled={loading}
                className="w-full bg-transparent text-sm focus:outline-none font-mono text-[#2D332F] dark:text-white"
              />
            </div>
          </div>

          {/* MoMo Provider Options */}
          <div className="space-y-1.5">
            <label className={`text-[11px] font-extrabold tracking-wider uppercase ${isDark ? 'text-gray-400' : 'text-[#2D332F]'}`}>
              Default Payment Method
            </label>
            <div className="grid grid-cols-3 gap-2">
              {MOMO_PROVIDERS.map(prov => (
                <button
                  id={`momo-prov-${prov.id}`}
                  key={prov.id}
                  type="button"
                  onClick={() => setMomoProvider(prov.id)}
                  className={`py-2 px-1.5 rounded-lg text-[10px] font-bold text-center border-2 transition-all select-none cursor-pointer flex flex-col items-center justify-center gap-1.5 ${momoProvider === prov.id ? (isDark ? 'border-[#006B3F] bg-[#006B3F]/20' : 'border-[#006B3F] bg-[#F4F6F0] text-[#006B3F]') : (isDark ? 'border-gray-800 bg-gray-900 text-gray-400' : 'border-[#E8ECE0] bg-white text-[#717C75]')}`}
                >
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: prov.color }} />
                  <span>{prov.logoText.toUpperCase()}</span>
                </button>
              ))}
            </div>
          </div>

          {error && (
            <div className="bg-red-500/10 text-red-500 p-2 text-xs font-mono rounded">
              {error}
            </div>
          )}

          {/* Register action button */}
          <button
            id="register-submit-btn"
            type="submit"
            disabled={loading}
            className="w-full mt-2 bg-[#006B3F] hover:bg-[#005230] text-white py-3 px-5 rounded-xl font-bold flex items-center justify-center gap-2 shadow-sm transition-all active:scale-[0.98] cursor-pointer"
          >
            <span>{loading ? 'Creating Account...' : 'Submit & Receive OTP'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Switch back to Login */}
      <div className="pt-3 border-t border-[#E8ECE0] text-center text-xs space-y-1">
        <span className={isDark ? 'text-gray-500' : 'text-[#717C75]'}>Already registered? </span>
        <button 
          id="register-to-login-btn"
          onClick={() => navigate('LOGIN')}
          className="text-[#006B3F] hover:underline font-bold bg-transparent border-0 cursor-pointer"
        >
          Access Login Instead
        </button>
      </div>

    </div>
  );
};
