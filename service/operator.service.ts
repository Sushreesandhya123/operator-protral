import { apiClient } from '@/lib/api';
import { API_ENDPOINTS } from '@/constants/api.constants';
import { OperatorProfile } from '@/types/auth.types';

class OperatorService {
  /**
   * 🔍 Helper: Log FormData with all file details
   */
  private logFormDataPayload(formData: FormData, label: string) {
    console.log('═══════════════════════════════════════════════════');
    console.log(`📤 ${label}`);
    console.log('═══════════════════════════════════════════════════');
    
    const payload: any = {};
    formData.forEach((value, key) => {
      if (value instanceof File) {
        payload[key] = {
          type: '📎 FILE',
          name: value.name,
          mimeType: value.type,
          size: `${(value.size / 1024).toFixed(2)} KB`,
          lastModified: new Date(value.lastModified).toLocaleString(),
        };
      } else {
        payload[key] = value;
      }
    });

    console.log('📋 PAYLOAD:');
    console.table(payload);
    console.log('✅ Total Fields:', Object.keys(payload).length);
    console.log('═══════════════════════════════════════════════════');
  }

  /**
   * 🔍 Helper: Log Response Data
   */
  private logResponseData(data: any, label: string) {
    console.log('═══════════════════════════════════════════════════');
    console.log(`✅ ${label}`);
    console.log('═══════════════════════════════════════════════════');
    console.log('📥 RESPONSE DATA:');
    console.log(data);
    console.log('═══════════════════════════════════════════════════\n');
  }

  /**
   * 🔍 Helper: Clean FormData - Remove empty objects/arrays from file upload fields
   */
  private cleanFormData(formData: FormData): FormData {
    const cleanedFormData = new FormData();
    const fileUploadFields = ['panUpload', 'aadhaarUpload', 'gstCertificateUpload', 'drivingLicenceUpload'];
    
    formData.forEach((value, key) => {
      // If it's a file upload field
      if (fileUploadFields.includes(key)) {
        // Only append if it's actually a File object
        if (value instanceof File && value.size > 0) {
          cleanedFormData.append(key, value);
          console.log(`✅ Including file field: ${key}`, value.name);
        } else {
          console.log(`⏭️  Skipping empty/invalid file field: ${key}`);
        }
      } else {
        // For non-file fields, append as-is
        cleanedFormData.append(key, value);
      }
    });
    
    return cleanedFormData;
  }

  /**
   * ✅ GET /api/operator/:id - Fetch operator profile
   */
  async getOperatorProfile(operatorId: number | string): Promise<OperatorProfile> {
    try {
      console.log(`👤 OPERATOR SERVICE: Fetching operator profile for ID: ${operatorId}`);
      
      const response = await apiClient.get<OperatorProfile>(
        API_ENDPOINTS.GET_OPERATOR.replace(':id', operatorId.toString())
      );

      this.logResponseData(response.data, `FETCH OPERATOR PROFILE - ${operatorId}`);
      
      return response.data;
    } catch (error: any) {
      console.error('❌ OPERATOR SERVICE: Error fetching operator profile:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch operator profile');
    }
  }

  /**
   * ✅ GET /api/operator/:id - Fetch operator (alias)
   */
  async getOperator(operatorId: number | string): Promise<OperatorProfile> {
    try {
      console.log(`👤 OPERATOR SERVICE: Fetching operator for ID: ${operatorId}`);
      
      const response = await apiClient.get<OperatorProfile>(
        API_ENDPOINTS.GET_OPERATOR.replace(':id', operatorId.toString())
      );

      this.logResponseData(response.data, `GET OPERATOR - ${operatorId}`);
      
      return response.data;
    } catch (error: any) {
      console.error('❌ OPERATOR SERVICE: Error fetching operator:', error);
      throw {
        message: error.response?.data?.message || 'Failed to load operator',
      };
    }
  }

