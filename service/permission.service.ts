// FILE: service/permission.service.ts
// Enhanced with better error handling and request validation

import { apiClient } from '@/lib/api';
import { API_ENDPOINTS } from '@/constants/api.constants';

class PermissionService {
  // ============ GET PERMISSIONS ============
  async getPermissions(): Promise<any[]> {
    try {
      const endpoint = '/api/operator-permissions';
      console.log('📋 SERVICE: Fetching permissions from:', endpoint);

      const response = await apiClient.get<any>(endpoint);

      console.log('📋 SERVICE: Raw API Response:', response);
      console.log('📋 SERVICE: Response data:', response.data);

      if (response.data.success && response.data.data) {
        console.log('✅ SERVICE: From response.data - ' + response.data.data.length + ' permissions');
        return response.data.data;
      }

      if (Array.isArray(response.data)) {
        console.log('✅ SERVICE: From response.data array - ' + response.data.length + ' permissions');
        return response.data;
      }

      if (response.data.success && Array.isArray(response.data.data)) {
        console.log('✅ SERVICE: Final permissions array:', response.data.data.length, 'permissions');
        return response.data.data;
      }

      console.warn('⚠️ SERVICE: Unexpected response format:', response.data);
      return [];
    } catch (error: any) {
      console.error('❌ SERVICE: Error fetching permissions:', error);
      throw {
        message: error.response?.data?.message || error.message || 'Failed to load permissions',
        status: error.response?.status,
      };
    }
  }

  // ============ SEND VEHICLE PERMISSION REQUEST ============
  async sendVehicleRequest(data: {
    vehicle_id: number | string;
    operator_id: number | string;
    requested_permission_ids: number[];
  }): Promise<any> {
    try {
      console.log('📧 SERVICE: Sending vehicle permission request:', data);
      console.log('📧 SERVICE: Permission IDs being sent:', data.requested_permission_ids);

      const response = await apiClient.post<any>(
        '/api/operator/vehicle-request',
        {
          vehicle_id: data.vehicle_id,
          operator_id: data.operator_id,
          requested_permission_ids: data.requested_permission_ids,
        }
      );

      console.log('✅ SERVICE: Permission request sent successfully');
      console.log('📧 SERVICE: Response:', response.data);

      return response.data;
    } catch (error: any) {
      console.error('❌ SERVICE: Error sending permission request:', error);
      console.error('❌ SERVICE: Error details:', {
        status: error.response?.status,
        statusText: error.response?.statusText,
        data: error.response?.data,
        message: error.message,
      });

      // Extract error message from response
      const errorMessage = error.response?.data?.message || error.message || 'Failed to send request';
      
      // Provide user-friendly error messages
      let userMessage = errorMessage;
      
      if (errorMessage.includes('already exists')) {
        userMessage = 'You have already sent a request for this vehicle. Please wait for the owner to respond.';
      } else if (errorMessage.includes('not found')) {
        userMessage = 'Vehicle or permission information not found. Please try again.';
      } else if (errorMessage.includes('foreign key')) {
        userMessage = 'Invalid vehicle or operator ID. Please try again.';
      }

      throw {
        message: userMessage,
        originalMessage: errorMessage,
        status: error.response?.status,
      };
    }
  }

  // ============ GET VEHICLE REQUESTS (POST METHOD) ============
  async getVehicleRequests(operatorId: string | number): Promise<any[]> {
    try {
      console.log('📋 SERVICE: Fetching vehicle requests for operator:', operatorId);

      const response = await apiClient.post<any>(
        '/api/operator/get-vehicle-requests',
        {
          operator_id: operatorId
        }
      );

      console.log('✅ SERVICE: Vehicle requests fetched:', response.data);

      if (response.data.success && response.data.data) {
        console.log('✅ SERVICE: Total requests:', response.data.count);
        return response.data.data;
      }

      if (Array.isArray(response.data)) {
        return response.data;
      }

      return [];
    } catch (error: any) {
      console.error('❌ SERVICE: Error fetching vehicle requests:', error);
      throw {
        message: error.response?.data?.message || error.message || 'Failed to fetch requests',
        status: error.response?.status,
      };
    }
  }

  // ============ CHECK IF REQUEST EXISTS ============
  async checkRequestExists(vehicleId: number | string, operatorId: number | string): Promise<boolean> {
    try {
      console.log('🔍 SERVICE: Checking if request already exists for vehicle:', vehicleId, 'operator:', operatorId);

      const requests = await this.getVehicleRequests(operatorId);
      const exists = requests.some((req: any) => req.Fleet?.id === vehicleId);

      console.log(exists ? '⚠️ REQUEST EXISTS' : '✅ NO EXISTING REQUEST');
      return exists;
    } catch (error) {
      console.warn('⚠️ SERVICE: Could not check request existence:', error);
      return false;
    }
  }

  // ============ CANCEL REQUEST ============
  async cancelRequest(requestId: number): Promise<any> {
    try {
      console.log('❌ SERVICE: Canceling request:', requestId);

      const response = await apiClient.delete<any>(
        `/api/operator/vehicle-request/${requestId}`
      );

      console.log('✅ SERVICE: Request canceled successfully');
      return response.data;
    } catch (error: any) {
      console.error('❌ SERVICE: Error canceling request:', error);
      throw {
        message: error.response?.data?.message || error.message || 'Failed to cancel request',
        status: error.response?.status,
      };
    }
  }

  // ============ UPDATE REQUEST ============
  async updateRequest(requestId: number, data: any): Promise<any> {
    try {
      console.log('✏️ SERVICE: Updating request:', requestId, 'with data:', data);

      const response = await apiClient.put<any>(
        `/api/operator/vehicle-request/${requestId}`,
        data
      );

      console.log('✅ SERVICE: Request updated successfully');
      return response.data;
    } catch (error: any) {
      console.error('❌ SERVICE: Error updating request:', error);
      throw {
        message: error.response?.data?.message || error.message || 'Failed to update request',
        status: error.response?.status,
      };
    }
  }
}

const permissionService = new PermissionService();

export { permissionService };
export default permissionService;