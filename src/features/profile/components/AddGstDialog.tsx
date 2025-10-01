import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState } from 'react';
import { useUpdateGstDetails } from '../hooks/useProfile';
import { Partner } from '../types/profile';

interface AddGstDialogProps {
  partner?: Partner;
}

export function AddGstDialog({ partner }: AddGstDialogProps) {
  const [open, setOpen] = useState(false);
  const [gst, setGst] = useState(partner?.profile?.basicDetails?.gstin || '');
  const [businessName, setBusinessName] = useState(
    partner?.profile?.basicDetails?.businessName || ''
  );

  const updateGstDetails = useUpdateGstDetails();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!gst.trim() || !businessName.trim()) {
      return;
    }

    updateGstDetails.mutate(
      {
        gstNumber: gst,
        businessName: businessName,
      },
      {
        onSuccess: () => {
          setOpen(false);
        },
      }
    );
  };

  const hasExistingGst = partner?.profile?.basicDetails?.gstin;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size='sm'
          variant='outline'
          className='h-9 rounded-md border-2 border-[var(--ef-secondary)] bg-transparent text-[var(--ef-secondary)] hover:bg-blue-50'
        >
          {hasExistingGst ? 'Edit GST details' : 'Add GST number'}
        </Button>
      </DialogTrigger>
      <DialogContent className='sm:max-w-md'>
        <DialogHeader>
          <DialogTitle className='text-black'>
            {hasExistingGst ? 'Edit GST details' : 'Add GST details'}
          </DialogTitle>
          <DialogDescription className='text-sm text-slate-600'>
            {hasExistingGst
              ? 'Update your GST information for tax compliance.'
              : 'Add your GST details for tax compliance and business verification.'}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className='space-y-4'>
            <div className='space-y-2'>
              <Label htmlFor='gst' className='text-slate-700'>
                GST number *
              </Label>
              <Input
                id='gst'
                className='rounded-md border-slate-300 focus:border-[var(--ef-secondary)] focus:ring-2 focus:ring-[var(--ef-secondary)]/30'
                value={gst}
                onChange={e => setGst(e.target.value)}
                placeholder='27ABCDE1234F2Z5'
                required
              />
            </div>
            <div className='space-y-2'>
              <Label htmlFor='bname' className='text-slate-700'>
                Business name *
              </Label>
              <Input
                className='rounded-md border-slate-300 focus:border-[var(--ef-secondary)] focus:ring-2 focus:ring-[var(--ef-secondary)]/30'
                id='bname'
                value={businessName}
                onChange={e => setBusinessName(e.target.value)}
                placeholder='Aartha finance'
                required
              />
            </div>
            <div className='pt-2 flex gap-2'>
              <Button
                type='button'
                variant='outline'
                onClick={() => setOpen(false)}
                disabled={updateGstDetails.isPending}
                className='flex-1'
              >
                Cancel
              </Button>
              <Button
                type='submit'
                className='bg-[var(--ef-secondary)] hover:opacity-90 rounded-md flex-1'
                disabled={updateGstDetails.isPending || !gst.trim() || !businessName.trim()}
              >
                {updateGstDetails.isPending ? 'Saving...' : 'Save details'}
              </Button>
            </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
