import api from '../../../../utils/api';
import {
  Nominee,
  DetailedNominee,
  AddNomineeRequest,
  UpdateNomineeRequest,
  UpdateApiResponse,
  Partner,
} from '../types/profile';

export interface NomineeApiResponse {
  success: boolean;
  message: string;
  timestamp: string;
  data: DetailedNominee;
}

export interface ProfileApiResponse {
  success: boolean;
  message: string;
  timestamp: string;
  data: {
    partner: Partner;
    lastUpdated: string;
  };
}

export const nomineeService = {
  /**
   * Get all nominees for the current partner from profile API
   */
  getNominees: async (): Promise<Nominee[]> => {
    try {
      console.log('🎯 Fetching nominees from profile API...');
      const response = await api.get('/partner/profile');
      console.log('📄 Profile API response:', response);

      // The api interceptor should extract the data for us
      // Check if response has the expected structure
      if (!response || typeof response !== 'object') {
        console.error('❌ Invalid API response structure:', response);
        return [];
      }

      // Handle the response based on API interceptor behavior
      let nominees: Nominee[] = [];

      // Create a type-safe way to access the response data
      const responseData = response as unknown as {
        partner?: { profile?: { nominees?: Nominee[] } };
        data?: { partner?: { profile?: { nominees?: Nominee[] } } };
      };

      if (responseData.partner?.profile?.nominees) {
        // Direct partner data (interceptor extracted data)
        nominees = responseData.partner.profile.nominees;
      } else if (responseData.data?.partner?.profile?.nominees) {
        // Nested in data property
        nominees = responseData.data.partner.profile.nominees;
      } else {
        console.warn('⚠️ No nominees found in response, returning empty array');
        nominees = [];
      }

      console.log('✅ Nominees found:', nominees);
      return nominees;
    } catch (error) {
      console.error('❌ Error fetching nominees:', error);
      // Return empty array to prevent infinite loading
      return [];
    }
  },

  /**
   * Get a specific nominee by ID from profile API
   */
  getNominee: async (nomineeId: string): Promise<Nominee | undefined> => {
    const nominees = await nomineeService.getNominees();
    return nominees.find(nominee => nominee._id === nomineeId || nominee.id === nomineeId);
  },

  /**
   * Add a new nominee (adult)
   */
  addNominee: async (data: AddNomineeRequest): Promise<DetailedNominee> => {
    const response = await api.post('/partner/nominees', data);
    return response as unknown as DetailedNominee;
  },

  /**
   * Add a new nominee (minor with guardian)
   */
  addMinorNominee: async (data: AddNomineeRequest): Promise<DetailedNominee> => {
    // Same endpoint, but includes guardianDetails for minors
    const response = await api.post('/partner/nominees', data);
    return response as unknown as DetailedNominee;
  },

  /**
   * Update an existing nominee
   */
  updateNominee: async (
    nomineeId: string,
    data: UpdateNomineeRequest
  ): Promise<UpdateApiResponse> => {
    const response = await api.put(`/partner/nominees/${nomineeId}`, data);
    return response as unknown as UpdateApiResponse;
  },

  /**
   * Delete a nominee
   */
  deleteNominee: async (nomineeId: string): Promise<UpdateApiResponse> => {
    const response = await api.delete(`/partner/nominees/${nomineeId}`);
    return response as unknown as UpdateApiResponse;
  },

  /**
   * Calculate if nominee is minor based on date of birth
   */
  isMinor: (dateOfBirth: string): boolean => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    const age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      return age - 1 < 18;
    }

    return age < 18;
  },

  /**
   * Validate allocation percentages
   */
  validateAllocation: (nominees: Nominee[], newPercentage?: number): boolean => {
    const totalAllocation = nominees.reduce(
      (sum, nominee) => sum + nominee.allocationPercentage,
      0
    );
    const finalTotal = newPercentage ? totalAllocation + newPercentage : totalAllocation;
    return finalTotal <= 100;
  },
};
