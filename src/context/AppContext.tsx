import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { PickupRequest, Driver, Message, Rating, Notification, WasteCategory, PaymentMethod, Payment } from '../types';
import { SEED_DRIVERS, GHANA_REGIONS } from '../constants';
import { useAuth } from './AuthContext';

type ActiveTab = 'home' | 'history' | 'profile' | 'settings';

interface AppContextType {
  theme: 'light' | 'dark';
  setTheme: (t: 'light' | 'dark') => void;
  language: 'en' | 'fr' | 'twi' | 'ga';
  setLanguage: (lang: 'en' | 'fr' | 'twi' | 'ga') => void;
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  currentScreen: string;
  navigate: (screen: string) => void;
  
  // Geolocation & Maps
  mapCenter: { latitude: number; longitude: number; name: string };
  setMapCenterByRegion: (regionName: string) => void;
  userCoords: { latitude: number; longitude: number };
  setUserCoords: (coords: { latitude: number; longitude: number }) => void;
  nearbyDrivers: Driver[];
  
  // Requests States
  requests: PickupRequest[];
  activeRequest: PickupRequest | null;
  assignedDriver: Driver | null;
  etaMinutes: number;
  
  // Request Operations
  createPickupRequest: (params: {
    wasteType: WasteCategory;
    pickupAddress: string;
    notes?: string;
    imageUrl?: string;
    scheduledTime?: string;
    estimatedPrice: number;
  }) => Promise<void>;
  cancelActiveRequest: () => void;
  
  // Chat
  chatMessages: Message[];
  sendChatMessage: (text: string) => void;
  unreadMessageCount: number;
  triggerVoiceCall: () => void;
  
  // Payment
  payments: Payment[];
  activePayment: Payment | null;
  processMomoPayment: (method: PaymentMethod, phoneNumber: string) => Promise<boolean>;
  
  // Rating
  ratings: Rating[];
  submitDriverRating: (stars: number, feedback: string) => Promise<void>;
  
  // Notifications
  notifications: Notification[];
  markNotificationRead: (id: string) => void;
  cleanNotifications: () => void;
  showCustomToast: (title: string, body: string) => void;
  
  // Simulation trigger helpers for the user / UI testers
  startMatchingSimulation: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  
  // Settings & Navigation
  const [theme, setThemeState] = useState<'light' | 'dark'>('light');
  const [language, setLanguage] = useState<'en' | 'fr' | 'twi' | 'ga'>('en');
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [currentScreen, setCurrentScreen] = useState<string>('SPLASH'); // Matches requested screen routing

  useEffect(() => {
    // Media query background colors or local storage
    const storedTheme = localStorage.getItem('greendispatch_theme');
    if (storedTheme === 'dark' || storedTheme === 'light') {
      setThemeState(storedTheme);
    }
  }, []);

  const setTheme = (t: 'light' | 'dark') => {
    setThemeState(t);
    localStorage.setItem('greendispatch_theme', t);
  };

  // Location details (Initial is Kwame Nkrumah Circle, Accra - heavy aboboyaa center!)
  const [mapCenter, setMapCenter] = useState({
    latitude: 5.5694,
    longitude: -0.2104,
    name: 'Kwame Nkrumah Circle, Accra'
  });
  const [userCoords, setUserCoords] = useState({ latitude: 5.5694, longitude: -0.2104 });
  const [nearbyDrivers, setNearbyDrivers] = useState<Driver[]>([]);
  
  // Active states
  const [requests, setRequests] = useState<PickupRequest[]>([]);
  const [activeRequest, setActiveRequest] = useState<PickupRequest | null>(null);
  const [assignedDriver, setAssignedDriver] = useState<Driver | null>(null);
  const [etaMinutes, setEtaMinutes] = useState<number>(0);
  
  // Chat and Communications
  const [chatMessages, setChatMessages] = useState<Message[]>([]);
  const [unreadMessageCount, setUnreadMessageCount] = useState<number>(0);

