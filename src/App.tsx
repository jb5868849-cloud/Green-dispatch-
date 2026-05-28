import { AuthProvider } from './context/AuthContext';
import { AppProvider, useApp } from './context/AppContext';
import { useAuth } from './context/AuthContext';

// Import Screens
import { SplashScreen } from './screens/SplashScreen';
import { LoginScreen } from './screens/LoginScreen';
import { RegisterScreen } from './screens/RegisterScreen';
import { OTPVerificationScreen } from './screens/OTPVerificationScreen';
import { HomeScreen } from './screens/HomeScreen';
import { RequestPickupScreen } from './screens/RequestPickupScreen';
import { TrackingScreen } from './screens/TrackingScreen';
import { DriverDetailsScreen } from './screens/DriverDetailsScreen';
import { ChatScreen } from './screens/ChatScreen';
import { PaymentScreen } from './screens/PaymentScreen';
import { RatingScreen } from './screens/RatingScreen';
import { HistoryScreen } from './screens/HistoryScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { SettingsScreen } from './screens/SettingsScreen';

import { 
  Wifi, Battery, ShieldAlert, Cpu, Sparkles, Database, 
  Smartphone, UserCheck, MessageSquarePlus, RefreshCcw 
} from 'lucide-react';

function NavigationRouter() {
  const { currentScreen } = useApp();

  switch (currentScreen) {
    case 'SPLASH':
      return <SplashScreen />;
    case 'LOGIN':
      return <LoginScreen />;
    case 'REGISTER':
      return <RegisterScreen />;
    case 'OTP':
      return <OTPVerificationScreen />;
    case 'HOME':
      return <HomeScreen />;
    case 'REQUEST':
      return <RequestPickupScreen />;
    case 'TRACKING':
      return <TrackingScreen />;
    case 'DRIVER_DETAILS':
      return <DriverDetailsScreen />;
    case 'CHAT':
      return <ChatScreen />;
    case 'PAYMENT':
      return <PaymentScreen />;
    case 'RATING':
      return <RatingScreen />;
    case 'HISTORY':
      return <HistoryScreen />;
    case 'PROFILE':
      return <ProfileScreen />;
    case 'SETTINGS':
      return <SettingsScreen />;
    default:
      return <SplashScreen />;
  }
}

