import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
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

export function AddNomineeDialog() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [relation, setRelation] = useState('Mother');

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size='sm'
          variant='outline'
          className='h-9 rounded-md border-2 border-[var(--ef-secondary)] bg-transparent text-[var(--ef-secondary)] hover:bg-blue-50'
        >
          Add nominee
        </Button>
      </DialogTrigger>
      <DialogContent className='sm:max-w-md rounded-2xl'>
        <DialogHeader>
          <DialogTitle className='text-slate-900'>Add nominee</DialogTitle>
        </DialogHeader>
        <p className='-mt-2 text-sm text-slate-500'>
          Protect your hard-earned commissions by adding nominee.
        </p>
        <div className='space-y-4 pt-2'>
          <div className='space-y-2'>
            <Label htmlFor='nominee-name'>Nominee name *</Label>
            <Input
              id='nominee-name'
              placeholder='Anita Gupta'
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>
          <div className='space-y-2'>
            <Label htmlFor='dob'>Date of birth *</Label>
            <Input
              id='dob'
              type='text'
              placeholder='07 Aug 1972'
              value={dob}
              onChange={e => setDob(e.target.value)}
            />
          </div>
          <div className='space-y-2'>
            <Label>Relation *</Label>
            <Select value={relation} onValueChange={setRelation}>
              <SelectTrigger>
                <SelectValue placeholder='Select' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='Mother'>Mother</SelectItem>
                <SelectItem value='Father'>Father</SelectItem>
                <SelectItem value='Spouse'>Spouse</SelectItem>
                <SelectItem value='Sibling'>Sibling</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className='pt-2'>
            <Button
              className='rounded-lg bg-[var(--ef-secondary)] text-white hover:opacity-90'
              onClick={() => setOpen(false)}
            >
              Save
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
