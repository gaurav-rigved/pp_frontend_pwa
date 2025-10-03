import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, Calendar, Phone, Mail, Copy } from 'lucide-react';

interface ClientDetailsCardProps {
  client: {
    id: string;
    name: string;
    status: string;
    joinedDate: string;
    phone: string;
    email: string;
  };
  onCompleteKyc: () => void;
  onCopyEmail: () => void;
}

export default function ClientDetailsCard({
  client,
  onCompleteKyc,
  onCopyEmail,
}: ClientDetailsCardProps) {
  return (
    <Card className='bg-white border border-gray-200 rounded-lg shadow-sm'>
      <CardContent className='p-3 sm:p-4'>
        {/* Mobile Layout */}
        <div className='block sm:hidden space-y-4'>
          {/* Header with icon and name */}
          <div className='flex items-center gap-3'>
            <div className='flex h-10 w-10 items-center justify-center rounded-full bg-blue-100'>
              <User className='h-5 w-5 text-blue-600' />
            </div>
            <div className='flex-1'>
              <h1 className='text-lg font-semibold text-gray-900'>{client.name}</h1>
              <div className='flex items-center gap-2 mt-1'>
                <Badge
                  variant='secondary'
                  className={`px-2 py-0.5 text-[10px] rounded-md ${
                    client.status === 'verified'
                      ? 'bg-green-50 text-green-700 border border-green-200'
                      : client.status === 'active'
                        ? 'bg-green-50 text-green-700 border border-green-200'
                        : 'bg-orange-50 text-orange-700 border border-orange-200'
                  }`}
                >
                  {client.status}
                </Badge>
                <div className='flex items-center gap-1 text-xs text-gray-600'>
                  <Calendar className='h-3 w-3' />
                  <span>Joined date: {client.joinedDate}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div className='bg-[#FFFCF0] rounded-md p-3'>
            <h3 className='text-sm font-medium text-gray-900 mb-2'>Contact details</h3>

            <div className='space-y-2'>
              <div className='flex items-center gap-2'>
                <Phone className='h-3 w-3 text-gray-500' />
                <span className='text-xs text-gray-700'>{client.phone}</span>
              </div>

              <div className='flex items-center gap-2'>
                <Mail className='h-3 w-3 text-gray-500' />
                <span className='text-xs text-gray-700 flex-1 truncate'>{client.email}</span>
                <Button
                  variant='ghost'
                  size='sm'
                  onClick={onCopyEmail}
                  className='h-5 w-5 p-0 hover:bg-blue-50 text-blue-600 flex-shrink-0'
                >
                  <Copy className='h-2.5 w-2.5' />
                </Button>
              </div>
            </div>
          </div>

          {/* Button */}
          <div className='w-full'>
            <Button
              onClick={onCompleteKyc}
              className='w-full bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 text-sm'
            >
              Create a proposal
            </Button>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className='hidden sm:block'>
          <div className='flex items-start justify-between'>
            <div className='flex-1'>
              <div className='flex items-center gap-3 mb-3'>
                <div className='flex h-8 w-8 items-center justify-center rounded-full bg-blue-100'>
                  <User className='h-4 w-4 text-blue-600' />
                </div>
                <div>
                  <h1 className='text-xl font-semibold text-gray-900 mb-1'>{client.name}</h1>
                  <div className='flex items-center gap-3'>
                    <Badge
                      variant='secondary'
                      className={`px-2 py-0.5 text-[10px] rounded-md ${
                        client.status === 'verified'
                          ? 'bg-green-50 text-green-700 border border-green-200'
                          : client.status === 'active'
                            ? 'bg-green-50 text-green-700 border border-green-200'
                            : 'bg-orange-50 text-orange-700 border border-orange-200'
                      }`}
                    >
                      {client.status}
                    </Badge>
                    <div className='flex items-center gap-1 text-xs text-gray-600'>
                      <Calendar className='h-3 w-3' />
                      <span>Joined date: {client.joinedDate}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Details */}
              <div className='bg-[#FFFCF0] rounded-md p-2'>
                <h3 className='text-sm font-medium text-gray-900 mb-2'>Contact details</h3>

                <div className='flex items-center gap-6'>
                  <div className='flex items-center gap-2'>
                    <Phone className='h-3 w-3 text-gray-500' />
                    <span className='text-xs text-gray-700'>{client.phone}</span>
                  </div>

                  <div className='flex items-center gap-2'>
                    <Mail className='h-3 w-3 text-gray-500' />
                    <span className='text-xs text-gray-700'>{client.email}</span>
                    <Button
                      variant='ghost'
                      size='sm'
                      onClick={onCopyEmail}
                      className='h-5 w-5 p-0 hover:bg-blue-50 text-blue-600'
                    >
                      <Copy className='h-2.5 w-2.5' />
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            <Button
              onClick={onCompleteKyc}
              className='bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 text-sm'
            >
              Create a proposal
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
