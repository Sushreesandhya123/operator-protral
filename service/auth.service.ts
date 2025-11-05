// FILE: service/auth.service.ts
// ============================================================================
// COMPLETE AUTH SERVICE - FULL OPERATOR ID MANAGEMENT
// ============================================================================

import { apiClient } from '@/lib/api';
import { API_ENDPOINTS } from '@/constants/api.constants';

class AuthService {
  // ============ LOGIN TRANSPORTER ============
  async loginUser(email: string, password: string): Promise<any> {
    try {
      console.log('📡 LOGIN: Attempting login with email:', email);

      const response = await apiClient.post<any>(
        API_ENDPOINTS.LOGIN,
        { email, password }
      );

      console.log('✅ LOGIN: Success');

      // Extract IDs correctly - try multiple locations
      const userId = response.data.user?.id;
      const operatorId = 
        response.data.operator?.id || 
        response.data.user?.operator_id || 
        response.data.user?.operatorId;
      const token = response.data.token;

      // VALIDATE operatorId exists
      if (!operatorId) {
        console.error('❌ LOGIN: No operator ID found in response');
        throw new Error('No operator ID returned from server');
      }

      console.log('✅ LOGIN: Operator ID found:', operatorId);

      // Store token
      if (token) {
        this.storeToken(token);
        apiClient.setAuthToken(token);
        console.log('✅ Token stored');
      }

      // Store operator ID
      this.storeOperatorId(operatorId);
      console.log('✅ Operator ID stored:', operatorId);

      // Store complete user data
      this.storeUserData({
        userId,
        operatorId,
        user: response.data.user,
        operator: response.data.operator,
        transporter: response.data.operator,
      });
      console.log('✅ User & Operator data stored');

      return {
        success: true,
        message: response.data.message || 'Login successful',
        userId,
        operatorId,
        token,
        user: response.data.user,
        operator: response.data.operator,
        transporter: response.data.operator,
        data: {
          user: response.data.user,
          operator: response.data.operator,
          transporter: response.data.operator,
        },
      };
    } catch (error: any) {
      console.error('❌ LOGIN: Error:', error);

      let errorMessage = 'Invalid credentials';
      
      if (error.message === 'Network Error' || error.code === 'ERR_NETWORK') {
        errorMessage = 'Cannot connect to server. Please check your internet connection.';
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message === 'No operator ID returned from server') {
        errorMessage = error.message;
      } else if (error.message) {
        errorMessage = error.message;
      }

      throw {
        message: errorMessage,
        status: error.response?.status,
        code: error.code,
      };
    }
  }

  // ============ REGISTER TRANSPORTER ============
  async registerTransporter(data: {
    transporterName: string;
    contactPersonName: string;
    email: string;
    phone: string;
    password: string;
  }): Promise<any> {
    try {
      console.log('📡 REGISTER TRANSPORTER: Sending data');

      const response = await apiClient.post<any>(
        API_ENDPOINTS.CREATE_OPERATOR,
        {
          name: data.transporterName,
          ownerName: data.transporterName,
          email: data.email,
          phone: data.phone,
          password: data.password,
          type: 'transporter',
          contactPersonName: data.contactPersonName,
        }
      );

      console.log('✅ REGISTER TRANSPORTER: Success');

      // Extract IDs correctly
      const userId = response.data.user?.id;
      const operatorId = 
        response.data.operator?.id || 
        response.data.user?.operator_id || 
        response.data.user?.operatorId;
      const token = response.data.token;

      // Validate operator ID
      if (!operatorId) {
        throw new Error('No operator ID returned from server');
      }

      // Store token
      if (token) {
        this.storeToken(token);
        apiClient.setAuthToken(token);
        console.log('✅ Token stored');
      }

      // Store operator ID
      this.storeOperatorId(operatorId);
      console.log('✅ Operator ID stored:', operatorId);

      // Store complete user data
      this.storeUserData({
        userId,
        operatorId,
        user: response.data.user,
        operator: response.data.operator,
        transporter: response.data.operator,
      });
      console.log('✅ User & Operator data stored');

      return {
        success: true,
        message: response.data.message || 'Registration successful',
        userId,
        operatorId,
        token,
        user: response.data.user,
        operator: response.data.operator,
        transporter: response.data.operator,
      };
    } catch (error: any) {
      console.error('❌ REGISTER TRANSPORTER: Error:', error);
      throw {
        message: error.response?.data?.message || error.message || 'Registration failed',
        status: error.response?.status,
      };
    }
  }

