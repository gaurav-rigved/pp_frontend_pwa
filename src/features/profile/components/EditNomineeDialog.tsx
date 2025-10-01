import { useState, useEffect } from 'react';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useUpdateNominee, useValidateNomineeAllocation } from '../hooks/useNominee';
import { Nominee, UpdateNomineeRequest } from '../types/profile';
import { Edit } from 'lucide-react';

interface EditNomineeDialogProps {
  nominee: Nominee;
}

const relationshipOptions = [
  { value: 'SPOUSE', label: 'Spouse' },
  { value: 'SON', label: 'Son' },
  { value: 'DAUGHTER', label: 'Daughter' },
  { value: 'MOTHER', label: 'Mother' },
  { value: 'FATHER', label: 'Father' },
  { value: 'SIBLING', label: 'Sibling' },
  { value: 'OTHER', label: 'Other' },
];

export function EditNomineeDialog({ nominee }: EditNomineeDialogProps) {
  const [open, setOpen] = useState(false);
  const [allocationPercentage, setAllocationPercentage] = useState(
    nominee.allocationPercentage.toString()
  );
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [relationship, setRelationship] = useState(nominee.relationship);

  const { mutate: updateNominee, isPending } = useUpdateNominee();
  const { getTotalAllocation } = useValidateNomineeAllocation();

  // Reset form when dialog opens
  useEffect(() => {
    if (open) {
      setAllocationPercentage(nominee.allocationPercentage.toString());
      setMobile('');
      setEmail('');
      setRelationship(nominee.relationship);
    }
  }, [open, nominee]);

  const handleSubmit = () => {
    const newAllocation = parseInt(allocationPercentage);
    if (isNaN(newAllocation) || newAllocation <= 0 || newAllocation > 100) {
      alert('Please enter a valid allocation percentage between 1-100');
      return;
    }

    // Check if the new allocation is valid (excluding current nominee's allocation)
    const currentTotal = getTotalAllocation() - nominee.allocationPercentage;
    if (currentTotal + newAllocation > 100) {
      alert(
        `Total allocation cannot exceed 100%. Current total (excluding this nominee): ${currentTotal}%`
      );
      return;
    }

    const updateData: UpdateNomineeRequest = {
      nomineeDetails: {
        allocationPercentage: newAllocation,
        relationship: relationship as
          | 'SPOUSE'
          | 'SON'
          | 'DAUGHTER'
          | 'MOTHER'
          | 'FATHER'
          | 'SIBLING'
          | 'OTHER',
      },
    };

    // Only include contact details if provided and nominee is not minor
    if (mobile && email && !nominee.isMinor) {
      updateData.nomineeDetails!.contactDetails = {
        mobile: mobile,
        email: email,
      };
    }

    updateNominee(
      { nomineeId: nominee._id, data: updateData },
      {
        onSuccess: () => {
          setOpen(false);
        },
      }
    );
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant='ghost'
          size='sm'
          className='h-8 w-8 p-0 text-blue-500 hover:text-blue-700 hover:bg-blue-50'
        >
          <Edit className='h-4 w-4' />
        </Button>
      </DialogTrigger>
      <DialogContent className='sm:max-w-md rounded-2xl'>
        <DialogHeader>
          <DialogTitle className='text-slate-900'>Edit {nominee.name}</DialogTitle>
          <DialogDescription className='text-sm text-slate-500'>
            Update nominee details. Note: Basic details like name and date of birth cannot be
            changed.
          </DialogDescription>
        </DialogHeader>

        <div className='space-y-4 pt-2'>
          <div className='space-y-2'>
            <Label htmlFor='relationship'>Relationship *</Label>
            <Select
              value={relationship}
              onValueChange={value =>
                setRelationship(
                  value as 'SPOUSE' | 'SON' | 'DAUGHTER' | 'MOTHER' | 'FATHER' | 'SIBLING' | 'OTHER'
                )
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {relationshipOptions.map(option => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className='space-y-2'>
            <Label htmlFor='allocation-edit'>Allocation percentage *</Label>
            <Input
              id='allocation-edit'
              type='number'
              placeholder='e.g., 50'
              min='1'
              max='100'
              value={allocationPercentage}
              onChange={e => setAllocationPercentage(e.target.value)}
            />
          </div>

          {!nominee.isMinor && (
            <>
              <div className='space-y-2'>
                <Label htmlFor='mobile-edit'>Mobile number</Label>
                <Input
                  id='mobile-edit'
                  placeholder='Enter mobile number'
                  value={mobile}
                  onChange={e => setMobile(e.target.value)}
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='email-edit'>Email address</Label>
                <Input
                  id='email-edit'
                  type='email'
                  placeholder='Enter email address'
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                />
              </div>
            </>
          )}

          <div className='flex gap-2 pt-2'>
            <Button
              variant='outline'
              className='flex-1'
              onClick={() => setOpen(false)}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button
              className='flex-1 rounded-lg bg-[var(--ef-secondary)] text-white hover:opacity-90'
              onClick={handleSubmit}
              disabled={isPending}
            >
              {isPending ? 'Updating...' : 'Update nominee'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
