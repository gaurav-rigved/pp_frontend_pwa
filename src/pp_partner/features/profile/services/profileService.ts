import api from '../../../../utils/api';
import {
  Partner,
  UpdatePersonalDetailsRequest,
  UpdateGstDetailsRequest,
  UpdateApiResponse,
} from '../types/profile';

export const profileService = {
  getProfile: async (): Promise<{ partner: Partner; lastUpdated: string }> => {
    // The api interceptor extracts response.data.data for non-auth endpoints
    const response = await api.get('/partner/profile');
    return response as unknown as { partner: Partner; lastUpdated: string };
  },

  updatePersonalDetails: async (data: UpdatePersonalDetailsRequest): Promise<UpdateApiResponse> => {
    const response = await api.put('/partner/profile', data);
    return response as unknown as UpdateApiResponse;
  },

  updateGstDetails: async (data: UpdateGstDetailsRequest): Promise<UpdateApiResponse> => {
    const response = await api.post('/partner/gst-details', data);
    return response as unknown as UpdateApiResponse;
  },
};

// Re-export nominee service for convenience
export { nomineeService } from './nomineeService';
