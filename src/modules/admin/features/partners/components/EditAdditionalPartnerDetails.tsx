import { useEffect, useMemo, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, ChevronLeft, ChevronRight, X } from 'lucide-react';

const PAN_PAGES_TOTAL = 4;

type PartnerMeta = {
  panNo: string;
  name: string;
  dob: string;
  gender: string;
  address: string;
  gstin: string;
};

interface EditAdditionalPartnerDetailsProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  partnerData?: PartnerMeta;
  onSubmit?: (data: PartnerMeta) => void;
}

const DEFAULT_PARTNER_DATA: PartnerMeta = {
  panNo: 'AKJPJ5660N',
  name: 'Arjun Patel',
  dob: '04 Aug 1999',
  gender: 'Male',
  address: 'Baner, Pune, Maharashtra',
  gstin: '27ABCDE1234F1Z5',
};

const tabs = [
  { value: 'personal', label: 'Personal details' },
  { value: 'basic', label: 'Basic details' },
  { value: 'bank', label: 'Bank details' },
  { value: 'nominee', label: 'Nominee details' },
  { value: 'agreements', label: 'Agreements' },
] as const;

type TabValue = (typeof tabs)[number]['value'];

export function EditAdditionalPartnerDetails({
  open,
  onOpenChange,
  partnerData,
  onSubmit,
}: EditAdditionalPartnerDetailsProps) {
  const [activeTab, setActiveTab] = useState<TabValue>('personal');
  const [currentPanPage, setCurrentPanPage] = useState(3);
  const resolvedPartnerData = useMemo(() => partnerData ?? DEFAULT_PARTNER_DATA, [partnerData]);
  const [formData, setFormData] = useState<PartnerMeta>(resolvedPartnerData);

  useEffect(() => {
    setFormData(resolvedPartnerData);
  }, [resolvedPartnerData]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit?.(formData);
    onOpenChange(false);
  };

  const handlePageChange = (direction: 'prev' | 'next' | number) => {
    setCurrentPanPage(previous => {
      if (typeof direction === 'number') {
        return direction;
      }

      if (direction === 'prev') {
        return previous > 1 ? previous - 1 : previous;
      }

      return previous < PAN_PAGES_TOTAL ? previous + 1 : previous;
    });
  };

  const handleInputChange = (field: keyof PartnerMeta, value: string) => {
    setFormData(previous => ({
      ...previous,
      [field]: value,
    }));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogPortal>
        <DialogOverlay className='bg-black/50 backdrop-blur-sm' />
        <DialogContent
          showCloseButton={false}
          className='!w-[80vw] !max-w-[1400px] max-h-[90vh] overflow-y-auto rounded-2xl border border-[#EDEEF0] bg-white p-8 sm:p-12'
        >
          <div className='flex items-start justify-between gap-4'>
            <DialogTitle className='text-lg font-semibold text-[#06080E]'>
              Edit additional partner details
            </DialogTitle>
            <button
              type='button'
              onClick={() => onOpenChange(false)}
              className='rounded-sm p-1 text-[#5D5F66] opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-[#2F52EB]/40 focus:ring-offset-2'
              aria-label='Close'
            >
              <X className='h-4 w-4' />
            </button>
          </div>

          <Tabs
            value={activeTab}
            onValueChange={value => setActiveTab(value as TabValue)}
            className='mt-6 w-full gap-6'
          >
            <TabsList className='flex h-14 w-full items-center gap-6 rounded-none border-b border-[#E5E7EB] bg-transparent p-0'>
              {tabs.map(tab => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className='data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-[#2F52EB] data-[state=active]:text-[#2F52EB] data-[state=inactive]:text-[#7C7E84] data-[state=inactive]:font-medium data-[state=active]:font-semibold h-full rounded-none border-b-2 border-transparent px-4 py-2 text-sm font-medium text-[#7C7E84]'
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value='personal' className='mt-6'>
              <form onSubmit={handleSubmit} className='flex flex-col gap-6'>
                <div className='flex flex-col gap-6 md:flex-row md:items-stretch md:gap-12'>
                  <div className='flex w-full flex-col gap-4 rounded-lg border border-[#EDEEF0] bg-[#F5F5F5] p-4 md:max-w-[390px] md:bg-[#F5F5F5]'>
                    <div className='rounded-md border border-[#EDEEF0] bg-white px-3 py-2 text-sm font-medium text-[#353740]'>
                      PAN
                    </div>
                    <div className='overflow-hidden rounded-md border border-[#EDEEF0]'>
                      <img
                        src='https://api.builder.io/api/v1/image/assets/TEMP/817890972f0c26c65a04987077251ca24bf4aa70?width=582'
                        alt='PAN card preview'
                        className='h-[205px] w-full object-cover'
                      />
                    </div>
                    <div className='flex items-center justify-center'>
                      <div className='flex items-center overflow-hidden rounded-md border border-[#EDEEF0] bg-white text-xs font-medium text-[#9EA0A6]'>
                        <button
                          type='button'
                          onClick={() => handlePageChange('prev')}
                          className='flex h-9 w-10 items-center justify-center border-r border-[#EDEEF0] transition-colors hover:bg-[#F9FAFF]'
                          aria-label='Previous PAN document'
                        >
                          <ChevronLeft className='h-4 w-4 text-[#2F52EB]' />
                        </button>
                        {Array.from({ length: PAN_PAGES_TOTAL }, (_, index) => index + 1).map(
                          page => (
                            <button
                              key={page}
                              type='button'
                              onClick={() => handlePageChange(page)}
                              className={`flex h-9 w-9 items-center justify-center border-r border-[#EDEEF0] transition-colors hover:bg-[#F9FAFF] ${
                                currentPanPage === page
                                  ? 'bg-[#F9FAFF] text-[#353740] font-semibold'
                                  : 'bg-white text-[#9EA0A6]'
                              } ${page === PAN_PAGES_TOTAL ? 'border-r-0' : ''}`}
                              aria-label={`View PAN document page ${page}`}
                            >
                              {page}
                            </button>
                          )
                        )}
                        <button
                          type='button'
                          onClick={() => handlePageChange('next')}
                          className='flex h-9 w-10 items-center justify-center transition-colors hover:bg-[#F9FAFF]'
                          aria-label='Next PAN document'
                        >
                          <ChevronRight className='h-4 w-4 text-[#2F52EB]' />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className='hidden h-auto w-px bg-[#E5E7EB] md:block' aria-hidden='true' />

                  <div className='flex w-full flex-col justify-between gap-6'>
                    <div className='grid gap-4'>
                      <div className='grid gap-4 md:grid-cols-2'>
                        <div className='flex flex-col gap-2'>
                          <label htmlFor='panNo' className='text-sm font-medium text-[#5D5F66]'>
                            PAN no.
                          </label>
                          <Input
                            id='panNo'
                            value={formData.panNo}
                            onChange={event => handleInputChange('panNo', event.target.value)}
                            className='h-[41px] border-[#EDEEF0] bg-white text-sm text-[#353740]'
                          />
                        </div>
                        <div className='flex flex-col gap-2'>
                          <label htmlFor='name' className='text-sm font-medium text-[#5D5F66]'>
                            Name
                          </label>
                          <Input
                            id='name'
                            value={formData.name}
                            onChange={event => handleInputChange('name', event.target.value)}
                            className='h-[41px] border-[#EDEEF0] bg-white text-sm text-[#353740]'
                          />
                        </div>
                      </div>

                      <div className='grid gap-4 md:grid-cols-2'>
                        <div className='flex flex-col gap-2'>
                          <label htmlFor='dob' className='text-sm font-medium text-[#5D5F66]'>
                            DOB
                          </label>
                          <div className='relative'>
                            <Input
                              id='dob'
                              value={formData.dob}
                              onChange={event => handleInputChange('dob', event.target.value)}
                              className='h-[41px] border-[#EDEEF0] bg-white pr-10 text-sm text-[#353740]'
                            />
                            <Calendar className='pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#2F52EB]' />
                          </div>
                        </div>
                        <div className='flex flex-col gap-2'>
                          <span className='text-sm font-medium text-[#5D5F66]'>Gender</span>
                          <Select
                            value={formData.gender}
                            onValueChange={value => handleInputChange('gender', value)}
                          >
                            <SelectTrigger className='h-[41px] w-full border-[#EDEEF0] bg-white text-sm text-[#353740]'>
                              <SelectValue placeholder='Select gender' />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value='Male'>Male</SelectItem>
                              <SelectItem value='Female'>Female</SelectItem>
                              <SelectItem value='Other'>Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className='grid gap-4 md:grid-cols-2'>
                        <div className='flex flex-col gap-2'>
                          <label htmlFor='address' className='text-sm font-medium text-[#5D5F66]'>
                            Address
                          </label>
                          <Input
                            id='address'
                            value={formData.address}
                            onChange={event => handleInputChange('address', event.target.value)}
                            className='h-[41px] border-[#EDEEF0] bg-white text-sm text-[#353740]'
                          />
                        </div>
                        <div className='flex flex-col gap-2'>
                          <label htmlFor='gstin' className='text-sm font-medium text-[#5D5F66]'>
                            GSTIN
                          </label>
                          <Input
                            id='gstin'
                            value={formData.gstin}
                            onChange={event => handleInputChange('gstin', event.target.value)}
                            className='h-[41px] border-[#EDEEF0] bg-white text-sm text-[#353740]'
                          />
                        </div>
                      </div>
                    </div>

                    <div className='flex justify-end'>
                      <Button
                        type='submit'
                        className='h-12 rounded-md bg-[#2F52EB] px-8 text-base font-semibold text-white transition-colors hover:bg-[#2F52EB]/90'
                      >
                        Save
                      </Button>
                    </div>
                  </div>
                </div>
              </form>
            </TabsContent>

            {tabs
              .filter(tab => tab.value !== 'personal')
              .map(tab => (
                <TabsContent key={tab.value} value={tab.value} className='mt-6'>
                  <div className='rounded-lg border border-dashed border-[#E5E7EB] bg-[#FCFDFF] py-12 text-center text-sm text-[#9EA0A6]'>
                    {tab.label} content will be displayed here
                  </div>
                </TabsContent>
              ))}
          </Tabs>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  );
}
