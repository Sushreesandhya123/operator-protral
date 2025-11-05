import { apiClient } from '@/lib/api';
import { API_ENDPOINTS } from '@/constants/api.constants';

export interface Fleet {
  id: number;
  vehicle_number: string;
  registered_date: string;
  rto: string;
  permit_type: string;
  status: string;
  chassis_number: string;
  engine_number: string;
  fuel_type: string;
  color: string;
  insurance_policy_number: string;
  insurance_upto: string;
  pollution_upto?: string;
  VehicleType: {
    id: number;
    name: string;
  };
}

export const vehicleService = {
  // ✅ Get operator's vehicles (READ-ONLY)
  async getFleetsByOwnerId(operatorId: number | string): Promise<Fleet[]> {
    try {
      console.log(`🚗 Get operator vehicles: ${operatorId}`);
      
      const response = await apiClient.post<Fleet[]>(
        API_ENDPOINTS.GET_FLEETS_BY_OWNER,
        { owner_id: operatorId }
      );

      console.log(`✅ Fetched ${response.data?.length || 0} vehicles`);
      return response.data || [];
    } catch (error: any) {
      console.error('❌ Error fetching vehicles:', error);
      
      if (error.response?.status === 404) {
        return [];
      }

      throw {
        message: error.response?.data?.message || 'Failed to load vehicles',
      };
    }
  },

  // ✅ Get single vehicle details (READ-ONLY)
  async getFleetById(fleetId: number | string): Promise<Fleet> {
    try {
      console.log(`🚗 Get vehicle ${fleetId}`);

      const response = await apiClient.get<Fleet>(
        API_ENDPOINTS.GET_FLEET_BY_ID.replace(':id', fleetId.toString())
      );

      console.log(`✅ Fetched vehicle ${fleetId}`);
      return response.data;
    } catch (error: any) {
      console.error('❌ Error fetching vehicle:', error);
      throw {
        message: error.response?.data?.message || 'Failed to load vehicle',
      };
    }
  },

  // ✅ Search for vehicle by RC number (READ-ONLY)
  async searchVehicleByRC(registrationNumber: string): Promise<any> {
    try {
      console.log(`🔍 Search vehicle: ${registrationNumber}`);

      const response = await apiClient.get(
        `${API_ENDPOINTS.SEARCH_VEHICLE_BY_RC}?registration_number=${registrationNumber}`
      );

      console.log('✅ Vehicle found');
      return response.data;
    } catch (error: any) {
      console.error('❌ Error searching vehicle:', error);
      throw {
        message: error.response?.data?.message || 'Vehicle not found',
      };
    }
  },
};