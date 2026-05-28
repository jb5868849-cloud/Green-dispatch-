import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { CornerDownLeft, Shield, Lock, CheckCircle, RefreshCw } from 'lucide-react';

export const OTPVerificationScreen: React.FC = () => {
  const { verifyOTP, otpCode, tempPhone } = useAuth();
  const { theme, navigate, showCustomToast } = useApp();
  
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(59);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(t => (t > 0 ? t - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleVerifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (code.length < 4) {
      setError('Please provide the full 4-digit code.');
      return;
    }

    setLoading(true);
    const success = await verifyOTP(code);
    setLoading(false);

    if (success) {
      showCustomToast("Login Active! 👋", "Welcome verified GreenDispatch subscriber.");
      navigate('HOME');
    } else {
      setError('Invalid or expired OTP. Please use the simulated code or pass 1234.');
    }
  };

  const isDark = theme === 'dark';

  return (
    <div className={`flex flex-col justify-between h-full p-6 select-none ${isDark ? 'bg-gray-950 text-white' : 'bg-gray-50 text-gray-900'}`}>
      
      {/* Navigate back */}
      <button 
        id="otp-back-btn"
        onClick={() => navigate('LOGIN')}
        className={`mt-2 flex items-center gap-1 text-xs font-semibold self-start p-1 bg-transparent border-0 cursor-pointer ${isDark ? 'text-gray-450 hover:text-white' : 'text-gray-500 hover:text-gray-800'}`}
      >
        <CornerDownLeft className="w-4 h-4" />
        <span>Modify Number</span>
      </button>

      {/* Main OTP Panel content */}
      <div className="my-auto space-y-6">
        <div className="space-y-2 text-left">
          <div className="w-12 h-12 rounded-2xl bg-emerald-600/10 flex items-center justify-center text-emerald-600 mb-2">
            <Shield className="w-6 h-6 stroke-[2]" />
          </div>
          <h2 className="text-2xl font-black tracking-tight font-sans">
            Verify Your SIM
          </h2>
          <p className={`text-xs ${isDark ? 'text-gray-450' : 'text-gray-650'}`}>
            We sent a 4-digit OTP code to <strong className="font-semibold text-emerald-500">{tempPhone || 'your handset'}</strong>. Enter it here:
          </p>
        </div>

        {/* Inputs */}
        <form onSubmit={handleVerifySubmit} className="space-y-4 text-left">
          <div className="space-y-2">
            <div className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 transition-all ${error ? 'border-red-500 bg-red-50/5' : (isDark ? 'border-gray-800 bg-gray-900 focus-within:border-emerald-500' : 'border-emerald-100 bg-white focus-within:border-emerald-600')}`}>
              <Lock className={`w-5 h-5 ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
              <input
                id="otp-code-input"
                type="text"
                maxLength={4}
                placeholder="0000"
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                disabled={loading}
                className="w-full bg-transparent text-lg font-mono font-bold tracking-[0.4em] focus:outline-none placeholder:text-gray-600"
              />
            </div>
          </div>

          {/* Quick Simulation Help Card (Crucial for high fidelity web interactions!) */}
          {otpCode && (
            <div className={`p-3 rounded-lg border text-xs flex flex-col gap-1 text-left ${isDark ? 'bg-emerald-950/20 border-emerald-900/60 text-emerald-350' : 'bg-emerald-50 border-emerald-100 text-emerald-900'}`}>
              <span className="font-bold flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-emerald-600">
                <CheckCircle className="w-4 h-4" />
                SIM Network Emulator
              </span>
              <p className="leading-relaxed text-[10.5px]">
                Your device received the SMS! Simply enter the active code: <strong className="text-emerald-500 font-bold font-mono text-sm bg-emerald-500/10 px-1.5 rounded">{otpCode}</strong> to bypass.
              </p>
            </div>
          )}

          {error && (
            <div className="bg-red-500/10 text-red-500 p-2 text-xs font-mono rounded">
              {error}
            </div>
          )}

          {/* Submit Action */}
          <button
            id="otp-submit-btn"
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-3.5 px-5 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-95"
          >
            <span>{loading ? 'Validating...' : 'Verify & Continue'}</span>
          </button>
        </form>

        {/* Resend OTP details */}
        <div className="flex items-center justify-between text-xs font-semibold px-1">
          <span className={isDark ? 'text-gray-500' : 'text-gray-450'}>Didn't receive SMS?</span>
          {timer > 0 ? (
            <span className="text-gray-500 font-mono">Resend in {timer}s</span>
          ) : (
            <button
              id="otp-resend-btn"
              onClick={() => {
                setTimer(59);
                alert(`[SIMULATION] Verification SMS resent! Use code: ${otpCode || '1234'}`);
              }}
              className="text-emerald-500 hover:text-emerald-400 flex items-center gap-1 bg-transparent border-0 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Resend Now</span>
            </button>
          )}
        </div>
      </div>

    </div>
  );
};
