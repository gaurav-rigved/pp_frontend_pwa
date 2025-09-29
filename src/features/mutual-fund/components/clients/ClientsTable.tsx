import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';

export interface Client {
  id: string;
  name: string;
  createdDate: string;
  mobileNumber: string;
  currentValue: string;
  investedValue: string;
  activeSip: string;
  sipValue: string;
  kycStatus: 'verified' | 'submitted' | 'rejected' | 'pending';
}

interface ClientsTableProps {
  clients: Client[];
  onClientClick?: (client: Client) => void;
}

const kycStatusConfig = {
  verified: { label: 'Verified', className: 'bg-green-100 text-green-800' },
  submitted: { label: 'Submitted', className: 'bg-blue-100 text-blue-800' },
  rejected: { label: 'Rejected', className: 'bg-red-100 text-red-800' },
  pending: { label: 'Pending', className: 'bg-orange-100 text-orange-800' },
};

export default function ClientsTable({ clients, onClientClick }: ClientsTableProps) {
  const navigate = useNavigate();

  const handleClientClick = (client: Client) => {
    navigate(`/mutual-fund/clients/${client.id}`);
    onClientClick?.(client);
  };

  return (
    <div className='space-y-3'>
      {clients.map(client => (
        <div
          key={client.id}
          className='cursor-pointer hover:shadow-md transition-shadow border border-gray-200 rounded-lg bg-white'
          onClick={() => handleClientClick(client)}
        >
          {/* Header with gray background */}
          <div className='bg-gray-50 px-4 py-3 border-b border-gray-200 rounded-t-lg'>
            <div className='flex items-center justify-between'>
              <h3 className='font-semibold text-gray-900'>{client.name}</h3>
            </div>
          </div>

          {/* Content area */}
          <div className='p-4'>
            <div className='grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7'>
              <div>
                <p className='text-xs text-gray-500'>Created date</p>
                <p className='text-sm font-medium text-gray-900'>{client.createdDate}</p>
              </div>

              <div>
                <p className='text-xs text-gray-500'>Mobile number</p>
                <p className='text-sm font-medium text-gray-900'>{client.mobileNumber}</p>
              </div>

              <div>
                <p className='text-xs text-gray-500'>Current value</p>
                <p className='text-sm font-medium text-gray-900'>{client.currentValue}</p>
              </div>

              <div>
                <p className='text-xs text-gray-500'>Invested value</p>
                <p className='text-sm font-medium text-gray-900'>{client.investedValue}</p>
              </div>

              <div>
                <p className='text-xs text-gray-500'>Active SIP</p>
                <p className='text-sm font-medium text-gray-900'>{client.activeSip}</p>
              </div>

              <div>
                <p className='text-xs text-gray-500'>SIP value</p>
                <p className='text-sm font-medium text-gray-900'>{client.sipValue}</p>
              </div>

              <div>
                <p className='text-xs text-gray-500'>KYC status</p>
                <Badge className={`text-xs ${kycStatusConfig[client.kycStatus].className}`}>
                  {kycStatusConfig[client.kycStatus].label}
                </Badge>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
