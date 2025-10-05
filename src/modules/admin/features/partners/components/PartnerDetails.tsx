import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface PartnerData {
  dob: string;
  gender: string;
  address: string;
  pincode: string;
  gstin: string;
  businessName: string;
}

interface PartnerDetailsProps {
  partner: PartnerData;
}

export default function PartnerDetails({ partner }: PartnerDetailsProps) {
  return (
    <Card className='bg-white rounded-[8px] shadow-sm border border-gray-100'>
      <CardContent className='p-4'>
        {/* Section header */}
        <div className='flex items-center justify-between mb-4'>
          <h3 className='text-lg font-semibold text-[#131727]'>Additional partner details</h3>
          <Button variant='outline' size='sm' className='w-7 h-7 p-0'>
            <div className='w-4 h-4 border-2 border-[#2f52eb] border-t-transparent border-r-transparent -rotate-90'></div>
          </Button>
        </div>

        {/* Tab navigation */}
        <div className='flex gap-2 mb-6'>
          <Button className='bg-[#eaeefd] text-[#2f52eb] border-[#2f52eb] hover:bg-[#eaeefd]'>
            Basic details
          </Button>
          <Button variant='outline' className='border-gray-200 text-[#9ea0a6] hover:bg-gray-50'>
            ARN details
          </Button>
          <Button variant='outline' className='border-gray-200 text-[#9ea0a6] hover:bg-gray-50'>
            Bank details
          </Button>
          <Button variant='outline' className='border-gray-200 text-[#9ea0a6] hover:bg-gray-50'>
            Nominee details
          </Button>
          <Button variant='outline' className='border-gray-200 text-[#9ea0a6] hover:bg-gray-50'>
            Products
          </Button>
          <Button variant='outline' className='border-gray-200 text-[#9ea0a6] hover:bg-gray-50'>
            Agreements
          </Button>
          <Button variant='outline' className='border-gray-200 text-[#9ea0a6] hover:bg-gray-50'>
            KYC journey
          </Button>
        </div>

        {/* Basic details content */}
        <div className='flex gap-4'>
          <div className='flex-1 space-y-3'>
            {/* DOB and Gender */}
            <div className='flex gap-8'>
              <div className='flex-1'>
                <div className='text-sm font-medium text-[#7c7e84] mb-1'>DOB:</div>
                <div className='text-sm font-semibold text-[#353740]'>{partner.dob}</div>
              </div>
              <div className='flex-1'>
                <div className='text-sm font-medium text-[#7c7e84] mb-1'>Gender:</div>
                <div className='text-sm font-semibold text-[#353740]'>{partner.gender}</div>
              </div>
            </div>

            {/* Address and Pin code */}
            <div className='flex gap-8'>
              <div className='flex-1'>
                <div className='text-sm font-medium text-[#7c7e84] mb-1'>Address:</div>
                <div className='text-sm font-semibold text-[#353740]'>{partner.address}</div>
              </div>
              <div className='flex-1'>
                <div className='text-sm font-medium text-[#7c7e84] mb-1'>Pin code:</div>
                <div className='text-sm font-semibold text-[#353740]'>{partner.pincode}</div>
              </div>
            </div>

            {/* GSTIN and Business name */}
            <div className='flex gap-8'>
              <div className='flex-1'>
                <div className='text-sm font-medium text-[#7c7e84] mb-1'>GSTIN:</div>
                <div className='text-sm font-semibold text-[#353740]'>{partner.gstin}</div>
              </div>
              <div className='flex-1'>
                <div className='text-sm font-medium text-[#7c7e84] mb-1'>Business name:</div>
                <div className='text-sm font-semibold text-[#353740]'>{partner.businessName}</div>
              </div>
            </div>
          </div>

          {/* Edit button */}
          <Button variant='ghost' size='sm' className='w-5 h-5 p-0'>
            <div className='w-4 h-4 border border-[#2f52eb] rounded-sm'>
              <div className='w-1 h-2 border-r border-b border-[#2f52eb] -rotate-45 translate-x-0.5 -translate-y-0.5'></div>
            </div>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
