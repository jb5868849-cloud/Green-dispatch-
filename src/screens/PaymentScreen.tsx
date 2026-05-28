import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { MOMO_PROVIDERS } from '../constants';
import { PaymentMethod } from '../types';
import { CornerDownLeft, ShieldCheck, DollarSign, Wallet, CheckCircle, RefreshCw, Smartphone } from 'lucide-react';

export const PaymentScreen: React.FC = () => {
  const { theme, activeRequest, activePayment, processMomoPayment, navigate } = useApp();
  const { user } = useAuth();

  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('MTN_MOMO');
  const [phoneNo, setPhoneNo] = useState(user?.momoNumber || user?.phoneNumber || '');
  const [loading, setLoading] = useState(false);
  
  // Interactive Overlays
  const [showUssdPopup, setShowUssdPopup] = useState(false);
  const [momoPin, setMomoPin] = useState('');
  const [paymentDone, setPaymentDone] = useState(false);
  const [finalTxId, setFinalTxId] = useState('');

  const isDark = theme === 'dark';

  if (!activeRequest) {
    return (
      <div className={`p-6 text-center select-none h-full flex flex-col items-center justify-center ${isDark ? 'bg-gray-950 text-white' : 'bg-gray-50 text-gray-900'}`}>
        <p className="text-sm text-gray-400">Rider must complete collection to pay.</p>
        <button onClick={() => navigate('HOME')} className="mt-4 bg-emerald-600 px-4 py-2 rounded text-xs text-white">
          Go Home
        </button>
      </div>
    );
  }

  const handleMomoFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNo || phoneNo.length < 10) {
      alert("Please provide a valid 10-digit Ghana Mobile Money Wallet phone number.");
      return;
    }

    setLoading(true);
    // Open SIM USSD PIN Modal after 1.5 seconds representation
    setTimeout(() => {
      setLoading(false);
      setShowUssdPopup(true);
    }, 1500);
  };

  const handleUssdPinAuthorization = async () => {
    if (momoPin.length < 4) {
      alert("Please enter your 4-digit Mobile Wallet PIN to authorize payment.");
      return;
    }

    setShowUssdPopup(false);
    setLoading(true);

    const matchMethod = selectedMethod;
    const ok = await processMomoPayment(matchMethod, phoneNo);

    setLoading(false);
    if (ok) {
      setFinalTxId('TXN-' + Math.random().toString(36).substr(2, 9).toUpperCase());
      setPaymentDone(true);
    }
  };

  // Get matching provider accents
  const getProviderClass = (id: PaymentMethod) => {
    switch(id) {
      case 'MTN_MOMO': return { name: 'MTN Mobile Money', color: '#FBBF24', textColor: 'text-gray-900' };
      case 'TELECEL_CASH': return { name: 'Telecel Cash', color: '#EF4444', textColor: 'text-white' };
      case 'AIRTELTIGO_MONEY': return { name: 'AirtelTigo Money', color: '#3B82F6', textColor: 'text-white' };
    }
  };

  return (
    <div className={`flex flex-col h-full overflow-y-auto select-none p-6 text-left relative ${isDark ? 'bg-gray-950 text-white' : 'bg-gray-50 text-gray-900'}`}>
      
      {!paymentDone ? (
        <>
          {/* Header */}
          <button 
            id="payment-cancel-btn"
            onClick={() => navigate('TRACKING')}
            className={`mt-2 flex items-center gap-1.5 text-xs font-bold self-start p-1 bg-transparent border-0 cursor-pointer ${isDark ? 'text-gray-450 hover:text-white' : 'text-gray-500 hover:text-gray-800'}`}
          >
            <CornerDownLeft className="w-4 h-4" />
            <span>Cancel</span>
          </button>

          <div className="mt-4 mb-5 space-y-1">
            <h2 className="text-2xl font-black tracking-tight font-sans">
              Checkout & Pay
            </h2>
            <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-650'}`}>
              Authorize standard GHS Mobile Money charges for your eco Borla pickup securely.
            </p>
          </div>

          <form onSubmit={handleMomoFormSubmit} className="space-y-4">
            
            {/* Payment Summary Box */}
            <div className={`p-4 rounded-2xl border flex items-center justify-between ${isDark ? 'bg-gray-900 border-gray-850' : 'bg-white border-emerald-50 shadow-sm'}`}>
              <div>
                <span className="text-[10px] uppercase font-bold text-gray-450">Total Collection Fee</span>
                <h4 className="text-xl font-black text-emerald-600 font-mono">GH₵ {activeRequest.estimatedPrice}.00</h4>
              </div>
              <div className="text-right text-[10px] text-gray-400 leading-normal">
                <span>Ref: {activeRequest.id.split('_')[1]}</span>
                <br />
                <span>Type: {activeRequest.wasteType.toUpperCase()}</span>
              </div>
            </div>

            {/* Provider Grid */}
            <div className="space-y-1.5">
              <label className={`text-[10.5px] font-black tracking-widest uppercase ${isDark ? 'text-gray-400' : 'text-gray-700'}`}>
                Mobile Money Network
              </label>
              <div className="grid grid-cols-1 gap-1.5">
                {(['MTN_MOMO', 'TELECEL_CASH', 'AIRTELTIGO_MONEY'] as PaymentMethod[]).map(mtd => {
                  const info = getProviderClass(mtd);
                  const isCur = selectedMethod === mtd;
                  return (
                    <button
                      id={`momo-btn-${mtd}`}
                      key={mtd}
                      type="button"
                      onClick={() => setSelectedMethod(mtd)}
                      className={`p-3 rounded-xl border-2 flex items-center gap-3 transition-all cursor-pointer text-left ${isCur ? 'border-emerald-600' : (isDark ? 'border-gray-800 bg-gray-900/60' : 'border-gray-200 bg-white')}`}
                    >
                      <div className="w-4 h-4 rounded-full border-2 border-emerald-500 flex items-center justify-center">
                        {isCur && <div className="w-2.5 h-2.5 rounded-full bg-emerald-600" />}
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: info!.color }} />
                        <span className="text-xs font-bold">{info!.name}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* MoMo Number Inputs */}
            <div className="space-y-1">
              <label className={`text-[10.5px] font-black tracking-widest uppercase ${isDark ? 'text-gray-400' : 'text-gray-700'}`}>
                Wallet Phone Number
              </label>
              <div className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl border-2 ${isDark ? 'border-gray-800 bg-gray-900/60' : 'border-emerald-110 bg-white'}`}>
                <Smartphone className="w-4 h-4 text-emerald-600" />
                <input
                  id="momo-checkout-phone"
                  required
                  type="tel"
                  maxLength={10}
                  value={phoneNo}
                  onChange={(e) => setPhoneNo(e.target.value)}
                  className="w-full bg-transparent text-sm focus:outline-none focus:ring-0 font-mono"
                  placeholder="eg. 0244123456"
                />
              </div>
            </div>

            <div className={`p-3 rounded-lg border flex gap-2 text-[10px] leading-relaxed text-left opacity-90 ${isDark ? 'bg-emerald-950/20 border-emerald-900/40 text-emerald-350' : 'bg-emerald-50 border-emerald-100 text-emerald-900'}`}>
              <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0" />
              <span>We invoke automatic Ghana Telecom API bridges. Keep your handset nearby to authorize the immediate USSD PIN challenge.</span>
            </div>

            <button
              id="momo-pay-submit"
              type="submit"
              disabled={loading}
              className={`w-full py-3.5 rounded-xl text-center font-bold flex items-center justify-center gap-2 transition-transform active:scale-95 text-white ${loading ? 'bg-gray-700 text-gray-500' : 'bg-emerald-600 hover:bg-emerald-505'}`}
            >
              <Wallet className="w-4 h-4" />
              <span>{loading ? 'Bridging Telecom Gateways...' : `Authorize GH₵ ${activeRequest.estimatedPrice}.00 MoMo Wallet`}</span>
            </button>

          </form>
        </>
      ) : (
        /* SUCCESS RECEIPT WINDOW */
        <div className="my-auto space-y-6 animate-fade-in py-4 text-center">
          <div className="flex flex-col items-center gap-3.5">
            <div className="p-4 rounded-full bg-emerald-500 text-white animate-pulse">
              <CheckCircle className="w-12 h-12" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-emerald-600">Payment Confirmed!</h2>
              <p className={`text-xs mt-0.5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                Transaction completed successfully via {selectedMethod.replace('_', ' ')}
              </p>
            </div>
          </div>

          {/* Receipt Form */}
          <div className={`p-4 rounded-2xl border text-xs text-left font-mono space-y-2.5 ${isDark ? 'bg-gray-900 border-gray-850' : 'bg-white border-emerald-105 shadow-md'}`}>
            <h4 className="border-b border-gray-100/10 pb-2 text-center text-[10px] font-black font-sans uppercase tracking-widest text-emerald-600">
              Official Borla E-Receipt
            </h4>
            <div className="flex justify-between">
              <span className="text-gray-450">Receipt Ref:</span>
              <span className="font-bold">{activeRequest.id.substring(4, 10).toUpperCase()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-450">Telco TxID:</span>
              <span className="font-bold font-mono">{finalTxId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-450">Paid Wallet:</span>
              <span className="font-bold">{phoneNo}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-450">Weight multiplier:</span>
              <span className="font-bold">Standard Sacks</span>
            </div>
            <hr className="border-gray-120/10" />
            <div className="flex justify-between font-sans text-sm font-extrabold text-emerald-600">
              <span>Amount Paid:</span>
              <span className="font-mono">GH₵ {activeRequest.estimatedPrice}.00</span>
            </div>
          </div>

          <button
            id="receipt-go-home"
            onClick={() => navigate('HOME')}
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-3.5 px-6 rounded-xl font-bold shadow-md transform active:scale-95"
          >
            Go Back Home
          </button>
        </div>
      )}

      {/* DETAILED USSD SIMULATOR POPUP (Absolutely incredible and highly realistic!) */}
      {showUssdPopup && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-6 z-50">
          <div className="bg-[#1C1F2B] text-gray-200 w-full max-w-sm rounded-2xl p-5 border-2 border-gray-800 shadow-2xl font-mono text-left animate-fade-in relative">
            <h4 className="text-xs font-bold text-amber-400 border-b border-gray-800 pb-2 mb-3.5 flex items-center gap-1">
              <Smartphone className="w-4 h-4 text-amber-400" />
              <span>[SIMULATED] MoMo network USSD Push</span>
            </h4>
            <p className="text-[11.5px] leading-relaxed mb-4 text-emerald-350">
              Yello! Do you want to authorize payment of <strong className="font-bold text-white">GHS {activeRequest.estimatedPrice}.00</strong> to "GREENDISPATCH WASTE SERVICES"? 
              <br />
              <span className="text-gray-500 mt-1 block">Enter your 4-digit secret PIN:</span>
            </p>

            <div className="space-y-4">
              <input
                id="ussd-pin-entry"
                type="password"
                maxLength={4}
                value={momoPin}
                onChange={(e) => setMomoPin(e.target.value.replace(/\D/g, ''))}
                className="w-full bg-gray-950 border border-gray-800 rounded px-3 py-2 text-center font-bold font-mono tracking-widest text-white text-lg focus:outline-none"
                placeholder="••••"
              />
              
              <div className="flex gap-2.5 text-xs text-center font-sans font-bold pt-1.5">
                <button
                  id="ussd-cancel"
                  onClick={() => setShowUssdPopup(false)}
                  className="flex-1 bg-gray-800 hover:bg-gray-750 text-white py-2 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  id="ussd-send-pin"
                  onClick={handleUssdPinAuthorization}
                  className="flex-1 bg-amber-500 hover:bg-amber-450 text-gray-950 py-2 rounded-lg"
                >
                  Send PIN
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
