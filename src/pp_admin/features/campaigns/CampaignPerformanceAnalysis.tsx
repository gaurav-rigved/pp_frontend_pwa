import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ChevronDown } from 'lucide-react';

// TypeScript interfaces for campaign data
interface CampaignData {
  campaignName: string;
  newLead: number;
  mqlAbroad: number;
  sqlQualified: number;
  docUpload: number;
  login: number;
  sanction: number;
  pfPaid: number;
  disburse: number;
}

// Mock data matching the Figma design
const campaignData: CampaignData[] = [
  {
    campaignName: 'Loans_North_Non_collateral_April',
    newLead: 12,
    mqlAbroad: 3,
    sqlQualified: 0,
    docUpload: 4,
    login: 2,
    sanction: 0,
    pfPaid: 0,
    disburse: 0,
  },
  {
    campaignName: 'Loans_Search_West_28th_Jan_25',
    newLead: 25,
    mqlAbroad: 13,
    sqlQualified: 8,
    docUpload: 4,
    login: 10,
    sanction: 0,
    pfPaid: 0,
    disburse: 0,
  },
  {
    campaignName: 'Loans_Search_UK_India_Jan_25',
    newLead: 10,
    mqlAbroad: 2,
    sqlQualified: 8,
    docUpload: 10,
    login: 2,
    sanction: 0,
    pfPaid: 0,
    disburse: 0,
  },
  {
    campaignName: 'RI_Loans_Universities_march_25',
    newLead: 5,
    mqlAbroad: 2,
    sqlQualified: 10,
    docUpload: 4,
    login: 2,
    sanction: 0,
    pfPaid: 0,
    disburse: 0,
  },
];

export default function CampaignPerformanceAnalysis() {
  return (
    <div className='bg-white rounded-lg p-4 shadow-sm border border-gray-100'>
      {/* Header Section */}
      <div className='flex items-center justify-between mb-3'>
        <h2 className='text-base font-semibold text-gray-800 leading-6'>
          Campaign performance analysis
        </h2>
        <div className='flex gap-2'>
          <Select>
            <SelectTrigger className='w-[260px] h-[41px] border border-gray-200 rounded-md bg-white px-3 py-2.5'>
              <SelectValue placeholder='Select source' />
              <ChevronDown className='h-4 w-4 text-gray-500 ml-auto' />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='all'>All Sources</SelectItem>
              <SelectItem value='partners'>Partners</SelectItem>
              <SelectItem value='direct'>Direct</SelectItem>
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger className='w-[260px] h-[41px] border border-gray-200 rounded-md bg-white px-3 py-2.5'>
              <SelectValue placeholder='Select campaign' />
              <ChevronDown className='h-4 w-4 text-gray-500 ml-auto' />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='all'>All Campaigns</SelectItem>
              <SelectItem value='north'>North Campaign</SelectItem>
              <SelectItem value='west'>West Campaign</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Table Section */}
      <div className='bg-white rounded-lg border border-gray-200 overflow-hidden'>
        <div className='overflow-x-auto'>
          <table className='w-full border-collapse'>
            {/* Table Header */}
            <thead>
              <tr className='bg-gray-50'>
                <th className='text-left py-3 px-5 text-sm font-medium text-gray-700 border-b border-gray-200 border-r border-gray-200'>
                  Campaign name
                </th>
                <th className='text-center py-3 px-5 text-sm font-medium text-gray-700 border-b border-gray-200 border-r border-gray-200'>
                  New lead
                </th>
                <th className='text-center py-3 px-5 text-sm font-medium text-gray-700 border-b border-gray-200 border-r border-gray-200'>
                  MQL abroad
                </th>
                <th className='text-center py-3 px-5 text-sm font-medium text-gray-700 border-b border-gray-200 border-r border-gray-200'>
                  SQL qualified
                </th>
                <th className='text-center py-3 px-5 text-sm font-medium text-gray-700 border-b border-gray-200 border-r border-gray-200'>
                  Document upload
                </th>
                <th className='text-center py-3 px-5 text-sm font-medium text-gray-700 border-b border-gray-200 border-r border-gray-200'>
                  Login
                </th>
                <th className='text-center py-3 px-5 text-sm font-medium text-gray-700 border-b border-gray-200 border-r border-gray-200'>
                  Sanction
                </th>
                <th className='text-center py-3 px-5 text-sm font-medium text-gray-700 border-b border-gray-200 border-r border-gray-200'>
                  PF paid
                </th>
                <th className='text-center py-3 px-5 text-sm font-medium text-gray-700 border-b border-gray-200'>
                  Disburse
                </th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody>
              {campaignData.map((campaign, index) => (
                <tr
                  key={index}
                  className={`${
                    index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                  } hover:bg-blue-50 transition-colors`}
                >
                  <td className='py-4 px-5 text-sm font-medium text-gray-500 border-b border-gray-200 border-r border-gray-200'>
                    {campaign.campaignName}
                  </td>
                  <td className='text-center py-4 px-5 text-sm font-medium text-gray-500 border-b border-gray-200 border-r border-gray-200'>
                    {campaign.newLead.toString().padStart(2, '0')}
                  </td>
                  <td className='text-center py-4 px-5 text-sm font-medium text-gray-500 border-b border-gray-200 border-r border-gray-200'>
                    {campaign.mqlAbroad.toString().padStart(2, '0')}
                  </td>
                  <td className='text-center py-4 px-5 text-sm font-medium text-gray-500 border-b border-gray-200 border-r border-gray-200'>
                    {campaign.sqlQualified.toString().padStart(2, '0')}
                  </td>
                  <td className='text-center py-4 px-5 text-sm font-medium text-gray-500 border-b border-gray-200 border-r border-gray-200'>
                    {campaign.docUpload.toString().padStart(2, '0')}
                  </td>
                  <td className='text-center py-4 px-5 text-sm font-medium text-gray-500 border-b border-gray-200 border-r border-gray-200'>
                    {campaign.login.toString().padStart(2, '0')}
                  </td>
                  <td className='text-center py-4 px-5 text-sm font-medium text-gray-500 border-b border-gray-200 border-r border-gray-200'>
                    {campaign.sanction.toString().padStart(2, '0')}
                  </td>
                  <td className='text-center py-4 px-5 text-sm font-medium text-gray-500 border-b border-gray-200 border-r border-gray-200'>
                    {campaign.pfPaid.toString().padStart(2, '0')}
                  </td>
                  <td className='text-center py-4 px-5 text-sm font-medium text-gray-500 border-b border-gray-200'>
                    {campaign.disburse.toString().padStart(2, '0')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
