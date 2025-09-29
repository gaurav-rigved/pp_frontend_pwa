import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Calendar, UserPlus2, User } from 'lucide-react';

export function SummaryCard() {
  return (
    <Card className='border-[var(--ef-card)] bg-white'>
      <CardContent className='p-4 sm:p-5'>
        <div className='flex items-start justify-between gap-4'>
          <div className='flex items-center gap-3 sm:gap-4'>
            <Avatar className='size-9 sm:size-10 bg-[#ECF5FF]'>
              <AvatarFallback className='bg-[#ECF5FF] text-white'>
                <User className='size-5 text-[#074A92]' />
              </AvatarFallback>
            </Avatar>
            <div>
              <div className='flex flex-wrap items-center gap-2'>
                <p className='text-base font-semibold text-slate-900'>Arjun Patel</p>
                <Badge className='bg-[var(--ef-card)] text-[var(--ef-primary)]'>Partner</Badge>
              </div>
              <div className='mt-1 flex flex-wrap items-center gap-3 text-xs text-[var(--ef-muted)]'>
                <span className='inline-flex items-center gap-1'>
                  <Calendar className='size-3.5' />
                  <span>Joined date - 9 Mar 2025</span>
                </span>
                <span className='inline-flex items-center gap-1'>
                  <UserPlus2 className='size-3.5 text-slate-500' />
                  <span>
                    Client onboarding referral code:{' '}
                    <span className='font-bold text-slate-700'>EF0001</span>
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
