import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';

// Import smaller components
import { PartnerHeader, PartnerDetails, InvestmentOverview, HoldingsTable } from '../components';

// Mock partner data - exactly matching Figma design
const mockPartnerData = {
  id: 1,
  partnerName: 'Partner Name',
  mobileNo: '9987563423',
  emailId: 'test_arjun.patel@mpower.com',
  joiningDate: '9 Mar 2025',
  rmName: 'Shloka Mehta',
  // Basic details
  dob: '04 Aug 1999',
  gender: 'Male',
  address: 'Baner, Pune, Maharashtra',
  pincode: '400091',
  gstin: '27ABCDE1234F1Z5',
  businessName: 'Artha Finance',
  // Investment overview
  currentValue: 1050067,
  investedValue: 1100000,
  totalClients: 1234,
  activeSIPs: 10,
  sipValue: 800000,
  // Holdings data
  holdings: [
    {
      name: 'Nippon India AMC',
      percentage: '12.34%',
      currentValue: 112500,
      equity: 112500,
      equityPercent: '12.34%',
      nonEquity: 112500,
      nonEquityPercent: '12.34%',
      sipValue: 12500,
      sipCount: 20,
    },
    {
      name: 'Quant AMC',
      percentage: '12.34%',
      currentValue: 112500,
      equity: 112500,
      equityPercent: '12.34%',
      nonEquity: 112500,
      nonEquityPercent: '12.34%',
      sipValue: 12500,
      sipCount: 20,
    },
    {
      name: 'Motilal Oswal AMC',
      percentage: '12.34%',
      currentValue: 112500,
      equity: 112500,
      equityPercent: '12.34%',
      nonEquity: 112500,
      nonEquityPercent: '12.34%',
      sipValue: 12500,
      sipCount: 20,
    },
    {
      name: 'HDFC AMC',
      percentage: '12.34%',
      currentValue: 112500,
      equity: 112500,
      equityPercent: '12.34%',
      nonEquity: 112500,
      nonEquityPercent: '12.34%',
      sipValue: 12500,
      sipCount: 20,
    },
    {
      name: 'DSP Mutual Fund',
      percentage: '12.34%',
      currentValue: 112500,
      equity: 112500,
      equityPercent: '12.34%',
      nonEquity: 112500,
      nonEquityPercent: '12.34%',
      sipValue: 12500,
      sipCount: 20,
    },
  ],
};

export default function IndividualPartnerDetail() {
  const navigate = useNavigate();
  const { id } = useParams();

  // In a real app, you would fetch partner data based on the ID
  const partner = mockPartnerData;

  // Use the id parameter (for future API integration)
  console.log('Partner ID:', id);

  return (
    <div className='min-h-screen bg-[#f9faff]'>
      {/* Header */}
      <div className='mb-6'>
        <div className='flex items-center gap-4 mb-4'>
          <Button
            variant='outline'
            size='sm'
            onClick={() => navigate('/admin/partners')}
            className='flex items-center gap-2 border border-gray-200'
          >
            <ArrowLeft className='h-4 w-4' />
            Back to Partners
          </Button>
          <h1 className='text-xl font-semibold text-gray-800'>Partner Details</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className='space-y-6'>
        {/* Partner Header */}
        <PartnerHeader partner={partner} />

        {/* Additional Partner Details */}
        <PartnerDetails partner={partner} />

        {/* Investment Overview */}
        <InvestmentOverview investment={partner} />

        {/* Holdings Table */}
        <HoldingsTable holdings={partner.holdings} />
      </div>
    </div>
  );
}
