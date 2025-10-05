import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, ChevronDown, ChevronLeft, ChevronRight, MoreVertical } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

// Mock data for partners matching Figma design
const mockPartners = [
  {
    id: 1,
    rmName: 'Sanjeev Shah',
    partnerName: 'Ashish Saraf',
    joiningDate: '24 Aug 2025',
    mobileNo: '9987563423',
    emailId: 'sanjeevshah@gmail.com',
    city: 'Mumbai',
    mfStatus: 'Verified',
    loanStatus: 'Verified',
  },
  {
    id: 2,
    rmName: 'Shloka Mehta',
    partnerName: 'Ashish Saraf',
    joiningDate: '22 Aug 2025',
    mobileNo: '8982345672',
    emailId: 'shlokamehta@gmail.com',
    city: 'Mumbai',
    mfStatus: 'KYC rejected',
    loanStatus: 'Verified',
  },
  {
    id: 3,
    rmName: 'Sahil Gupta',
    partnerName: 'Ashish Saraf',
    joiningDate: '22 Aug 2025',
    mobileNo: '8498234231',
    emailId: 'sahilgupta12@gmail.com',
    city: 'Delhi',
    mfStatus: 'Verified',
    loanStatus: 'Verified',
  },
  {
    id: 4,
    rmName: 'Roshan Brar',
    partnerName: 'EduFund',
    joiningDate: '20 Aug 2025',
    mobileNo: '8898234567',
    emailId: 'roshanbrar34@gmail.com',
    city: 'Delhi',
    mfStatus: 'Verified',
    loanStatus: 'Verified',
  },
  {
    id: 5,
    rmName: 'Saniya Goel',
    partnerName: 'EduFund',
    joiningDate: '20 Aug 2025',
    mobileNo: '9987563423',
    emailId: 'saniyagoel@gmail.com',
    city: 'Ahmedabad',
    mfStatus: 'Verified',
    loanStatus: 'Verified',
  },
  {
    id: 6,
    rmName: 'Karan Patel',
    partnerName: 'Ashish Saraf',
    joiningDate: '20 Aug 2025',
    mobileNo: '8898234567',
    emailId: 'karanpatel34@gmail.com',
    city: 'Pune',
    mfStatus: 'Verified',
    loanStatus: 'Verified',
  },
  {
    id: 7,
    rmName: 'Raj Malhotra',
    partnerName: 'Ashish Saraf',
    joiningDate: '18 Aug 2025',
    mobileNo: '8498234231',
    emailId: 'rajmalhotra@gmail.com',
    city: 'Pune',
    mfStatus: 'Verified',
    loanStatus: 'Verified',
  },
  {
    id: 8,
    rmName: 'Rahul Shinde',
    partnerName: 'Ashish Saraf',
    joiningDate: '02 Aug 2025',
    mobileNo: '8982345670',
    emailId: 'rahulshinde@gmail.com',
    city: 'Nagpur',
    mfStatus: 'Verified',
    loanStatus: 'Verified',
  },
];

