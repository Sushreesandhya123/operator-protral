// FILE: types/auth.types.ts

export interface User {
  id: number;
  name?: string;
  email: string;
  mobile?: string;
  operatorId?: number;
  role?: string;
}

export interface OperatorProfile {
  id: number;
  type: string;
  companyName?: string;
  ownerName?: string;
  email: string;
  address?: string;
  postalCode?: string;
  city?: string;
  panNumber?: string;
  contactPersonName?: string;
  contactPersonEmail?: string;
  contactPersonPhone?: string;
  ifscCode?: string;
  bankName?: string;
  accountNumber?: string;
  branchAddress?: string;
  panUpload?: string;
  aadhaarNumber?: string;
  aadhaarUpload?: string;
  gstNumber?: string;
  gstCertificateUpload?: string;
  drivingLicenceUpload?: string;
  drivingLicenceNumber?: string;
  isProfileUpdated?: boolean;
  createdAt?: string;
  updatedAt?: string;
  userId?: number;
}

export interface AuthContextType {
  user: User | null;
  transporter: OperatorProfile | null;
  operator: OperatorProfile | null; // Add this line
  
  loading: boolean;
  isAuthenticated: boolean;
  isProfileComplete: boolean; 
  login: (email: string, password: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<OperatorProfile>) => Promise<OperatorProfile>;
}