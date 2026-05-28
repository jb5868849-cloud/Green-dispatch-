// Types definition for GreenDispatch Customer Mobile App

export type UserRole = 'customer' | 'driver' | 'admin';

export interface User {
  id: string;
  phoneNumber: string;
  fullName: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  createdAt: string;
  isVerified: boolean;
  momoProvider?: 'MTN' | 'Telecel' | 'AirtelTigo';
  momoNumber?: string;
}

export type VehicleType = 'aboboyaa' | 'tricycle' | 'truck' | 'compact_truck';

export interface Driver {
  id: string;
  fullName: string;
  phoneNumber: string;
  avatarUrl: string;
  vehicleType: VehicleType;
  vehiclePlate: string;
  rating: number;
  totalTrips: number;
  latitude: number;
  longitude: number;
  isOnline: boolean;
  status: 'idle' | 'assigned' | 'busy';
}

export type WasteCategory = 'organic' | 'plastic_recycling' | 'general_household' | 'bulky_waste' | 'e_waste';

export type RequestStatus = 
  | 'searching' 
  | 'assigned' 
  | 'driver_arrived' 
  | 'picked_up' 
  | 'completed' 
  | 'cancelled';

export interface PickupRequest {
  id: string;
  customerId: string;
  driverId?: string;
  wasteType: WasteCategory;
  pickupAddress: string;
  pickupLatitude: number;
  pickupLongitude: number;
  scheduledTime?: string; // If undefined, represents instant pickup
  notes?: string;
  imageUrl?: string;
  estimatedPrice: number; // in GH₵ (Ghana Cedis)
  status: RequestStatus;
  createdAt: string;
  updatedAt: string;
}

export type PaymentMethod = 'MTN_MOMO' | 'TELECEL_CASH' | 'AIRTELTIGO_MONEY';

export type PaymentStatus = 'pending' | 'processing' | 'completed' | 'failed';

export interface Payment {
  id: string;
  requestId: string;
  amount: number; // in GH₵
  currency: 'GHS';
  method: PaymentMethod;
  paymentNumber: string;
  status: PaymentStatus;
  transactionId?: string;
  createdAt: string;
}

export interface Message {
  id: string;
  requestId: string;
  senderId: string;
  senderRole: UserRole;
  text: string;
  timestamp: string;
  isRead: boolean;
}

export interface Rating {
  id: string;
  requestId: string;
  customerId: string;
  driverId: string;
  rating: number; // 1 to 5 stars
  reviewText?: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  body: string;
  type: 'status_update' | 'chat_message' | 'payment_completed' | 'system_alert';
  isRead: boolean;
  createdAt: string;
  data?: Record<string, string>;
}

// Coordinate representation
export interface Coordinate {
  latitude: number;
  longitude: number;
}