function PhoneShellSimulator() {
  const { theme, currentScreen, navigate, activeRequest, startMatchingSimulation } = useApp();
  const { user, verifyOTP } = useAuth();

  const isDark = theme === 'dark';

  // Fast developer bypass logins
  const handleSandboxBypassLogin = async () => {
    navigate('SPLASH');
    // Set simulated telephone session properties
    const testCode = '1234';
    localStorage.setItem('greendispatch_user', JSON.stringify({
      id: 'usr_sandbox_99',
      phoneNumber: '0244555123',
      fullName: 'Chief Borla Patron (Sandbox)',
      email: 'patron@greendispatch.gh',
      role: 'customer',
      isVerified: true,
      momoProvider: 'MTN',
      momoNumber: '0244555123',
      createdAt: new Date().toISOString(),
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150'
    }));
    window.location.reload();
  };

  // Quick state details for DB inspectors
  const dbSchemas = {
    User: {
      id: 'VARCHAR(100) PRIMARY KEY',
      fullName: 'VARCHAR(255) NOT NULL',
      phoneNumber: 'VARCHAR(40) UNIQUE NOT NULL',
      email: 'VARCHAR(150)',
      role: "'customer' | 'driver' | 'admin'",
      momoProvider: "'MTN' | 'Telecel' | 'AirtelTigo' DEFAULT 'MTN'",
      momoNumber: 'VARCHAR(40)'
    },
    PickupRequest: {
      id: 'VARCHAR(100) PRIMARY KEY',
      customerId: 'VARCHAR(100) REFERENCES User(id)',
      driverId: 'VARCHAR(100) REFERENCES Driver(id) NULL',
      wasteType: 'VARCHAR(50) NOT NULL',
      pickupAddress: 'TEXT NOT NULL',
      pickupLatitude: 'DECIMAL(9,6) NOT NULL',
      pickupLongitude: 'DECIMAL(9,6) NOT NULL',
      estimatedPrice: 'DECIMAL(10,2) NOT NULL',
      status: "'searching' | 'assigned' | 'driver_arrived' | 'picked_up' | 'completed' | 'cancelled'"
    },
    Payment: {
      id: 'VARCHAR(100) PRIMARY KEY',
      requestId: 'VARCHAR(100) REFERENCES PickupRequest(id)',
      amount: 'DECIMAL(10,2) NOT NULL',
      method: "'MTN_MOMO' | 'TELECEL_CASH' | 'AIRTELTIGO_MONEY'",
      paymentNumber: 'VARCHAR(40) NOT NULL',
      status: "'pending' | 'processing' | 'completed' | 'failed'"
    }
  };

  return (
    <div className={`flex flex-col lg:flex-row items-center justify-center gap-8 min-h-screen p-6 transition-colors duration-300 ${isDark ? 'bg-[#14221A] text-white' : 'bg-[#F9FAF7] text-[#2D332F]'}`}>
      
      {/* LEFT: Premium Smartphone Shell */}
      <div className={`relative w-[340px] h-[680px] rounded-[48px] border-[12px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.3)] shrink-0 overflow-hidden flex flex-col justify-between transition-all select-none ${isDark ? 'bg-[#14221A] border-[#2D332F] shadow-black/40' : 'bg-white border-[#2D332F] shadow-[#717C75]/10 shadow-2xl'}`}>
        
        {/* Dynamic Island Camera Dot */}
        <div className="absolute top-3 inset-x-0 mx-auto w-24 h-5 rounded-full bg-black z-30 flex items-center justify-end px-3">
          <div className="w-1.5 h-1.5 rounded-full bg-blue-900" />
        </div>

        {/* Smartphone top bar parameters */}
        <div className={`h-11 pt-2.5 px-6 flex items-center justify-between text-[11px] font-bold z-20 transition-colors uppercase select-none ${isDark ? 'bg-[#14221A]/20 text-gray-300' : 'bg-white/10 text-[#4A544E]'}`}>
          <span className="font-mono">15:33 <span className="text-[9px] font-sans">MTN-GH</span></span>
          <div className="flex items-center gap-1.5">
            <Wifi className="w-3.5 h-3.5 text-[#006B3F]" />
            <span className="text-[9px] font-mono leading-none">5G</span>
            <Battery className="w-4 h-4 text-[#006B3F] fill-[#006B3F]" />
          </div>
        </div>

        {/* Nested App Screens */}
        <div className="flex-1 w-full overflow-hidden relative">
          <NavigationRouter />
        </div>

        {/* Interactive Bottom Indicator Pillar */}
        <div className="bg-transparent h-4 w-full flex items-center justify-center z-20 pb-1 shrink-0">
          <div className="w-28 h-1 rounded-full bg-gray-400" />
        </div>

      </div>

      {/* RIGHT: High Fidelity Eco-Sandbox Panel */}
      <div className={`w-full max-w-[420px] rounded-3xl p-6 border text-left flex flex-col gap-5 ${isDark ? 'bg-[#1b2b22] border-[#2D332F]/50' : 'bg-white border-[#E8ECE0] shadow-sm'}`}>
        
        <div className="flex items-center gap-2 border-b pb-3 border-gray-100/10">
          <div className="p-2 bg-[#006B3F] text-white rounded-xl">
            <Cpu className="w-5 h-5 animate-spin" />
          </div>
          <div>
            <h2 className="text-base font-black text-[#006B3F]">GreenDispatch Sandbox</h2>
            <p className="text-[10.5px] text-[#717C75]"> Accra Core Engine Simulator</p>
          </div>
        </div>

        {/* Sandbox fast actions */}
        <div className="space-y-3">
          <span className="text-[10px] font-bold text-[#006B3F] uppercase tracking-widest block font-mono">Quick Simulation Audits</span>
          
          <div className="grid grid-cols-1 gap-2 text-xs">
            
            <button
              id="sandbox-login-bypass"
              onClick={handleSandboxBypassLogin}
              className="py-2.5 px-3 rounded-lg bg-[#006B3F] text-white font-bold flex items-center gap-2 hover:bg-[#005230] active:scale-95 transition-all text-left cursor-pointer"
            >
              <UserCheck className="w-4 h-4" />
              <span>Simulate Auto Login to Main Dashboard</span>
            </button>

            <button
              id="sandbox-match-driver"
              onClick={async () => {
                if (currentScreen !== 'TRACKING') {
                  alert("Please click 'Request Waste Pickup' on general list, confirm the order, then run matching inside tracker!");
                  return;
                }
                alert("Triggering automatic WebSocket dispatch connection...");
                startMatchingSimulation();
              }}
              className="py-2.5 px-3 rounded-lg bg-[#F4F6F0] hover:bg-[#E8ECE0] text-[#2D332F] font-bold flex items-center gap-2 border border-[#E8ECE0] active:scale-95 transition-all text-left cursor-pointer"
            >
              <Smartphone className="w-4 h-4 text-[#006B3F]" />
              <span>Simulate WebSockets Driver Match</span>
            </button>

            <button
              id="sandbox-reset-session"
              onClick={() => {
                localStorage.clear();
                window.location.reload();
              }}
              className="py-2.5 px-3 rounded-lg border border-dashed border-red-500/40 text-red-500 font-bold flex items-center gap-2 hover:bg-red-500/5 active:scale-95 transition-all text-left cursor-pointer"
            >
              <RefreshCcw className="w-4 h-4" />
              <span>Hard Reset Sandbox Memory</span>
            </button>

          </div>
        </div>

        {/* Database schemas drawer viewer (Relational models alignment, matching task) */}
        <div className="space-y-2 border-t pt-4 border-gray-100/10">
          <span className="text-[10px] font-bold text-[#4A544E] uppercase tracking-widest flex items-center gap-1.5">
            <Database className="w-4 h-4 text-[#006B3F]" />
            <span>DRF / PostgreSQL Relational Models</span>
          </span>

          <div className="bg-gray-950/40 border border-[#E8ECE0]/30 p-3 rounded-xl max-h-[170px] overflow-y-auto text-[10px] space-y-3 font-mono">
            {Object.entries(dbSchemas).map(([model, fields]) => (
              <div key={model} className="space-y-1">
                <span className="text-emerald-400 font-bold block">{model} Model:</span>
                <div className="pl-3.5 border-l border-emerald-900/60 text-gray-400 space-y-0.5">
                  {Object.entries(fields).map(([name, datatype]) => (
                    <div key={name} className="flex justify-between">
                      <span className="text-gray-300 font-bold">{name}:</span>
                      <span className="text-yellow-600/90">{datatype}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}

export default function App() {
  return (
    <div id="green-dispatch-app" className="min-h-screen text-center">
      <AuthProvider>
        <AppProvider>
          <PhoneShellSimulator />
        </AppProvider>
      </AuthProvider>
    </div>
  );
}
