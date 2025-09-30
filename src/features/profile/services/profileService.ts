import api from '@/utils/api';
import { Partner } from '../types/profile';

export const profileService = {
  getProfile: async (): Promise<{ partner: Partner; lastUpdated: string }> => {
    // The api interceptor extracts response.data.data for non-auth endpoints
    const response = await api.get('/partner/profile');
    return response as unknown as { partner: Partner; lastUpdated: string };
  },
};