export default function PartnersListing() {
  const navigate = useNavigate();

  const handlePartnerClick = (partnerId: number) => {
    navigate(`/admin/partners/${partnerId}`);
  };

  return (
    <div className='min-h-screen bg-[#f9faff]'>
      {/* Header */}
      <div className='mb-6'>
        <h1 className='text-base text-gray-800 leading-6 font-semibold'>Partners listing</h1>
      </div>

      {/* Main Content Card */}
      <Card className='bg-white rounded-[8px] shadow-sm border border-gray-100'>
        <CardContent className='p-4'>
          {/* Filters and Search */}
          <div className='flex items-center justify-between mb-4'>
            <div className='flex gap-2 items-center'>
              {/* Search Input */}
              <div className='w-[280px]'>
                <div className='border border-[#edeef0] rounded-[6px] flex gap-2 items-center px-3 py-2.5 h-[41px]'>
                  <Search className='h-4 w-4 text-[#9ea0a6]' />
                  <Input
                    placeholder='Search'
                    className='border-0 p-0 text-sm text-[#9ea0a6] placeholder:text-[#9ea0a6] focus-visible:ring-0 focus-visible:ring-offset-0 h-auto'
                  />
                </div>
              </div>

              {/* MF Status Dropdown */}
              <div className='w-[169px]'>
                <Select>
                  <SelectTrigger className='border border-[#edeef0] rounded-[6px] px-3 py-2.5 h-[41px]'>
                    <SelectValue placeholder='MF status' />
                    <ChevronDown className='h-4 w-4 text-[#9ea0a6]' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='verified'>Verified</SelectItem>
                    <SelectItem value='kyc-rejected'>KYC rejected</SelectItem>
                    <SelectItem value='pending'>Pending</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Loan Status Dropdown */}
              <div className='w-[169px]'>
                <Select>
                  <SelectTrigger className='border border-[#edeef0] rounded-[6px] px-3 py-2.5 h-[41px]'>
                    <SelectValue placeholder='Loan status' />
                    <ChevronDown className='h-4 w-4 text-[#9ea0a6]' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='verified'>Verified</SelectItem>
                    <SelectItem value='pending'>Pending</SelectItem>
                    <SelectItem value='rejected'>Rejected</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Select RM Dropdown */}
              <div className='w-[169px]'>
                <Select>
                  <SelectTrigger className='border border-[#edeef0] rounded-[6px] px-3 py-2.5 h-[41px]'>
                    <SelectValue placeholder='Select RM' />
                    <ChevronDown className='h-4 w-4 text-[#9ea0a6]' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='sanjeev'>Sanjeev Shah</SelectItem>
                    <SelectItem value='shloka'>Shloka Mehta</SelectItem>
                    <SelectItem value='sahil'>Sahil Gupta</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Select City Dropdown */}
              <div className='w-[146px]'>
                <Select>
                  <SelectTrigger className='border border-[#edeef0] rounded-[6px] px-3 py-2.5 h-[41px]'>
                    <SelectValue placeholder='Select city' />
                    <ChevronDown className='h-4 w-4 text-[#9ea0a6]' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='mumbai'>Mumbai</SelectItem>
                    <SelectItem value='delhi'>Delhi</SelectItem>
                    <SelectItem value='bangalore'>Bangalore</SelectItem>
                    <SelectItem value='chennai'>Chennai</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Download Button */}
            <div className='flex gap-2 items-center'>
              <Button
                variant='outline'
                size='sm'
                className='bg-[#edeef0] border-[#edeef0] hover:bg-[#d1d5db] rounded-[6px] p-1 h-9 w-9'
              >
                <svg
                  width='20'
                  height='20'
                  viewBox='0 0 20 20'
                  fill='none'
                  xmlns='http://www.w3.org/2000/svg'
                >
                  <path
                    d='M14.1667 14.1663H14.175M14.5 11.6663H15C15.7766 11.6663 16.1649 11.6663 16.4711 11.7932C16.8795 11.9624 17.204 12.2868 17.3731 12.6952C17.5 13.0015 17.5 13.3898 17.5 14.1663C17.5 14.9429 17.5 15.3312 17.3731 15.6375C17.204 16.0459 16.8795 16.3703 16.4711 16.5395C16.1649 16.6663 15.7766 16.6663 15 16.6663H5C4.22343 16.6663 3.83515 16.6663 3.52886 16.5395C3.12048 16.3703 2.79602 16.0459 2.62687 15.6375C2.5 15.3312 2.5 14.9429 2.5 14.1663C2.5 13.3898 2.5 13.0015 2.62687 12.6952C2.79602 12.2868 3.12048 11.9624 3.52886 11.7932C3.83515 11.6663 4.22343 11.6663 5 11.6663H5.5M10 12.4997V3.33301M10 12.4997L7.5 9.99967M10 12.4997L12.5 9.99967'
                    stroke='#2F52EB'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </Button>
            </div>
          </div>

          {/* Partners Table */}
          <div className='border border-gray-200 rounded-[8px] overflow-hidden'>
            <Table>
              <TableHeader>
                <TableRow className='bg-[#f3f6f9] border-b border-gray-200'>
                  <TableHead className='text-sm font-medium text-[#353740] px-5 py-3'>
                    RM name
                  </TableHead>
                  <TableHead className='text-sm font-medium text-[#353740] px-5 py-3'>
                    Partner name
                  </TableHead>
                  <TableHead className='text-sm font-medium text-[#353740] px-5 py-3'>
                    Joining date
                  </TableHead>
                  <TableHead className='text-sm font-medium text-[#353740] px-5 py-3'>
                    Mobile no.
                  </TableHead>
                  <TableHead className='text-sm font-medium text-[#353740] px-5 py-3'>
                    Email ID
                  </TableHead>
                  <TableHead className='text-sm font-medium text-[#353740] px-5 py-3'>
                    City
                  </TableHead>
                  <TableHead className='text-sm font-medium text-[#353740] px-5 py-3'>
                    MF status
                  </TableHead>
                  <TableHead className='text-sm font-medium text-[#353740] px-5 py-3'>
                    Loan status
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockPartners.map((partner, index) => (
                  <TableRow
                    key={partner.id}
                    className={`border-b border-gray-200 ${
                      index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                    }`}
                  >
                    <TableCell className='px-5 py-4 text-sm font-medium text-[#7c7e84]'>
                      {partner.rmName}
                    </TableCell>
                    <TableCell className='px-5 py-4'>
                      <button
                        onClick={() => handlePartnerClick(partner.id)}
                        className='text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline cursor-pointer'
                      >
                        {partner.partnerName}
                      </button>
                    </TableCell>
                    <TableCell className='px-5 py-4 text-sm font-medium text-[#7c7e84]'>
                      {partner.joiningDate}
                    </TableCell>
                    <TableCell className='px-5 py-4 text-sm font-medium text-[#7c7e84]'>
                      {partner.mobileNo}
                    </TableCell>
                    <TableCell className='px-5 py-4 text-sm font-medium text-[#7c7e84]'>
                      {partner.emailId}
                    </TableCell>
                    <TableCell className='px-5 py-4 text-sm font-medium text-[#7c7e84]'>
                      {partner.city}
                    </TableCell>
                    <TableCell className='px-5 py-4 text-sm font-medium text-[#7c7e84]'>
                      {partner.mfStatus}
                    </TableCell>
                    <TableCell className='px-5 py-4 text-sm font-medium text-[#7c7e84]'>
                      {partner.loanStatus}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          <div className='flex items-center justify-end p-5'>
            <div className='flex gap-3 items-center'>
              {/* Previous Button */}
              <Button
                variant='outline'
                size='sm'
                className='border border-[#edeef0] rounded-l-[6px] rounded-r-none px-3 py-2 h-9'
              >
                <ChevronLeft className='h-4 w-4 text-[#9ea0a6]' />
              </Button>

              {/* Page Numbers */}
              <Button
                variant='outline'
                size='sm'
                className='border border-[#edeef0] rounded-none px-3 py-2 h-9 w-9 text-xs font-medium text-[#9ea0a6]'
              >
                1
              </Button>
              <Button
                variant='outline'
                size='sm'
                className='border border-[#edeef0] rounded-none px-3 py-2 h-9 w-9 text-xs font-medium text-[#9ea0a6]'
              >
                2
              </Button>
              <Button
                variant='outline'
                size='sm'
                className='bg-[#f9faff] border border-[#edeef0] rounded-none px-3 py-2 h-9 w-9 text-xs font-semibold text-[#353740]'
              >
                3
              </Button>
              <Button
                variant='outline'
                size='sm'
                className='border border-[#edeef0] rounded-none px-3 py-2 h-9 w-9 text-xs font-medium text-[#9ea0a6]'
              >
                4
              </Button>
              <Button
                variant='outline'
                size='sm'
                className='border border-[#edeef0] rounded-none px-3 py-2 h-9 w-9 text-xs font-medium text-[#9ea0a6]'
              >
                5
              </Button>
              <Button
                variant='outline'
                size='sm'
                className='border border-[#edeef0] rounded-none px-3 py-2 h-9 w-9 text-xs font-medium text-[#9ea0a6]'
              >
                6
              </Button>
              <Button
                variant='outline'
                size='sm'
                className='border border-[#edeef0] rounded-none px-3 py-2 h-9 w-9 text-xs font-medium text-[#9ea0a6]'
              >
                7
              </Button>
              <Button
                variant='outline'
                size='sm'
                className='border border-[#edeef0] rounded-none px-3 py-2 h-9 w-9 text-xs font-medium text-[#9ea0a6]'
              >
                8
              </Button>
              <Button
                variant='outline'
                size='sm'
                className='border border-[#edeef0] rounded-none px-3 py-2 h-9 w-9 text-xs font-medium text-[#9ea0a6]'
              >
                <MoreVertical className='h-4 w-4 text-[#9ea0a6]' />
              </Button>
              <Button
                variant='outline'
                size='sm'
                className='border border-[#edeef0] rounded-none px-3 py-2 h-9 w-9 text-xs font-medium text-[#9ea0a6]'
              >
                99
              </Button>

              {/* Next Button */}
              <Button
                variant='outline'
                size='sm'
                className='border border-[#edeef0] rounded-r-[6px] rounded-l-none px-3 py-2 h-9'
              >
                <ChevronRight className='h-4 w-4 text-[#9ea0a6]' />
              </Button>

              {/* Per Page Selector */}
              <div className='ml-3'>
                <Select>
                  <SelectTrigger className='bg-white border border-gray-200 rounded-[6px] px-3 py-2 h-9 w-auto'>
                    <SelectValue placeholder='05 per page' />
                    <ChevronDown className='h-4 w-4 text-[#353740]' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='5'>05 per page</SelectItem>
                    <SelectItem value='10'>10 per page</SelectItem>
                    <SelectItem value='20'>20 per page</SelectItem>
                    <SelectItem value='50'>50 per page</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
