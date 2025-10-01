import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { profileService } from '../services/profileService';
import { useToast } from '@/hooks/useToast';

export const queryKeys = {
  profile: ['profile'] as const,
};

export function useProfile() {
  return useQuery({
    queryKey: queryKeys.profile,
    queryFn: profileService.getProfile,
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchOnWindowFocus: false,
  });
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
