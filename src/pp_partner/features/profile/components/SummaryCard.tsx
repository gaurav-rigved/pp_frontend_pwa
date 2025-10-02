import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Calendar, UserPlus2 } from 'lucide-react';
import { Partner } from '../types/profile';
import { formatDate, getInitials } from '../utils/formatters';

interface SummaryCardProps {
  partner?: Partner;
  isLoading?: boolean;
}

export function SummaryCard({ partner, isLoading }: SummaryCardProps) {
  if (isLoading) {
    return (
      <Card className='border-[var(--ef-card)] bg-white'>
        <CardContent className='p-4 sm:p-5'>
          <div className='flex items-start justify-between gap-4'>
            <div className='flex items-center gap-3 sm:gap-4'>
              <div className='size-9 sm:size-10 bg-gray-200 rounded-full animate-pulse' />
              <div>
                <div className='h-6 w-32 bg-gray-200 rounded animate-pulse mb-2' />
                <div className='h-4 w-48 bg-gray-200 rounded animate-pulse' />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!partner) {
    return (
      <Card className='border-[var(--ef-card)] bg-white'>
        <CardContent className='p-4 sm:p-5'>
          <div className='text-center py-4'>
            <p className='text-[var(--ef-muted)]'>Profile data not available</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const initials = getInitials(partner.personalDetails.firstName, partner.personalDetails.lastName);
  const joinedDate = formatDate(partner.createdAt);

  return (
    <Card className='border-[var(--ef-card)] bg-white'>
      <CardContent className='p-4 sm:p-5'>
        <div className='flex items-start justify-between gap-4'>
          <div className='flex items-center gap-3 sm:gap-4'>
            <Avatar className='size-9 sm:size-10 bg-[#ECF5FF]'>
              <AvatarFallback className='bg-[#ECF5FF] text-[#074A92]'>{initials}</AvatarFallback>
            </Avatar>
            <div>
              <div className='flex flex-wrap items-center gap-2'>
                <p className='text-base font-semibold text-slate-900'>{partner.fullName}</p>
                <Badge className='bg-[var(--ef-card)] text-[var(--ef-primary)]'>
                  {partner.partnerType}
                </Badge>
              </div>
              <div className='mt-1 flex flex-wrap items-center gap-3 text-xs text-[var(--ef-muted)]'>
                <span className='inline-flex items-center gap-1'>
                  <Calendar className='size-3.5' />
                  <span>Joined date - {joinedDate}</span>
                </span>
                <span className='inline-flex items-center gap-1'>
                  <UserPlus2 className='size-3.5 text-slate-500' />
                  <span>
                    Client onboarding referral code:{' '}
                    <span className='font-bold text-slate-700'>{partner.partnerId}</span>
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
