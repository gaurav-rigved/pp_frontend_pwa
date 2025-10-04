import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

interface ExistingUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmLogin: () => void;
}

export function ExistingUserModal({ isOpen, onClose, onConfirmLogin }: ExistingUserModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className='sm:max-w-md'>
        <DialogHeader>
          <DialogTitle>Account Already Exists</DialogTitle>
          <DialogDescription>
            An account with this email or mobile number is already registered. Would you like to
            sign in instead?
          </DialogDescription>
        </DialogHeader>

        <div className='space-y-4'>
          <div className='flex gap-2'>
            <Button variant='outline' onClick={onClose} className='flex-1'>
              Use Different Details
            </Button>
            <Button onClick={onConfirmLogin} className='flex-1'>
              Sign In
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