  // Payments & History
  const [payments, setPayments] = useState<Payment[]>([]);
  const [activePayment, setActivePayment] = useState<Payment | null>(null);
  const [ratings, setRatings] = useState<Rating[]>([]);

  // Notifications
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // Local storage for history hydration
  useEffect(() => {
    if (user) {
      const storedRequests = localStorage.getItem(`greendispatch_reqs_${user.id}`);
      const storedPayments = localStorage.getItem(`greendispatch_payments_${user.id}`);
      const storedRatings = localStorage.getItem(`greendispatch_ratings_${user.id}`);
      
      if (storedRequests) setRequests(JSON.parse(storedRequests));
      if (storedPayments) setPayments(JSON.parse(storedPayments));
      if (storedRatings) setRatings(JSON.parse(storedRatings));
    }
  }, [user]);

  // Handle Nearby Drivers loading when map changes
  useEffect(() => {
    const drivers = SEED_DRIVERS(mapCenter.latitude, mapCenter.longitude);
    setNearbyDrivers(drivers);
  }, [mapCenter]);

  // Navigate utility
  const navigate = (screen: string) => {
    setCurrentScreen(screen);
    // Auto sync tabs
    if (screen === 'HOME') setActiveTab('home');
    if (screen === 'HISTORY') setActiveTab('history');
    if (screen === 'PROFILE') setActiveTab('profile');
    if (screen === 'SETTINGS') setActiveTab('settings');
  };

  // Switch Ghana Hotspot region
  const setMapCenterByRegion = (regionName: string) => {
    const matched = GHANA_REGIONS.find(r => r.name === regionName);
    if (matched) {
      setMapCenter({
        latitude: matched.latitude,
        longitude: matched.longitude,
        name: `${matched.name}, ${matched.city}`
      });
      setUserCoords({ latitude: matched.latitude, longitude: matched.longitude });
    }
  };