  /**
   * ✅ PUT /api/operator/:id - Update operator profile with FormData (form fields + files)
   */
 /**
 * ✅ PUT /api/operator/:id - Update operator profile with FormData (form fields + files)
 */
async updateOperatorProfileWithFiles(operatorId: number | string, formData: FormData): Promise<OperatorProfile> {
  try {
    console.log('📤 OPERATOR SERVICE: Updating operator profile with files...');
    console.log('📤 Operator ID:', operatorId);
    
    // Log FormData contents for debugging
    this.logFormDataPayload(formData, 'FORM DATA FOR FILE UPLOAD');

    console.log('🚀 SENDING UPDATE REQUEST to:', API_ENDPOINTS.UPDATE_OPERATOR.replace(':id', operatorId.toString()));
    console.log('Content-Type: multipart/form-data');

    // Determine the correct API client signature
    let response;
    
    try {
      // Try with config object first
      response = await apiClient.put<OperatorProfile>(
        API_ENDPOINTS.UPDATE_OPERATOR.replace(':id', operatorId.toString()),
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
          timeout: 30000,
        }
      );
    } catch (configError: any) {
      console.log('🔄 Config approach failed, trying without config...');
      
      // Try without config (headers will be set automatically by browser for FormData)
      response = await apiClient.put<OperatorProfile>(
        API_ENDPOINTS.UPDATE_OPERATOR.replace(':id', operatorId.toString()),
        formData
      );
    }

    console.log('✅ OPERATOR SERVICE: Profile updated successfully with files');
    this.logResponseData(response.data, 'UPDATE WITH FILES - SUCCESS');
    
    return response.data;
  } catch (error: any) {
    console.error('❌ OPERATOR SERVICE: Error updating operator profile with files:', error);
    
    if (error.response?.data) {
      console.error('❌ OPERATOR SERVICE: Error response:', error.response.data);
      throw new Error(error.response.data.message || 'Failed to update profile with files');
    } else if (error.message) {
      throw new Error(error.message);
    } else {
      throw new Error('Failed to update operator profile');
    }
  }
}

  /**
   * ✅ PUT /api/operator/:id - Update operator profile (JSON only, no files)
   */
  async updateOperatorProfile(
    operatorId: number | string,
    data: Partial<OperatorProfile>
  ): Promise<OperatorProfile> {
    try {
      console.clear();
      console.log('═══════════════════════════════════════════════════');
      console.log(`📤 REQUEST PAYLOAD FOR OPERATOR ID: ${operatorId}`);
      console.log('═══════════════════════════════════════════════════');
      console.log('📋 DATA:');
      console.table(data);
      console.log('═══════════════════════════════════════════════════\n');

      console.log(`📤 SENDING UPDATE REQUEST to: /api/operator/${operatorId}`);
      console.log('Content-Type: application/json\n');

      const response = await apiClient.put<any>(
        API_ENDPOINTS.UPDATE_OPERATOR.replace(':id', operatorId.toString()),
        data
      );

      this.logResponseData(response.data, `UPDATE OPERATOR PROFILE - SUCCESS`);
      
      const operatorData = response.data.operator || response.data;

      console.log('🔄 OPERATOR SERVICE: Fetching latest profile after update...');
      const latestOperator = await this.getOperatorProfile(operatorId);

      return latestOperator;
    } catch (error: any) {
      console.error('❌ OPERATOR SERVICE: Error updating operator profile:', error);
      console.error('❌ OPERATOR SERVICE: Error response:', error.response?.data);
      throw new Error(error.response?.data?.message || 'Failed to update operator profile');
    }
  }

  /**
   * ✅ Check if operator profile is complete
   * Uses backend isProfileUpdated flag with fallback validation
   */
  isProfileComplete(operator: OperatorProfile | null): boolean {
    if (!operator) {
      console.log('📊 OPERATOR SERVICE: No operator data - profile incomplete');
      return false;
    }

    // ✅ PRIMARY: Check backend flag
    if (operator.isProfileUpdated === true) {
      console.log('✅ OPERATOR SERVICE: Profile complete (backend flag = true)');
      return true;
    }

    if (operator.isProfileUpdated === false) {
      console.log('❌ OPERATOR SERVICE: Profile incomplete (backend flag = false)');
      return false;
    }

    // ✅ FALLBACK: Validate all required fields
    console.log('📊 OPERATOR SERVICE: Using fallback validation (no backend flag)');
    
    const requiredFields = {
      ownerName: !!operator.ownerName?.trim(),
      email: !!operator.email?.trim(),
      contactPersonName: !!operator.contactPersonName?.trim(),
      contactPersonPhone: !!operator.contactPersonPhone?.trim(),
      address: !!operator.address?.trim(),
      postalCode: !!operator.postalCode?.trim(),
      city: !!operator.city?.trim(),
      panNumber: !!operator.panNumber?.trim(),
      aadhaarNumber: !!operator.aadhaarNumber?.trim(),
      ifscCode: !!operator.ifscCode?.trim(),
      bankName: !!operator.bankName?.trim(),
      accountNumber: !!operator.accountNumber?.trim(),
      branchAddress: !!operator.branchAddress?.trim(),
      panUpload: !!operator.panUpload,
      aadhaarUpload: !!operator.aadhaarUpload,
    };

    const isComplete = Object.values(requiredFields).every(field => field === true);
    
    if (isComplete) {
      console.log('✅ OPERATOR SERVICE: Profile complete (all required fields filled)');
    } else {
      console.log('❌ OPERATOR SERVICE: Profile incomplete (missing required fields)');
      console.log('📋 Field Status:', requiredFields);
    }
    
    return isComplete;
  }

  /**
   * ✅ Get profile completion percentage
   */
  getProfileCompletionPercentage(operator: OperatorProfile | null): number {
    if (!operator) return 0;

    const fields = [
      operator.ownerName,
      operator.email,
      operator.contactPersonName,
      operator.contactPersonPhone,
      operator.address,
      operator.postalCode,
      operator.city,
      operator.panNumber,
      operator.aadhaarNumber,
      operator.ifscCode,
      operator.bankName,
      operator.accountNumber,
      operator.branchAddress,
      operator.panUpload,
      operator.aadhaarUpload,
    ];

    const filledFields = fields.filter(field => !!field).length;
    return Math.round((filledFields / fields.length) * 100);
  }

  /**
   * ✅ Validate individual fields
   */
  validateField(fieldName: string, value: string | null): { valid: boolean; message?: string } {
    if (!value || !value.trim()) {
      return { valid: false, message: `${fieldName} is required` };
    }

    // Field-specific validation
    switch (fieldName) {
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return {
          valid: emailRegex.test(value),
          message: 'Invalid email format',
        };

      case 'contactPersonPhone':
      case 'phone':
        const phoneRegex = /^[0-9]{10}$/;
        return {
          valid: phoneRegex.test(value.replace(/\D/g, '')),
          message: 'Phone must be 10 digits',
        };

      case 'postalCode':
        const postalCodeRegex = /^[0-9]{6}$/;
        return {
          valid: postalCodeRegex.test(value),
          message: 'Pin code must be 6 digits',
        };

      case 'panNumber':
        const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
        return {
          valid: panRegex.test(value),
          message: 'Invalid PAN format',
        };

      case 'aadhaarNumber':
        const aadhaarRegex = /^[0-9]{12}$/;
        return {
          valid: aadhaarRegex.test(value),
          message: 'Aadhar must be 12 digits',
        };

      case 'ifscCode':
        const ifscRegex = /^[A-Z]{4}[0][A-Z0-9]{6}$/;
        return {
          valid: ifscRegex.test(value),
          message: 'Invalid IFSC code format',
        };

      case 'accountNumber':
        return {
          valid: value.length >= 9 && value.length <= 18,
          message: 'Account number must be 9-18 digits',
        };

      default:
        return { valid: true };
    }
  }

  /**
   * ✅ Validate entire profile
   */
  validateProfile(operator: Partial<OperatorProfile>): { valid: boolean; errors: Record<string, string> } {
    const errors: Record<string, string > = {};

    const requiredFields = [
      'ownerName',
      'email',
      'contactPersonName',
      'contactPersonPhone',
      'address',
      'postalCode',
      'city',
      'panNumber',
      'aadhaarNumber',
      'ifscCode',
      'bankName',
      'accountNumber',
      'branchAddress',
    ];

    for (const field of requiredFields) {
      const value = operator[field as keyof OperatorProfile];
      const validation = this.validateField(field, value as string);
      
      if (!validation.valid) {
        errors[field] = validation.message || `${field} is invalid`;
      }
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors,
    };
  }
}

// Create singleton instance
export const operatorService = new OperatorService();

// Export as default too
export default operatorService;