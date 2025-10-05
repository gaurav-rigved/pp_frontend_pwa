import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Phone, Mail, Calendar, User, ChevronRight, Send, Pencil, Copy } from 'lucide-react';

interface PartnerData {
  partnerName: string;
  mobileNo: string;
  emailId: string;
  joiningDate: string;
  rmName: string;
  type?: string;
}

interface PartnerHeaderProps {
  partner: PartnerData;
}

export default function PartnerHeader({ partner }: PartnerHeaderProps) {
  return (
    <div className='flex w-full max-w-[1131px] justify-between items-start gap-6 p-6 bg-white rounded-lg border border-border'>
      <div className='flex items-start gap-4 flex-1'>
        <div className='flex w-11 h-11 items-center justify-center rounded-full bg-brand-light-blue flex-shrink-0'>
          <User className='w-7 h-7 text-brand-dark-blue' />
        </div>

        <div className='flex flex-col items-start gap-3 flex-1'>
          <div className='flex items-center gap-3 flex-wrap'>
            <h2
              className='text-xl font-bold text-[#131727]'
              style={{
                fontFamily: 'Plus Jakarta Sans, -apple-system, Roboto, Helvetica, sans-serif',
              }}
            >
              {partner.partnerName}
            </h2>

            <Badge
              variant='outline'
              className='px-2.5 py-0.5 rounded-2xl border-[rgba(27,120,219,0.1)] bg-brand-light-blue text-brand-blue text-xs font-normal'
              style={{
                fontFamily: 'Plus Jakarta Sans, -apple-system, Roboto, Helvetica, sans-serif',
              }}
            >
              {partner.type || 'Individual'}
            </Badge>

            <div className='flex items-center gap-0.5'>
              <Button
                variant='link'
                className='h-auto p-0 text-brand-blue font-semibold text-sm hover:no-underline'
                style={{
                  fontFamily: 'Plus Jakarta Sans, -apple-system, Roboto, Helvetica, sans-serif',
                }}
              >
                Lead management
              </Button>
              <ChevronRight className='w-[18px] h-[18px] text-[#2B4BD6]' />
            </div>
          </div>

          <div className='flex flex-col justify-center items-start gap-2 self-stretch'>
            <div className='flex items-center gap-2.5'>
              <Phone className='w-[18px] h-[18px] text-[#9EA0A6]' />
              <span
                className='text-sm text-grey-600'
                style={{
                  fontFamily: 'Plus Jakarta Sans, -apple-system, Roboto, Helvetica, sans-serif',
                }}
              >
                {partner.mobileNo}
              </span>
            </div>

            <div className='flex items-center gap-2.5'>
              <Mail className='w-[18px] h-[18px] text-[#9EA0A6]' />
              <span
                className='text-sm text-grey-600'
                style={{
                  fontFamily: 'Plus Jakarta Sans, -apple-system, Roboto, Helvetica, sans-serif',
                }}
              >
                {partner.emailId}
              </span>
              <Button variant='ghost' size='icon' className='h-5 w-5 p-0 hover:bg-transparent'>
                <Copy className='w-5 h-5 text-brand-blue' />
              </Button>
            </div>

            <div className='flex items-center gap-2 self-stretch'>
              <div className='flex items-center gap-1.5'>
                <Calendar className='w-[18px] h-[18px] text-[#9EA0A6]' />
                <span
                  className='text-sm text-grey-500'
                  style={{
                    fontFamily: 'Plus Jakarta Sans, -apple-system, Roboto, Helvetica, sans-serif',
                  }}
                >
                  Joined date:
                </span>
              </div>
              <span
                className='text-sm text-grey-600'
                style={{
                  fontFamily: 'Plus Jakarta Sans, -apple-system, Roboto, Helvetica, sans-serif',
                }}
              >
                {partner.joiningDate}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className='flex flex-col justify-between items-end gap-3 self-stretch'>
        <Button
          size='icon'
          variant='outline'
          className='w-[37px] h-[37px] border-brand-blue rounded-md'
        >
          <Send className='w-5 h-5 text-brand-blue' />
        </Button>

        <div className='flex flex-col items-end gap-2'>
          <div className='flex items-center gap-1.5'>
            <User className='w-4 h-4 text-[#9EA0A6]' />
            <span
              className='text-sm text-grey-500'
              style={{
                fontFamily: 'Plus Jakarta Sans, -apple-system, Roboto, Helvetica, sans-serif',
              }}
            >
              RM name:
            </span>
          </div>
          <div className='flex items-center gap-0.5'>
            <span
              className='text-sm font-medium text-grey-600'
              style={{
                fontFamily: 'Plus Jakarta Sans, -apple-system, Roboto, Helvetica, sans-serif',
              }}
            >
              {partner.rmName}
            </span>
            <Button variant='ghost' size='icon' className='h-4 w-4 p-0 hover:bg-transparent'>
              <Pencil className='w-4 h-4 text-brand-blue' />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