  // Push Notification utility
  const showCustomToast = (title: string, body: string, type: Notification['type'] = 'status_update') => {
    const newNotif: Notification = {
      id: 'notif_' + Math.random().toString(36).substr(2, 9),
      userId: user?.id || 'anonymous',
      title,
      body,
      type,
      isRead: false,
      createdAt: new Date().toISOString()
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  // Simulate incoming messages or drivers
  const simulateDriverMessages = [
    "Akwaaba! I am putting on my helmet now, heading to your location shortly.",
    "The traffic around Osu is tight, but I am dodging with the aboboyaa, wait fine for me.",
    "I have arrived at your borla pickup point. Please come outside so I load the bags.",
    "Perfect! Bags are safely fastened in the tricycle box. Preparing weight measurement."
  ];

  // Matching and status loop simulation
  const simulationTimerRef = useRef<NodeJS.Timeout | null>(null);
  const driverMoveIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const startMatchingSimulation = () => {
    if (!activeRequest) return;

    // Phase 1: Searching nearby drivers
    let countdown = 3;
    
    simulationTimerRef.current = setTimeout(() => {
      // Phase 2: Driver Assigned
      const availableDriver = nearbyDrivers[0] || SEED_DRIVERS(mapCenter.latitude, mapCenter.longitude)[0];
      const assigned = { ...availableDriver, status: 'assigned' as const };
      
      setAssignedDriver(assigned);
      setEtaMinutes(8); // Start with 8 mins ETA

      const updatedRequest: PickupRequest = {
        ...activeRequest,
        status: 'assigned',
        driverId: assigned.id,
        updatedAt: new Date().toISOString()
      };
      
      setActiveRequest(updatedRequest);
      showCustomToast(
        "Driver Matched! 🚀", 
        `${assigned.fullName} (${assigned.vehiclePlate}) is picking up your waste. ETA: 8 mins.`,
        'status_update'
      );

      // Start simulating map coordinates movement
      let step = 0;
      let driverLat = assigned.latitude;
      let driverLng = assigned.longitude;
      const targetLat = activeRequest.pickupLatitude;
      const targetLng = activeRequest.pickupLongitude;

      driverMoveIntervalRef.current = setInterval(() => {
        step += 1;
        // Shift 15% closer to target each step
        driverLat = driverLat + (targetLat - driverLat) * 0.18;
        driverLng = driverLng + (targetLng - driverLng) * 0.18;

        setAssignedDriver(prev => prev ? { ...prev, latitude: driverLat, longitude: driverLng } : null);
        setEtaMinutes(Math.max(1, Math.round(8 - step * 1.5)));

        // Send a driver message dynamically at specific steps
        if (step === 2) {
          const newMsg: Message = {
            id: 'msg_sim_' + step,
            requestId: activeRequest.id,
            senderId: assigned.id,
            senderRole: 'driver',
            text: simulateDriverMessages[0],
            timestamp: new Date().toISOString(),
            isRead: false
          };
          setChatMessages(prev => [...prev, newMsg]);
          setUnreadMessageCount(c => c + 1);
          showCustomToast(`New chat from ${assigned.fullName}`, simulateDriverMessages[0], 'chat_message');
        }

        if (step === 5) {
          const newMsg: Message = {
            id: 'msg_sim_' + step,
            requestId: activeRequest.id,
            senderId: assigned.id,
            senderRole: 'driver',
            text: simulateDriverMessages[1],
            timestamp: new Date().toISOString(),
            isRead: false
          };
          setChatMessages(prev => [...prev, newMsg]);
          setUnreadMessageCount(c => c + 1);
          showCustomToast(`New chat from ${assigned.fullName}`, simulateDriverMessages[1], 'chat_message');
        }

        // Check if arrived
        if (step >= 6 && step < 8) {
          setActiveRequest(prev => {
            if (prev && prev.status === 'assigned') {
              showCustomToast(
                "Aboboyaa Arrived! 🔔", 
                `${assigned.fullName} is waiting outside your premises to load your waste.`,
                'status_update'
              );
              // Send arrival chat message
              const newMsg: Message = {
                id: 'msg_sim_arr',
                requestId: activeRequest.id,
                senderId: assigned.id,
                senderRole: 'driver',
                text: simulateDriverMessages[2],
                timestamp: new Date().toISOString(),
                isRead: false
              };
              setChatMessages(prevMsgs => [...prevMsgs, newMsg]);
              setUnreadMessageCount(c => c + 1);
              return { ...prev, status: 'driver_arrived', updatedAt: new Date().toISOString() };
            }
            return prev;
          });
          setEtaMinutes(0);
        }

        // Picked Up
        if (step === 9) {
          setActiveRequest(prev => {
            if (prev && prev.status === 'driver_arrived') {
              showCustomToast(
                "Waste Loaded! ♻️", 
                `Your ${prev.wasteType.toUpperCase()} has been loaded. Heading to Accra Eco-Hub.`,
                'status_update'
              );
              return { ...prev, status: 'picked_up', updatedAt: new Date().toISOString() };
            }
            return prev;
          });
        }

        // Completed
        if (step >= 12) {
          if (driverMoveIntervalRef.current) clearInterval(driverMoveIntervalRef.current);
          
          setActiveRequest(prev => {
            if (prev) {
              const completed: PickupRequest = {
                ...prev,
                status: 'completed',
                updatedAt: new Date().toISOString()
              };
              
              // Move to lists
              setRequests(old => {
                const updated = [completed, ...old.filter(r => r.id !== completed.id)];
                if (user) localStorage.setItem(`greendispatch_reqs_${user.id}`, JSON.stringify(updated));
                return updated;
              });

              showCustomToast(
                "Pickup Successful! 🎉", 
                "Collection completed. Thank you for utilizing GreenDispatch eco-services!",
                'payment_completed'
              );

              // Auto navigate to the RATING screen!
              setTimeout(() => {
                navigate('RATING');
              }, 1500);

              return completed;
            }
            return null;
          });
        }

      }, 3500); // Trigger steps every 3.5 seconds for nice, visible progression pacing!

    }, 3000);
  };

  // Create active pickup request
  const createPickupRequest = async (params: {
    wasteType: WasteCategory;
    pickupAddress: string;
    notes?: string;
    imageUrl?: string;
    scheduledTime?: string;
    estimatedPrice: number;
  }) => {
    if (!user) return;

    // Terminate existing simulated runs
    if (simulationTimerRef.current) clearTimeout(simulationTimerRef.current);
    if (driverMoveIntervalRef.current) clearInterval(driverMoveIntervalRef.current);

    const newRequest: PickupRequest = {
      id: 'req_' + Math.random().toString(36).substr(2, 9),
      customerId: user.id,
      wasteType: params.wasteType,
      pickupAddress: params.pickupAddress,
      pickupLatitude: userCoords.latitude,
      pickupLongitude: userCoords.longitude,
      scheduledTime: params.scheduledTime,
      notes: params.notes,
      imageUrl: params.imageUrl || 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=300', // Eco trash illustration
      estimatedPrice: params.estimatedPrice,
      status: 'searching',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setActiveRequest(newRequest);
    setAssignedDriver(null);
    setChatMessages([]);
    setUnreadMessageCount(0);
    setEtaMinutes(0);

    // Save in general requests arrays
    setRequests(prev => {
      const updated = [newRequest, ...prev];
      localStorage.setItem(`greendispatch_reqs_${user.id}`, JSON.stringify(updated));
      return updated;
    });

    if (!params.scheduledTime) {
      // Instant order -> auto trigger search simulation!
      navigate('TRACKING');
      setTimeout(() => {
        startMatchingSimulation();
      }, 1000);
    } else {
      // Scheduled order
      showCustomToast(
        "Collection Scheduled! 📅",
        `Pickup scheduled successfully for ${new Date(params.scheduledTime).toLocaleString()}`
      );
      setActiveRequest(null);
      navigate('HISTORY');
    }
  };

  // Cancelactive request
  const cancelActiveRequest = () => {
    if (!user) return;
    
    // Stop simulations
    if (simulationTimerRef.current) clearTimeout(simulationTimerRef.current);
    if (driverMoveIntervalRef.current) clearInterval(driverMoveIntervalRef.current);

    if (activeRequest) {
      const cancelled: PickupRequest = {
        ...activeRequest,
        status: 'cancelled',
        updatedAt: new Date().toISOString()
      };

      setRequests(prev => {
        const updated = [cancelled, ...prev.filter(r => r.id !== cancelled.id)];
        localStorage.setItem(`greendispatch_reqs_${user.id}`, JSON.stringify(updated));
        return updated;
      });

      showCustomToast("Request Cancelled", "Your waste pickup request has been cancelled.", "system_alert");
    }

    setActiveRequest(null);
    setAssignedDriver(null);
    navigate('HOME');
  };

  // Send interactive chat
  const sendChatMessage = (text: string) => {
    if (!activeRequest || !user) return;

    const newMsg: Message = {
      id: 'msg_' + Math.random().toString(36).substr(2, 9),
      requestId: activeRequest.id,
      senderId: user.id,
      senderRole: 'customer',
      text,
      timestamp: new Date().toISOString(),
      isRead: true
    };

    setChatMessages(prev => [...prev, newMsg]);

    // Fast driver reply simulator
    setTimeout(() => {
      if (assignedDriver && activeRequest) {
        let replyText = "Okay, understood!";
        if (text.toLowerCase().includes('where') || text.toLowerCase().includes('location')) {
          replyText = `I am near the commercial center, bypassing traffic, ETA is ${etaMinutes} minutes.`;
        } else if (text.toLowerCase().includes('gate') || text.toLowerCase().includes('house')) {
          replyText = "Perfect, I am honking my horn once I arrive in front of the gate/building.";
        } else if (text.toLowerCase().includes('momo') || text.toLowerCase().includes('pay')) {
          replyText = "Sure, Mobile Money payment is perfect. Push authorization is sent.";
        }

        const replyMsg: Message = {
          id: 'msg_rep_' + Math.random().toString(36).substr(2, 9),
          requestId: activeRequest.id,
          senderId: assignedDriver.id,
          senderRole: 'driver',
          text: replyText,
          timestamp: new Date().toISOString(),
          isRead: false
        };

        setChatMessages(prev => [...prev, replyMsg]);
        setUnreadMessageCount(c => c + 1);
        showCustomToast(`Reply from ${assignedDriver.fullName}`, replyText, 'chat_message');
      }
    }, 2000);
  };

  // Phone Call integration trigger
  const triggerVoiceCall = () => {
    if (assignedDriver) {
      alert(`Connecting call securely with driver ${assignedDriver.fullName} via tel: ${assignedDriver.phoneNumber}...`);
    }
  };

  // Transaction system
  const processMomoPayment = async (method: PaymentMethod, phoneNumber: string): Promise<boolean> => {
    if (!activeRequest || !user) return false;

    // Set transaction up
    const payout: Payment = {
      id: 'tx_momo_' + Math.floor(100000 + Math.random() * 900000),
      requestId: activeRequest.id,
      amount: activeRequest.estimatedPrice,
      currency: 'GHS',
      method,
      paymentNumber: phoneNumber,
      status: 'processing',
      createdAt: new Date().toISOString()
    };

    setActivePayment(payout);
    navigate('PAYMENT'); // Navigate to full screen Mobile Money interface

    // Hold visual loading indicator representing USSD interactive push confirmation
    await new Promise((resolve) => setTimeout(resolve, 3500));

    // Finish successfully
    const completedTx: Payment = {
      ...payout,
      status: 'completed',
      transactionId: 'TXN-' + Math.random().toString(36).substr(2, 9).toUpperCase()
    };

    setPayments(prev => {
      const updated = [completedTx, ...prev];
      localStorage.setItem(`greendispatch_payments_${user.id}`, JSON.stringify(updated));
      return updated;
    });

    setActivePayment(completedTx);
    showCustomToast("Payment Confirmed! 💰", `GH₵${activeRequest.estimatedPrice} mobile payment received securely via ${method}.`, 'payment_completed');
    
    return true;
  };

  // Submit Driver Rating
  const submitDriverRating = async (stars: number, feedback: string) => {
    if (!user) return;
    
    const drvId = assignedDriver?.id || 'drv_001';
    const reqId = activeRequest?.id || 'req_completed_fallback';

    const newRating: Rating = {
      id: 'rate_' + Math.random().toString(36).substr(2, 9),
      requestId: reqId,
      customerId: user.id,
      driverId: drvId,
      rating: stars,
      reviewText: feedback,
      createdAt: new Date().toISOString()
    };

    setRatings(prev => {
      const updated = [newRating, ...prev];
      localStorage.setItem(`greendispatch_ratings_${user.id}`, JSON.stringify(updated));
      return updated;
    });

    showCustomToast("Feedback Submitted ⭐", "Thank you! Feedbacks help riders maintain excellent services.");
    
    // Clear active objects
    setActiveRequest(null);
    setAssignedDriver(null);
    setActivePayment(null);
    
    // Go Home
    navigate('HOME');
  };

  // Notification badge utilities
  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const cleanNotifications = () => {
    setNotifications([]);
  };

  return (
    <AppContext.Provider value={{
      theme,
      setTheme,
      language,
      setLanguage,
      activeTab,
      setActiveTab,
      currentScreen,
      navigate,
      mapCenter,
      setMapCenterByRegion,
      userCoords,
      setUserCoords,
      nearbyDrivers,
      requests,
      activeRequest,
      assignedDriver,
      etaMinutes,
      createPickupRequest,
      cancelActiveRequest,
      chatMessages,
      sendChatMessage,
      unreadMessageCount,
      triggerVoiceCall,
      payments,
      activePayment,
      processMomoPayment,
      ratings,
      submitDriverRating,
      notifications,
      markNotificationRead,
      cleanNotifications,
      showCustomToast,
      startMatchingSimulation
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
