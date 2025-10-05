import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetClose,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';

interface MFTransactionsFilterSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function MFTransactionsFilterSheet({
  open,
  onOpenChange,
}: MFTransactionsFilterSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side='right' className='w-[430px] sm:max-w-[430px] p-4 bg-white'>
        <SheetHeader className='p-0 pb-3'>
          <SheetTitle className='text-[18px]'>Filters</SheetTitle>
        </SheetHeader>

        <div className='flex flex-col gap-3'>
          <div className='grid grid-cols-2 gap-3'>
            <div className='flex flex-col gap-2'>
              <label className='text-[14px] font-medium text-[#5d5f66]'>Date</label>
              <div className='flex h-[41px] items-center justify-between rounded-md border border-[#edeef0] px-3'>
                <span className='text-sm text-[#06080e]'>12 Aug 2025</span>
              </div>
            </div>
            <div className='flex flex-col gap-2'>
              <label className='text-[14px] font-medium text-[#5d5f66]'>Partner name</label>
              <div className='flex h-[41px] items-center justify-between rounded-md border border-[#edeef0] px-3'>
                <span className='text-sm text-[#9ea0a6]'>Select</span>
              </div>
            </div>
          </div>

          <div className='grid grid-cols-2 gap-3'>
            <div className='flex flex-col gap-2'>
              <label className='text-[14px] font-medium text-[#5d5f66]'>Relationship manager</label>
              <div className='flex h-[41px] items-center justify-between rounded-md border border-[#edeef0] px-3'>
                <span className='text-sm text-[#9ea0a6]'>Select</span>
              </div>
            </div>
            <div className='flex flex-col gap-2'>
              <label className='text-[14px] font-medium text-[#5d5f66]'>Client name</label>
              <div className='flex h-[41px] items-center justify-between rounded-md border border-[#edeef0] px-3'>
                <span className='text-sm text-[#9ea0a6]'>Select</span>
              </div>
            </div>
          </div>

          <div className='grid grid-cols-2 gap-3'>
            <div className='flex flex-col gap-2'>
              <label className='text-[14px] font-medium text-[#5d5f66]'>Source</label>
              <div className='flex h-[41px] items-center justify-between rounded-md border border-[#edeef0] px-3'>
                <span className='text-sm text-[#9ea0a6]'>Select</span>
              </div>
            </div>
            <div className='flex flex-col gap-2'>
              <label className='text-[14px] font-medium text-[#5d5f66]'>Payment status</label>
              <div className='flex h-[41px] items-center justify-between rounded-md border border-[#edeef0] px-3'>
                <span className='text-sm text-[#9ea0a6]'>Select</span>
              </div>
            </div>
          </div>

          <div className='grid grid-cols-2 gap-3'>
            <div className='flex flex-col gap-2'>
              <label className='text-[14px] font-medium text-[#5d5f66]'>Order type</label>
              <div className='flex h-[41px] items-center justify-between rounded-md border border-[#edeef0] px-3'>
                <span className='text-sm text-[#9ea0a6]'>Select</span>
              </div>
            </div>
            <div className='flex flex-col gap-2'>
              <label className='text-[14px] font-medium text-[#5d5f66]'>Order status</label>
              <div className='flex h-[41px] items-center justify-between rounded-md border border-[#edeef0] px-3'>
                <span className='text-sm text-[#9ea0a6]'>Select</span>
              </div>
            </div>
          </div>
        </div>

        <SheetFooter className='mt-6 p-0'>
          <div className='flex w-full items-center justify-end gap-3'>
            <Button
              variant='outline'
              className='h-10 border-2 border-[#2f52eb] text-[#2f52eb]'
              onClick={() => {
                /* reset stub */
              }}
            >
              Reset all
            </Button>
            <SheetClose asChild>
              <Button
                className='h-10 bg-[#2f52eb] text-white'
                onClick={() => {
                  /* apply stub */
                }}
              >
                Apply now
              </Button>
            </SheetClose>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
