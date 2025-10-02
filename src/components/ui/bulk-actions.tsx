import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { CheckCircle, XCircle, AlertCircle, Users } from 'lucide-react';

interface BulkActionData {
  comments?: string;
  assignedTo?: string;
}

interface BulkActionsProps {
  selectedCount: number;
  onBulkAction: (action: string, data: BulkActionData) => void;
}

export default function BulkActions({ selectedCount, onBulkAction }: BulkActionsProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState('');
  const [comments, setComments] = useState('');
  const [assignedTo, setAssignedTo] = useState('');

  const handleActionSelect = (action: string) => {
    setSelectedAction(action);
    setIsModalOpen(true);
  };

  const handleConfirm = () => {
    onBulkAction(selectedAction, {
      comments,
      assignedTo: assignedTo || undefined,
    });
    setComments('');
    setAssignedTo('');
    setIsModalOpen(false);
  };

  const getActionConfig = (action: string) => {
    switch (action) {
      case 'approve':
        return {
          title: 'Approve Selected Applications',
          icon: <CheckCircle className='h-5 w-5 text-green-600' />,
          description: `Are you sure you want to approve ${selectedCount} application(s)?`,
          buttonText: 'Approve All',
          buttonClass: 'bg-green-600 hover:bg-green-700',
        };
      case 'reject':
        return {
          title: 'Reject Selected Applications',
          icon: <XCircle className='h-5 w-5 text-red-600' />,
          description: `Are you sure you want to reject ${selectedCount} application(s)?`,
          buttonText: 'Reject All',
          buttonClass: 'bg-red-600 hover:bg-red-700',
        };
      case 'assign':
        return {
          title: 'Assign Selected Applications',
          icon: <Users className='h-5 w-5 text-blue-600' />,
          description: `Assign ${selectedCount} application(s) to a reviewer.`,
          buttonText: 'Assign All',
          buttonClass: 'bg-blue-600 hover:bg-blue-700',
        };
      default:
        return {
          title: 'Bulk Action',
          icon: <AlertCircle className='h-5 w-5 text-gray-600' />,
          description: `Perform action on ${selectedCount} application(s).`,
          buttonText: 'Confirm',
          buttonClass: 'bg-gray-600 hover:bg-gray-700',
        };
    }
  };

  const config = getActionConfig(selectedAction);

  if (selectedCount === 0) {
    return null;
  }

  return (
    <>
      <div className='flex items-center gap-2 p-4 bg-blue-50 border border-blue-200 rounded-lg'>
        <div className='flex items-center gap-2 text-sm text-blue-800'>
          <Users className='h-4 w-4' />
          <span>{selectedCount} application(s) selected</span>
        </div>

        <div className='flex items-center gap-2 ml-auto'>
          <Select onValueChange={handleActionSelect}>
            <SelectTrigger className='w-40 h-8'>
              <SelectValue placeholder='Bulk actions' />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='approve'>Approve</SelectItem>
              <SelectItem value='reject'>Reject</SelectItem>
              <SelectItem value='assign'>Assign</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className='sm:max-w-[500px]'>
          <DialogHeader>
            <DialogTitle className='flex items-center gap-3'>
              {config.icon}
              {config.title}
            </DialogTitle>
          </DialogHeader>

          <div className='space-y-4 py-4'>
            <div className='bg-gray-50 p-4 rounded-lg'>
              <p className='text-sm text-gray-600'>
                <strong>Selected Applications:</strong> {selectedCount}
              </p>
            </div>

            <p className='text-sm text-gray-700'>{config.description}</p>

            {selectedAction === 'assign' && (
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
            )}

            <div className='space-y-2'>
              <Label htmlFor='comments'>
                Comments {selectedAction === 'reject' && <span className='text-red-500'>*</span>}
              </Label>
              <Textarea
                id='comments'
                placeholder={`Add your comments here...${selectedAction === 'reject' ? ' (Required for rejection)' : ''}`}
                value={comments}
                onChange={e => setComments(e.target.value)}
                rows={4}
                className='resize-none'
              />
              {selectedAction === 'reject' && !comments.trim() && (
                <p className='text-sm text-red-500'>Comments are required for rejection</p>
              )}
            </div>
          </div>

          <DialogFooter>
            <Button variant='outline' onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleConfirm}
              disabled={selectedAction === 'reject' && !comments.trim()}
              className={config.buttonClass}
            >
              {config.buttonText}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
