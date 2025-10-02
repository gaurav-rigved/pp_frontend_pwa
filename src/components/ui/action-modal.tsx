import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { AlertCircle, CheckCircle, XCircle } from 'lucide-react';

interface ActionModalProps {
  isOpen: boolean;
  onClose: () => void;
  action: 'approve' | 'reject' | 'review';
  applicantName: string;
  applicationId: string;
  onConfirm: (data: ActionData) => void;
}

interface ActionData {
  action: 'approve' | 'reject' | 'review';
  comments: string;
  assignedTo?: string;
  priority?: string;
}

export default function ActionModal({
  isOpen,
  onClose,
  action,
  applicantName,
  applicationId,
  onConfirm,
}: ActionModalProps) {
  const [comments, setComments] = useState('');
  const [assignedTo, setAssignedTo] = useState('');
  const [priority, setPriority] = useState('');

  const handleSubmit = () => {
    onConfirm({
      action,
      comments,
      assignedTo: assignedTo || undefined,
      priority: priority || undefined,
    });
    setComments('');
    setAssignedTo('');
    setPriority('');
    onClose();
  };

  const getModalConfig = () => {
    switch (action) {
      case 'approve':
        return {
          title: 'Approve Application',
          icon: <CheckCircle className='h-6 w-6 text-green-600' />,
          description: `Are you sure you want to approve the application for ${applicantName}?`,
          buttonText: 'Approve Application',
          buttonVariant: 'default' as const,
          buttonClass: 'bg-green-600 hover:bg-green-700',
        };
      case 'reject':
        return {
          title: 'Reject Application',
          icon: <XCircle className='h-6 w-6 text-red-600' />,
          description: `Are you sure you want to reject the application for ${applicantName}?`,
          buttonText: 'Reject Application',
          buttonVariant: 'destructive' as const,
          buttonClass: 'bg-red-600 hover:bg-red-700',
        };
      case 'review':
        return {
          title: 'Assign for Review',
          icon: <AlertCircle className='h-6 w-6 text-yellow-600' />,
          description: `Assign the application for ${applicantName} to a reviewer.`,
          buttonText: 'Assign for Review',
          buttonVariant: 'default' as const,
          buttonClass: 'bg-blue-600 hover:bg-blue-700',
        };
    }
  };

  const config = getModalConfig();

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className='sm:max-w-[500px]'>
        <DialogHeader>
          <DialogTitle className='flex items-center gap-3'>
            {config.icon}
            {config.title}
          </DialogTitle>
        </DialogHeader>

        <div className='space-y-4 py-4'>
          <div className='bg-gray-50 p-4 rounded-lg'>
            <p className='text-sm text-gray-600 mb-2'>
              <strong>Application ID:</strong> {applicationId}
            </p>
            <p className='text-sm text-gray-600'>
              <strong>Applicant:</strong> {applicantName}
            </p>
          </div>

          <p className='text-sm text-gray-700'>{config.description}</p>

          {action === 'review' && (
            <>
              <div className='space-y-2'>
                <Label htmlFor='assignedTo'>Assign to</Label>
                <Select value={assignedTo} onValueChange={setAssignedTo}>
                  <SelectTrigger>
                    <SelectValue placeholder='Select reviewer' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='sarah-wilson'>Sarah Wilson</SelectItem>
                    <SelectItem value='mike-johnson'>Mike Johnson</SelectItem>
                    <SelectItem value='emily-davis'>Emily Davis</SelectItem>
                    <SelectItem value='david-wilson'>David Wilson</SelectItem>
                    <SelectItem value='lisa-anderson'>Lisa Anderson</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className='space-y-2'>
                <Label htmlFor='priority'>Priority</Label>
                <Select value={priority} onValueChange={setPriority}>
                  <SelectTrigger>
                    <SelectValue placeholder='Select priority' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='low'>Low</SelectItem>
                    <SelectItem value='medium'>Medium</SelectItem>
                    <SelectItem value='high'>High</SelectItem>
                    <SelectItem value='urgent'>Urgent</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </>
          )}

          <div className='space-y-2'>
            <Label htmlFor='comments'>
              Comments {action === 'reject' && <span className='text-red-500'>*</span>}
            </Label>
            <Textarea
              id='comments'
              placeholder={`Add your comments here...${action === 'reject' ? ' (Required for rejection)' : ''}`}
              value={comments}
              onChange={e => setComments(e.target.value)}
              rows={4}
              className='resize-none'
            />
            {action === 'reject' && !comments.trim() && (
              <p className='text-sm text-red-500'>Comments are required for rejection</p>
            )}
          </div>
        </div>

        <DialogFooter>
          <Button variant='outline' onClick={onClose}>
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={action === 'reject' && !comments.trim()}
            className={config.buttonClass}
          >
            {config.buttonText}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
