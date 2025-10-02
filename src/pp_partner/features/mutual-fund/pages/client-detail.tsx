import { useParams } from 'react-router-dom';
import { useState } from 'react';
import ClientDetailsCard from '../components/client-detail/ClientDetailsCard';
import InvestmentOverview from '../components/client-detail/InvestmentOverview';
import AdditionalDetails from '../components/client-detail/AdditionalDetails';
import HoldingsPage from '../components/holdings/HoldingsPage';

// Sample client data - replace with actual API call
const sampleClientData = {
  id: '1',
  name: 'Arjun Patel',
  status: 'verified',
  joinedDate: '9 Mar 2025',
  phone: '9987563423',
  email: 'test_kaushikkumar.sarkar@mpower.com',
  currentValue: '₹10,50,067',
  investedValue: '₹11,00,000',
  activeSips: '10',
  sipValue: '₹8,00,000',
  xirr: '00%',
  absoluteReturns: '00%',
};

export default function ClientDetailPage() {
  const { clientId } = useParams<{ clientId: string }>();
  const [isAdditionalDetailsExpanded, setIsAdditionalDetailsExpanded] = useState(false);

  const handleCompleteKyc = () => {
    console.log('Complete KYC clicked for client:', clientId);
    // Navigate to KYC form
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(sampleClientData.email);
    // Show toast notification
  };

  const toggleAdditionalDetails = () => {
    setIsAdditionalDetailsExpanded(!isAdditionalDetailsExpanded);
  };

  return (
    <div className='min-h-screen bg-white'>
      <div className='mx-auto w-full max-w-screen-2xl p-4 sm:p-6'>
        <div className='space-y-6'>
          {/* Client Details Card */}
          <ClientDetailsCard
            client={{
              id: sampleClientData.id,
              name: sampleClientData.name,
              status: sampleClientData.status,
              joinedDate: sampleClientData.joinedDate,
              phone: sampleClientData.phone,
              email: sampleClientData.email,
            }}
            onCompleteKyc={handleCompleteKyc}
            onCopyEmail={handleCopyEmail}
          />

          {/* Additional Client Details Section */}
          <AdditionalDetails
            isExpanded={isAdditionalDetailsExpanded}
            onToggle={toggleAdditionalDetails}
          />

          {/* Investment Overview */}
          <InvestmentOverview
            metrics={{
              currentValue: sampleClientData.currentValue,
              investedValue: sampleClientData.investedValue,
              activeSips: sampleClientData.activeSips,
              sipValue: sampleClientData.sipValue,
              xirr: sampleClientData.xirr,
              absoluteReturns: sampleClientData.absoluteReturns,
            }}
          />

          {/* Holdings Section with Tabs */}
          <div className='space-y-4'>
            <HoldingsPage />
          </div>
        </div>
      </div>
    </div>
  );
}
