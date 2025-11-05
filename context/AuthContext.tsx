'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authService } from '@/service/auth.service';
import { operatorService } from '@/service/operator.service';
import { AuthContextType, User, OperatorProfile } from '@/types/auth.types';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [operator, setOperator] = useState<OperatorProfile | null>(null); // Changed from transporter to operator
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // ✅ Initialize from localStorage
  useEffect(() => {
    const initializeAuth = () => {
      try {
        console.log('🔄 AUTH: Initializing...');
        const token = authService.getToken();
        const userData = authService.getUserData();

        console.log('🔍 AUTH: Found token:', !!token, 'userData:', !!userData);

        if (token && userData?.user) {
          setUser(userData.user);
          setOperator(userData.operator || userData.transporter); // Use operator first, fallback to transporter
          setIsAuthenticated(true);
          console.log('✅ AUTH: User logged in');
          console.log('✅ AUTH: Operator data from localStorage:', userData.operator || userData.transporter);
          
          // ✅ IMPORTANT: Fetch latest operator profile from API to get isProfileUpdated flag
          const operatorId = userData.operatorId || userData.user?.operator_id;
          if (operatorId) {
            console.log('🔄 AUTH: Fetching latest operator profile from API...');
            fetchLatestOperatorProfile(operatorId);
          }
        } else {
          setIsAuthenticated(false);
          console.log('❌ AUTH: No valid token or user data');
        }
      } catch (error) {
        console.error('❌ AUTH: Initialization error:', error);
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  // ✅ CRITICAL: Fetch latest operator profile from API
  const fetchLatestOperatorProfile = async (operatorId: number | string) => {
    try {
      console.log('👤 AUTH: Fetching latest operator profile from API for ID:', operatorId);
      const latestOperator = await operatorService.getOperator(operatorId);
      console.log('✅ AUTH: Latest operator profile fetched:', latestOperator);
      console.log('✅ AUTH: Backend isProfileUpdated:', latestOperator.isProfileUpdated);
      
      // ✅ Update state with latest data
      setOperator(latestOperator);
      
      // ✅ Update localStorage with latest data
      const userData = authService.getUserData();
      if (userData) {
        authService.storeUserData({
          userId: userData.userId,
          operatorId: userData.operatorId || operatorId,
          user: userData.user,
          operator: latestOperator,
          transporter: latestOperator, // Keep both for backward compatibility
        });
        console.log('✅ AUTH: localStorage updated with latest operator data');
      }
    } catch (error) {
      console.error('❌ AUTH: Error fetching latest operator profile:', error);
      // Don't throw - use cached data if API fails
    }
  };

  // ✅ Calculate profile complete status (uses backend flag + fallback)
  const isProfileComplete = (): boolean => {
    if (!operator) {
      console.log('📊 AUTH: Profile incomplete - no operator');
      return false;
    }

    const isComplete = operatorService.isProfileComplete(operator);
    console.log('📊 AUTH: Profile completion status:', isComplete);
    console.log('📊 AUTH: Operator isProfileUpdated flag:', operator.isProfileUpdated);
    return isComplete;
  };

  const login = async (email: string, password: string): Promise<void> => {
    console.log('🔐 AUTH: Login called for:', email);
    setLoading(true);
    try {
      const response = await authService.loginUser(email, password);

      if (response.success && response.data) {
        console.log('✅ AUTH: Login successful, setting user and operator');
        console.log('✅ AUTH: User:', response.data.user);
        console.log('✅ AUTH: Operator:', response.data.operator || response.data.transporter);
        setUser(response.data.user);
        setOperator(response.data.operator || response.data.transporter);
        setIsAuthenticated(true);
        
        // ✅ Immediately fetch latest operator profile from API
        const operatorId = response.operatorId || response.data.user?.operator_id;
        if (operatorId) {
          console.log('🔄 AUTH: Fetching latest operator profile after login...');
          await fetchLatestOperatorProfile(operatorId);
        }
      }
    } catch (error) {
      console.error('❌ AUTH: Login error:', error);
      setIsAuthenticated(false);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const register = async (data: any): Promise<void> => {
    console.log('✍️ AUTH: Register called');
    setLoading(true);
    try {
      const response = await authService.registerTransporter(data);

      if (response.success) {
        console.log('✅ AUTH: Registration successful');
        console.log('✅ AUTH: User:', response.user);
        console.log('✅ AUTH: Operator:', response.operator || response.transporter);
        setUser(response.user);
        setOperator(response.operator || response.transporter);
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error('❌ AUTH: Register error:', error);
      setIsAuthenticated(false);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = async (): Promise<void> => {
    console.log('🚪 AUTH: Logout called');
    setLoading(true);
    try {
      await authService.logout();
      setUser(null);
      setOperator(null);
      setIsAuthenticated(false);
      console.log('✅ AUTH: Logout successful');
    } catch (error) {
      console.error('❌ AUTH: Logout error:', error);
      setUser(null);
      setOperator(null);
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (
    data: Partial<OperatorProfile>,
    skipApiCall = false
  ): Promise<OperatorProfile> => {
    try {
      console.log('📝 AUTH: updateProfile called');
      console.log('📝 AUTH: Input data:', data);

      if (!operator?.id) {
        throw new Error('Operator ID not found');
      }

      let updatedOperator: OperatorProfile;

      if (skipApiCall) {
        // Use provided data directly (already updated via FormData endpoint)
        updatedOperator = { ...operator, ...data } as OperatorProfile;
        console.log('✅ AUTH: Using provided data (skipping API call)');
      } else {
        // Call API to update operator profile
        console.log('📝 AUTH: Calling operatorService.updateOperatorProfile...');
        updatedOperator = await operatorService.updateOperatorProfile(operator.id, data);
        console.log('✅ AUTH: Operator profile updated:', updatedOperator);
      }

      // Update state
      setOperator(updatedOperator);
      
      // Update localStorage
      const userData = authService.getUserData();
      if (userData) {
        authService.storeUserData({
          userId: userData.userId,
          operatorId: userData.operatorId,
          user: userData.user,
          operator: updatedOperator,
          transporter: updatedOperator, // Keep both for backward compatibility
        });
      }

      return updatedOperator;
    } catch (error) {
      console.error('❌ AUTH: updateProfile error:', error);
      throw error;
    }
  };

  // ✅ Calculate profile complete status
  const profileComplete = isProfileComplete();
  console.log('📊 AUTH: Current isProfileComplete state:', profileComplete);

  const value: AuthContextType = {
    user,
    operator,
    transporter: operator, // Alias operator as transporter for backward compatibility
    loading,
    isAuthenticated,
    isProfileComplete: profileComplete,
    login,
    register,
    logout,
    updateProfile,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}