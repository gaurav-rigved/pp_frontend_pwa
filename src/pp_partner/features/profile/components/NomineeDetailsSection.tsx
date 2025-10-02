import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { AddNomineeDialog } from './AddNomineeDialog';
import { EditNomineeDialog } from './EditNomineeDialog';
import { SectionShell } from './SectionShell';
import { DetailRow } from './DetailRow';
import { useNominees, useDeleteNominee } from '../hooks/useNominee';
import { formatDate } from '../utils/formatters';
import { Trash2, Users } from 'lucide-react';

export function NomineeDetailsSection() {
  const { data: nominees = [], isLoading, error } = useNominees();
  const { mutate: deleteNominee, isPending: isDeleting } = useDeleteNominee();

  // Debug logging
  console.log('🎯 NomineeDetailsSection - Loading state:', isLoading);
  console.log('🎯 NomineeDetailsSection - Error:', error);
  console.log('🎯 NomineeDetailsSection - Nominees data:', nominees);

  const handleDeleteNominee = (nomineeId: string) => {
    deleteNominee(nomineeId);
  };

  const getTotalAllocation = () => {
    return nominees.reduce((sum, nominee) => sum + nominee.allocationPercentage, 0);
  };

  if (isLoading) {
    return (
      <SectionShell
        title='Nominee details'
        defaultOpen={false}
        status={<div className='h-6 w-16 bg-gray-200 rounded animate-pulse' />}
      >
        <div className='space-y-4'>
          <div className='h-4 bg-gray-200 rounded animate-pulse' />
          <div className='h-4 bg-gray-200 rounded animate-pulse' />
          <div className='text-center text-sm text-gray-500'>Loading nominee details...</div>
        </div>
      </SectionShell>
    );
  }

  if (error) {
    return (
      <SectionShell
        title='Nominee details'
        defaultOpen={false}
        status={<Badge className='border border-red-200 bg-red-50 text-red-700'>Error</Badge>}
      >
        <div className='text-center py-8'>
          <Users className='mx-auto h-12 w-12 text-gray-400 mb-4' />
          <p className='text-sm text-red-600 mb-4'>
            Failed to load nominee details: {error?.message || 'Unknown error'}
          </p>
          <Button variant='outline' onClick={() => window.location.reload()} className='text-sm'>
            Retry
          </Button>
        </div>
      </SectionShell>
    );
  }

  const hasNominees = nominees.length > 0;
  const totalAllocation = getTotalAllocation();
  const isComplete = totalAllocation === 100;

  if (!hasNominees) {
    return (
      <SectionShell
        title='Nominee details'
        defaultOpen={false}
        // status={
        //   <Badge className='border border-orange-200 bg-orange-50 text-orange-700'>Pending</Badge>
        // }
        // action={<AddNomineeDialog />}
      >
        <div className='text-center py-8'>
          <Users className='mx-auto h-12 w-12 text-gray-400 mb-4' />
          <p className='text-sm text-slate-600 mb-4'>No nominee details added yet.</p>
          <p className='text-xs text-slate-500'>
            Protect your hard-earned commissions by adding nominees who will receive your funds.
          </p>
        </div>
      </SectionShell>
    );
  }

  return (
    <SectionShell
      title='Nominee details'
      defaultOpen={false}
      // status={
      //   <Badge
      //     className={
      //       isComplete
      //         ? 'border border-green-200 bg-green-50 text-green-700'
      //         : 'border border-orange-200 bg-orange-50 text-orange-700'
      //     }
      //   >
      //     {isComplete ? 'Complete' : `${totalAllocation}% allocated`}
      //   </Badge>
      // }
      action={totalAllocation < 100 ? <AddNomineeDialog /> : undefined}
    >
      <div className='space-y-4'>
        {/* Allocation Summary */}
        <div className='bg-slate-50 p-4 rounded-lg'>
          <div className='flex justify-between items-center mb-2'>
            <span className='text-sm font-medium text-slate-700'>Total Allocation</span>
            <span
              className={`text-sm font-medium ${isComplete ? 'text-green-600' : 'text-orange-600'}`}
            >
              {totalAllocation}%
            </span>
          </div>
          <div className='w-full bg-gray-200 rounded-full h-2'>
            <div
              className={`h-2 rounded-full transition-all duration-300 ${
                isComplete ? 'bg-green-500' : 'bg-orange-500'
              }`}
              style={{ width: `${Math.min(totalAllocation, 100)}%` }}
            />
          </div>
          {totalAllocation < 100 && (
            <p className='text-xs text-slate-500 mt-2'>
              Remaining: {100 - totalAllocation}% • Add more nominees to reach 100%
            </p>
          )}
        </div>

        {/* Nominees List */}
        {nominees.map(nominee => (
          <div key={nominee._id} className='p-4 border border-gray-200 rounded-lg'>
            <div className='flex items-center justify-between mb-3'>
              <div className='flex items-center gap-3'>
                <h4 className='font-medium text-slate-900'>{nominee.name}</h4>
                {nominee.isMinor && (
                  <Badge variant='outline' className='text-xs'>
                    Minor
                  </Badge>
                )}
              </div>
              <div className='flex items-center gap-2'>
                <Badge className='border border-blue-200 bg-blue-50 text-blue-700'>
                  {nominee.allocationPercentage}%
                </Badge>
                <EditNomineeDialog nominee={nominee} />
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button
                      variant='ghost'
                      size='sm'
                      className='h-8 w-8 p-0 text-red-500 hover:text-red-700 hover:bg-red-50'
                      disabled={isDeleting}
                    >
                      <Trash2 className='h-4 w-4' />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Delete Nominee</AlertDialogTitle>
                      <AlertDialogDescription>
                        Are you sure you want to delete {nominee.name} as a nominee? This action
                        cannot be undone.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() => handleDeleteNominee(nominee._id)}
                        className='bg-red-600 hover:bg-red-700'
                      >
                        Delete
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm'>
              <DetailRow
                label='Relationship:'
                value={nominee.relationship.toLowerCase().replace('_', ' ')}
              />
              <DetailRow label='Date of Birth:' value={formatDate(nominee.dateOfBirth)} />
              <DetailRow label='Status:' value={nominee.isMinor ? 'Minor' : 'Adult'} />
            </div>
          </div>
        ))}

        {/* Action Button for Additional Nominees */}
        {totalAllocation < 100 && (
          <div className='text-center pt-4 border-t border-gray-200'>
            <AddNomineeDialog />
            <p className='text-xs text-slate-500 mt-2'>
              You can add multiple nominees up to 100% allocation
            </p>
          </div>
        )}
      </div>
    </SectionShell>
  );
}