  // ============ TOKEN MANAGEMENT ============
  storeToken(token: string): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('authToken', token);
      console.log('💾 Auth token stored');
    }
  }

  getToken(): string | null {
    if (typeof window === 'undefined') return null;
    const token = localStorage.getItem('authToken');
    return token;
  }

  removeToken(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('authToken');
      apiClient.clearAuthToken();
      console.log('🗑️ Auth token removed');
    }
  }

  // ============ OPERATOR ID MANAGEMENT (PRIMARY ID) ============
  storeOperatorId(operatorId: string | number): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('operatorId', String(operatorId));
      console.log('💾 Operator ID stored:', operatorId);
    }
  }

  getOperatorId(): string | null {
    if (typeof window === 'undefined') return null;
    const operatorId = localStorage.getItem('operatorId');
    return operatorId;
  }

  removeOperatorId(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('operatorId');
      console.log('🗑️ Operator ID removed');
    }
  }

  // ============ COMPLETE USER DATA MANAGEMENT ============
  storeUserData(data: {
    userId?: string | number;
    operatorId?: string | number;
    user: any;
    operator?: any;
    transporter?: any;
  }): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(
        'userData',
        JSON.stringify({
          userId: data.userId,
          operatorId: data.operatorId,
          user: data.user,
          operator: data.operator,
          transporter: data.transporter || data.operator,
        })
      );
      console.log('💾 User data stored - userId:', data.userId, 'operatorId:', data.operatorId);
    }
  }

  getUserData(): {
    userId?: string | number;
    operatorId?: string | number;
    user: any;
    operator?: any;
    transporter?: any;
  } | null {
    if (typeof window === 'undefined') return null;
    try {
      const data = localStorage.getItem('userData');
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('❌ Error parsing userData:', error);
      return null;
    }
  }

  removeUserData(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('userData');
      console.log('🗑️ User data removed');
    }
  }

  // ============ LOGOUT ============
  async logout(): Promise<{ success: boolean; message: string }> {
    try {
      console.log('🚪 LOGOUT: Clearing all session data');
      this.removeToken();
      this.removeUserData();
      this.removeOperatorId();
      console.log('✅ LOGOUT: All data cleared');
      return { success: true, message: 'Logged out successfully' };
    } catch (error) {
      console.error('❌ LOGOUT: Error during logout:', error);
      // Force clear even if error occurs
      this.removeToken();
      this.removeUserData();
      this.removeOperatorId();
      throw error;
    }
  }

  // ============ UTILITY FUNCTIONS ============
  isAuthenticated(): boolean {
    const token = this.getToken();
    const operatorId = this.getOperatorId();
    return !!token && !!operatorId;
  }

  getCurrentUser(): any {
    const userData = this.getUserData();
    return userData?.user || null;
  }

  getOperatorData(): any {
    const userData = this.getUserData();
    return userData?.operator || userData?.transporter || null;
  }

  getUserId(): string | null {
    const userData = this.getUserData();
    return userData?.userId ? String(userData.userId) : null;
  }

  // Debug function to see all stored data
  debugStorage(): void {
    if (typeof window !== 'undefined') {
      console.log('=== 📊 LOCAL STORAGE DEBUG ===');
      console.log('authToken:', localStorage.getItem('authToken') ? '✅ Stored' : '❌ Missing');
      console.log('operatorId:', localStorage.getItem('operatorId') || '❌ Missing');
      
      const userData = this.getUserData();
      console.log('userData:', userData ? '✅ Stored' : '❌ Missing');
      
      if (userData) {
        console.log('  - userId:', userData.userId);
        console.log('  - operatorId:', userData.operatorId);
        console.log('  - user.id:', userData.user?.id);
        console.log('  - user.email:', userData.user?.email);
        console.log('  - operator.id:', userData.operator?.id);
        console.log('  - transporter.id:', userData.transporter?.id);
      }
      console.log('=== END DEBUG ===');
    }
  }

  // Reset all storage (useful for testing)
  resetAll(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('authToken');
      localStorage.removeItem('operatorId');
      localStorage.removeItem('userData');
      console.log('🔄 All localStorage cleared');
    }
  }
}

// Create singleton instance
const authService = new AuthService();

// Export
export { authService };
export default authService;