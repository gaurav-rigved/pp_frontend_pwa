import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { nomineeService } from '../services/nomineeService';
import {
  AddNomineeRequest,
  UpdateNomineeRequest,
  Nominee,
  DetailedNominee,
} from '../types/profile';

// Query keys
export const nomineeQueryKeys = {
  all: ['nominees'] as const,
  nominee: (id: string) => ['nominees', id] as const,
};

/**
 * Hook to fetch all nominees
 */
export function useNominees() {
  const query = useQuery({
    queryKey: nomineeQueryKeys.all,
    queryFn: nomineeService.getNominees,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 3, // Retry 3 times on failure
    retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 30000), // Exponential backoff
  });

  // Handle success/error manually
  if (query.error) {
    console.error('🚨 Failed to fetch nominees:', query.error);
    toast.error('Failed to load nominees. Please try refreshing the page.');
  }

  if (query.data && !query.isFetching) {
    console.log('✅ Nominees loaded successfully:', query.data);
  }

  return query;
}

/**
 * Hook to fetch a specific nominee
 */
export function useNominee(nomineeId: string) {
  return useQuery({
    queryKey: nomineeQueryKeys.nominee(nomineeId),
    queryFn: () => nomineeService.getNominee(nomineeId),
    enabled: !!nomineeId,
  });
}

/**
 * Hook to add a new nominee
 */
export function useAddNominee() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: AddNomineeRequest) => {
      // Check if nominee is minor and call appropriate method
      const isMinor = nomineeService.isMinor(data.nomineeDetails.dateOfBirth);
      return isMinor && data.guardianDetails
        ? nomineeService.addMinorNominee(data)
        : nomineeService.addNominee(data);
    },
    onSuccess: (newDetailedNominee: DetailedNominee) => {
      // Convert DetailedNominee to simple Nominee for cache update
      const newNominee: Nominee = {
        _id: newDetailedNominee._id,
        id: newDetailedNominee.id,
        name: newDetailedNominee.nomineeDetails.name,
        dateOfBirth: newDetailedNominee.nomineeDetails.dateOfBirth,
        relationship: newDetailedNominee.nomineeDetails.relationship,
        allocationPercentage: newDetailedNominee.nomineeDetails.allocationPercentage,
        isMinor: newDetailedNominee.isMinor,
      };

      // Update the nominees list cache
      queryClient.setQueryData(nomineeQueryKeys.all, (old: Nominee[] = []) => [...old, newNominee]);

      // Invalidate and refetch nominees to get fresh data from profile API
      queryClient.invalidateQueries({ queryKey: nomineeQueryKeys.all });

      toast.success('Nominee added successfully');
    },
    onError: (error: Error | { message?: string }) => {
      toast.error(error?.message || 'Failed to add nominee');
    },
  });
}

/**
 * Hook to update a nominee
 */
export function useUpdateNominee() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ nomineeId, data }: { nomineeId: string; data: UpdateNomineeRequest }) =>
      nomineeService.updateNominee(nomineeId, data),
    onSuccess: (_, variables) => {
      // Invalidate specific nominee and list to refresh from profile API
      queryClient.invalidateQueries({ queryKey: nomineeQueryKeys.nominee(variables.nomineeId) });
      queryClient.invalidateQueries({ queryKey: nomineeQueryKeys.all });

      toast.success('Nominee updated successfully');
    },
    onError: (error: Error | { message?: string }) => {
      toast.error(error?.message || 'Failed to update nominee');
    },
  });
}

/**
 * Hook to delete a nominee
 */
export function useDeleteNominee() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (nomineeId: string) => nomineeService.deleteNominee(nomineeId),
    onSuccess: (_, nomineeId) => {
      // Remove nominee from cache optimistically
      queryClient.setQueryData(nomineeQueryKeys.all, (old: Nominee[] = []) =>
        old.filter(nominee => nominee._id !== nomineeId && nominee.id !== nomineeId)
      );

      // Invalidate queries to refresh from profile API
      queryClient.invalidateQueries({ queryKey: nomineeQueryKeys.all });
      queryClient.removeQueries({ queryKey: nomineeQueryKeys.nominee(nomineeId) });

      toast.success('Nominee deleted successfully');
    },
    onError: (error: Error | { message?: string }) => {
      toast.error(error?.message || 'Failed to delete nominee');
    },
  });
}

/**
 * Hook to validate nominee allocation
 */
export function useValidateNomineeAllocation() {
  const { data: nominees = [] } = useNominees();

  // Ensure nominees is properly typed
  const typedNominees = (nominees as Nominee[]) || [];

  const validateAllocation = (newPercentage?: number) => {
    return nomineeService.validateAllocation(typedNominees, newPercentage);
  };

  const getTotalAllocation = () => {
    return typedNominees.reduce(
      (sum: number, nominee: Nominee) => sum + nominee.allocationPercentage,
      0
    );
  };

  const getRemainingAllocation = () => {
    return 100 - getTotalAllocation();
  };

  return {
    validateAllocation,
    getTotalAllocation,
    getRemainingAllocation,
    nominees: typedNominees,
  };
}
