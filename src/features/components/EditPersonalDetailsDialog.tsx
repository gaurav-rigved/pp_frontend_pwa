import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Edit } from 'lucide-react';
import { useUpdatePersonalDetails } from '../hooks/useProfile';
import { Partner } from '../types/profile';

interface EditPersonalDetailsDialogProps {
  partner?: Partner;
}

export function EditPersonalDetailsDialog({ partner }: EditPersonalDetailsDialogProps) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: partner?.personalDetails?.firstName || '',
    lastName: partner?.personalDetails?.lastName || '',
    mobile: partner?.personalDetails?.mobile || '',
    dob: partner?.profile?.basicDetails?.dob
      ? new Date(partner.profile.basicDetails.dob).toISOString().split('T')[0]
      : '',
  });

  const updatePersonalDetails = useUpdatePersonalDetails();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    updatePersonalDetails.mutate(
      {
        personalDetails: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          mobile: formData.mobile,
          dob: formData.dob,
        },
      },
      {
        onSuccess: () => {
          setOpen(false);
        },
      }
    );
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant='outline' size='sm' className='h-8'>
          <Edit className='w-4 h-4 mr-2' />
          Edit
        </Button>
      </DialogTrigger>
      <DialogContent className='sm:max-w-[425px]'>
        <DialogHeader>
          <DialogTitle>Edit Personal Details</DialogTitle>
          <DialogDescription>
            Update your personal information. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className='grid gap-4 py-4'>
            <div className='grid grid-cols-4 items-center gap-4'>
              <Label htmlFor='firstName' className='text-right'>
                First Name
              </Label>
              <Input
                id='firstName'
                value={formData.firstName}
                onChange={e => handleInputChange('firstName', e.target.value)}
                className='col-span-3'
                required
              />
            </div>
            <div className='grid grid-cols-4 items-center gap-4'>
              <Label htmlFor='lastName' className='text-right'>
                Last Name
              </Label>
              <Input
                id='lastName'
                value={formData.lastName}
                onChange={e => handleInputChange('lastName', e.target.value)}
                className='col-span-3'
                required
              />
            </div>
            <div className='grid grid-cols-4 items-center gap-4'>
              <Label htmlFor='mobile' className='text-right'>
                Mobile
              </Label>
              <Input
                id='mobile'
                type='tel'
                value={formData.mobile}
                onChange={e => handleInputChange('mobile', e.target.value)}
                className='col-span-3'
                required
              />
            </div>
            <div className='grid grid-cols-4 items-center gap-4'>
              <Label htmlFor='dob' className='text-right'>
                Date of Birth
              </Label>
              <Input
                id='dob'
                type='date'
                value={formData.dob}
                onChange={e => handleInputChange('dob', e.target.value)}
                className='col-span-3'
                required
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              type='button'
              variant='outline'
              onClick={() => setOpen(false)}
              disabled={updatePersonalDetails.isPending}
            >
              Cancel
            </Button>
            <Button type='submit' disabled={updatePersonalDetails.isPending}>
              {updatePersonalDetails.isPending ? 'Saving...' : 'Save Changes'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
