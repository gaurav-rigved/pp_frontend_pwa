import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function AddLeadPage(): React.ReactElement {
  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    console.log('Submit add lead');
  };

  return (
    <div className='mx-auto w-full max-w-screen-2xl p-4 sm:p-6'>
      <div className='rounded-lg border border-gray-200 bg-white p-6 sm:p-8'>
        <h2 className='text-xl font-semibold text-slate-900'>Add new lead</h2>
        <p className='mt-1 text-sm text-slate-600'>It is a long established fact that a reader</p>

        <form onSubmit={handleSubmit} className='mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2'>
          <div>
            <Label htmlFor='firstName'>First name *</Label>
            <Input id='firstName' placeholder='Ajit' className='mt-2' />
          </div>
          <div>
            <Label htmlFor='lastName'>Last name *</Label>
            <Input id='lastName' placeholder='Kadam' className='mt-2' />
          </div>

          <div>
            <Label htmlFor='mobile'>Mobile number *</Label>
            <Input id='mobile' placeholder='+91 8765438766' className='mt-2' />
          </div>
          <div>
            <Label htmlFor='email'>Email id *</Label>
            <Input id='email' placeholder='anitasaraf78@gmail.com' className='mt-2' />
          </div>

          <div>
            <Label htmlFor='pincode'>Pincode *</Label>
            <Input id='pincode' placeholder='411045' className='mt-2' />
          </div>
          <div>
            <Label htmlFor='city'>City *</Label>
            <Input id='city' placeholder='Pune' className='mt-2' />
          </div>

          <div>
            <Label>Country of study *</Label>
            <Select>
              <SelectTrigger className='mt-2'>
                <SelectValue placeholder='USA' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='usa'>USA</SelectItem>
                <SelectItem value='uk'>UK</SelectItem>
                <SelectItem value='canada'>Canada</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Admit status *</Label>
            <Select>
              <SelectTrigger className='mt-2'>
                <SelectValue placeholder='In-progress' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='in-progress'>In-progress</SelectItem>
                <SelectItem value='admitted'>Admitted</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Intake *</Label>
            <Select>
              <SelectTrigger className='mt-2'>
                <SelectValue placeholder='Fall 2026' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='fall-2026'>Fall 2026</SelectItem>
                <SelectItem value='spring-2026'>Spring 2026</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Area of study *</Label>
            <Select>
              <SelectTrigger className='mt-2'>
                <SelectValue placeholder='Engineering & Technology' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='engineering'>Engineering & Technology</SelectItem>
                <SelectItem value='business'>Business</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className='col-span-1 sm:col-span-2 mt-2'>
            <Button type='submit' className='bg-blue-600 text-white hover:bg-blue-700'>
              Add lead
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
