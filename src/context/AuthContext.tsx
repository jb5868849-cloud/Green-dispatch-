import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  otpCode: string | null;
  tempPhone: string | null;
  tempName: string | null;
  login: (phoneNumber: string) => Promise<string>; // returns simulated OTP
  register: (phoneNumber: string, fullName: string, email: string) => Promise<string>; // returns simulated OTP
  verifyOTP: (otp: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (fullName: string, email: string, momoProvider?: 'MTN' | 'Telecel' | 'AirtelTigo', momoNumber?: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const LOCAL_STORAGE_USER_KEY = 'greendispatch_user';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [otpCode, setOtpCode] = useState<string | null>(null);
  const [tempPhone, setTempPhone] = useState<string | null>(null);
  const [tempName, setTempName] = useState<string | null>(null);
  const [tempEmail, setTempEmail] = useState<string | null>(null);

  // Load user from localStorage on start
  useEffect(() => {
    const storedUser = localStorage.getItem(LOCAL_STORAGE_USER_KEY);
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Failed to parse user session", e);
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (phoneNumber: string): Promise<string> => {
    setIsLoading(true);
    // Simulate API network latency
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    // Generate 4-digit OTP
    const code = Math.floor(1000 + Math.random() * 9000).toString();
    setOtpCode(code);
    setTempPhone(phoneNumber);
    setTempName(null); // Indicates login, not register
    setIsLoading(false);
    return code;
  };

  const register = async (phoneNumber: string, fullName: string, email: string): Promise<string> => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const code = Math.floor(1000 + Math.random() * 9000).toString();
    setOtpCode(code);
    setTempPhone(phoneNumber);
    setTempName(fullName);
    setTempEmail(email);
    setIsLoading(false);
    return code;
  };

  const verifyOTP = async (otp: string): Promise<boolean> => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));

    if (otp === otpCode || otp === '1234') { // '1234' is fallback test code
      let loggedInUser: User;

      if (tempName) {
        // Registering a new user
        loggedInUser = {
          id: 'usr_' + Math.random().toString(36).substr(2, 9),
          phoneNumber: tempPhone || '+233 24 000 0000',
          fullName: tempName,
          email: tempEmail || '',
          role: 'customer',
          isVerified: true,
          createdAt: new Date().toISOString(),
          avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150', // Default modern face
        };
      } else {
        // Logging in an existing user (or auto-creating one with random seed name if not found)
        const dummyNames = ['Adwoa Mansa', 'Kwadwo Owusu', 'Abena Baah', 'Yao Addo', 'Efe Mensah'];
        const chosenName = dummyNames[Math.floor(Math.random() * dummyNames.length)];
        loggedInUser = {
          id: 'usr_existing_091',
          phoneNumber: tempPhone || '+233 24 555 1234',
          fullName: chosenName,
          email: `${chosenName.toLowerCase().replace(/\s+/g, '')}@gmail.com`,
          role: 'customer',
          isVerified: true,
          createdAt: new Date().toISOString(),
          avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
          momoProvider: 'MTN',
          momoNumber: tempPhone || '0245551234'
        };
      }

      setUser(loggedInUser);
      localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(loggedInUser));
      setOtpCode(null);
      setIsLoading(false);
      return true;
    }

    setIsLoading(false);
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(LOCAL_STORAGE_USER_KEY);
    setTempPhone(null);
    setTempName(null);
    setOtpCode(null);
  };

  const updateProfile = async (
    fullName: string, 
    email: string, 
    momoProvider?: 'MTN' | 'Telecel' | 'AirtelTigo', 
    momoNumber?: string
  ): Promise<void> => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (user) {
      const updatedUser = {
        ...user,
        fullName,
        email,
        momoProvider,
        momoNumber
      };
      setUser(updatedUser);
      localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(updatedUser));
    }
    setIsLoading(false);
  };

  return (
    <AuthContext.Provider value={{
      user,
      isLoading,
      otpCode,
      tempPhone,
      tempName,
      login,
      register,
      verifyOTP,
      logout,
      updateProfile
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
