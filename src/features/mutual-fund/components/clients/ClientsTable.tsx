import CommonList, { type CommonListItem } from '@/components/CommonList';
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
  verified: { label: 'Verified', badgeVariant: 'success' as const },
  submitted: { label: 'Submitted', badgeVariant: 'secondary' as const },
  rejected: { label: 'Rejected', badgeVariant: 'destructive' as const },
  pending: { label: 'Pending', badgeVariant: 'warning' as const },
};

export default function ClientsTable({ clients, onClientClick }: ClientsTableProps) {
  const navigate = useNavigate();

  const handleClientClick = (client: Client) => {
    navigate(`/mutual-fund/clients/${client.id}`);
    onClientClick?.(client);
  };

  const items: CommonListItem[] = clients.map(client => ({
    id: client.id,
    title: client.name,
    fields: [
      { label: 'Created date', value: client.createdDate },
      { label: 'Mobile number', value: client.mobileNumber },
      { label: 'Current value', value: client.currentValue },
      { label: 'Invested value', value: client.investedValue },
      { label: 'Active SIP', value: client.activeSip },
      { label: 'SIP value', value: client.sipValue },
      {
        label: 'KYC status',
        value: kycStatusConfig[client.kycStatus].label,
        badgeVariant: kycStatusConfig[client.kycStatus].badgeVariant,
      },
    ],
  }));

  return (
    <CommonList
      items={items}
      onItemClick={itm => handleClientClick(clients.find(c => c.id === itm.id)!)}
    />
  );
}
