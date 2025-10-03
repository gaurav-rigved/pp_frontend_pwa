import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { profileService } from '../services/profileService';
import { useToast } from '@/hooks/useToast';
import { updateBasicProfileDetails } from '@/utils/profileStorage';
import { useEffect } from 'react';
import { useAuthStore } from '@/store/useAuthStore';

export const queryKeys = {
  profile: ['profile'] as const,
};

export function useProfile() {
  const { token } = useAuthStore();
  
  // Check if we have an admin token
  let isAdminToken = false;
  if (token) {
    try {
      const decodedToken = JSON.parse(atob(token));
      isAdminToken = decodedToken.role === 'ADMIN' || 
                    decodedToken.isAdmin === true ||
                    decodedToken.permissions?.includes('ADMIN');
    } catch (error) {
      // Token is invalid, continue with normal flow
    }
  }

  const query = useQuery({
    queryKey: queryKeys.profile,
    queryFn: profileService.getProfile,
    enabled: !isAdminToken, // Don't fetch profile if we have an admin token
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchOnWindowFocus: false,
    retry: (failureCount, error: any) => {
      // Don't retry on authentication errors to avoid logout loops
      if (error?.status === 401 || error?.code === 'UNAUTHORIZED') {
        return false;
      }
      // Retry up to 2 times for other errors
      return failureCount < 2;
    },
  });

  // Store basic profile details in localStorage when data is available
  useEffect(() => {
    if (query.data?.partner) {
      updateBasicProfileDetails(query.data.partner);
    }
  }, [query.data]);

  return query;
}

export function useUpdatePersonalDetails() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: profileService.updatePersonalDetails,
    onSuccess: () => {
      // Invalidate and refetch profile data
      queryClient.invalidateQueries({ queryKey: queryKeys.profile });
      toast.success('Personal details updated successfully');
    },
    onError: (err: Error) => {
      toast.error(err?.message || 'Failed to update personal details');
    },
  });
}

export function useUpdateGstDetails() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: profileService.updateGstDetails,
    onSuccess: () => {
      // Invalidate and refetch profile data
      queryClient.invalidateQueries({ queryKey: queryKeys.profile });
      toast.success('GST details updated successfully');
    },
    onError: (err: Error) => {
      toast.error(err?.message || 'Failed to update GST details');
    },
  });
}
