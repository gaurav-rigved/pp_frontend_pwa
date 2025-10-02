import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface ClientsHeaderProps {
  onAddClient: () => void;
  onCreateProposal: () => void;
}

export default function ClientsHeader({ onAddClient, onCreateProposal }: ClientsHeaderProps) {
  return (
    <Card className='bg-white border-gray-200 rounded-md'>
      <CardContent className='p-3'>
        <div className='flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between'>
          <h1 className='text-2xl font-semibold text-slate-900'>Clients</h1>

          <div className='flex gap-2'>
            <Button
              variant='outline'
              size='sm'
              onClick={onAddClient}
              className='bg-white border-blue-600 text-blue-600 hover:bg-blue-50'
            >
              Add client
            </Button>

            <Button
              size='sm'
              onClick={onCreateProposal}
              className='bg-blue-600 text-white hover:bg-blue-700'
            >
              Create a proposal
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
