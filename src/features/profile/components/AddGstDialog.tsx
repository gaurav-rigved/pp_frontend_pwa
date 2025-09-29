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
import { useState } from 'react';

export function AddGstDialog() {
  const [open, setOpen] = useState(false);
  const [gst, setGst] = useState('');
  const [businessName, setBusinessName] = useState('');

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size='sm'
          variant='outline'
          className='h-9 rounded-md border-2 border-[var(--ef-secondary)] bg-transparent text-[var(--ef-secondary)] hover:bg-blue-50'
        >
          Add GST number
        </Button>
      </DialogTrigger>
      <DialogContent className='sm:max-w-md'>
        <DialogHeader>
          <DialogTitle className='text-black'>Add GST details</DialogTitle>
        </DialogHeader>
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
            />
          </div>
          <div className='pt-2'>
            <Button
              className='bg-[var(--ef-secondary)] hover:opacity-90 rounded-md'
              onClick={() => setOpen(false)}
            >
              Add details
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
