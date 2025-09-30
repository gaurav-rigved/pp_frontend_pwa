import React, { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { UploadCloud, Download } from 'lucide-react';

interface BulkUploadDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function BulkUploadDialog({
  open,
  onOpenChange,
}: BulkUploadDialogProps): React.ReactElement {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  const handleBrowse = (): void => {
    inputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const file = e.target.files?.[0] ?? null;
    setFileName(file ? file.name : null);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='w-full sm:w-[506px] max-w-[95vw] rounded-2xl p-6 sm:p-10 bg-white'>
        <DialogHeader className='text-center sm:text-left'>
          <DialogTitle className='text-xl'>Upload bulk leads</DialogTitle>
        </DialogHeader>

        <div className='mt-6 text-center sm:text-left'>
          <div className='rounded-lg border-2 border-dashed border-slate-200 p-6 sm:p-8 text-center'>
            <UploadCloud className='mx-auto mb-3 h-8 w-8 text-slate-400' />
            <p className='text-sm text-slate-600'>
              Supported file formats are csv/excel sheet files
            </p>
            <p className='text-xs text-slate-500 mt-1'>Max. File Size: 30MB</p>
            <div className='mt-4'>
              <Button variant='link' className='text-blue-600' onClick={handleBrowse}>
                {fileName ? fileName : 'Browse'}
              </Button>
              <input
                ref={inputRef}
                type='file'
                accept='.csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel'
                className='hidden'
                onChange={handleFileChange}
              />
            </div>
          </div>

          <p className='mt-4 text-sm text-slate-600'>Invalid records will be shown after upload.</p>

          <div className='mt-6 flex flex-col-reverse items-center gap-4 sm:flex-row sm:items-center sm:justify-between'>
            <Button variant='link' className='text-blue-600 px-0'>
              <Download className='mr-2 h-4 w-4' /> Download template
            </Button>

            <Button className='bg-blue-600 text-white hover:bg-blue-700 w-full sm:w-auto'>
              Upload
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
