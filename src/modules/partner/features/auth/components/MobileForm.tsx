import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { type LoginFormData } from '../types/login';
import { Link } from 'react-router-dom';
import { formatMobileWithCountryCode } from '@/utils/phoneUtils';
import { trimAndNormalizeMobile } from '@/utils/inputUtils';

interface MobileFormProps {
  data: LoginFormData;
  setData: React.Dispatch<React.SetStateAction<LoginFormData>>;
  errors: Partial<Record<keyof LoginFormData, string>>;
  apiErrors: {
    requestOtp?: string;
    verifyOtp?: string;
    resendOtp?: string;
  };
  validate: (mode: 'mobile' | 'otp') => boolean;
  requestOtpMutation: {
    mutate: (mobile: string) => void;
    isPending: boolean;
    error: unknown;
  };
  requestOtp: (mobile: string) => void;
}

export default function MobileForm({
  data,
  setData,
  errors,
  apiErrors,
  validate,
  requestOtpMutation,
  requestOtp,
}: MobileFormProps) {
  const showMobileError = !!errors.mobile || !!apiErrors.requestOtp;
  const isMobileValid = data.mobile.length === 10;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Send mobile number with +91 prefix to backend
    const mobileWithCountryCode = formatMobileWithCountryCode(data.mobile);
    requestOtp(mobileWithCountryCode);
  };

  return (
    <form onSubmit={onSubmit} className='space-y-3'>
      <div className='space-y-2'>
        <Label htmlFor='mobile' className='text-xs'>
          Mobile number <span className='text-destructive'>*</span>
        </Label>
        <div
          className={cn(
            'flex items-center h-10 rounded-md px-3 border bg-white',
            showMobileError ? 'border-red-500' : 'border-gray-200'
          )}
        >
          <span className='select-none text-sm font-medium text-gray-600 pr-3' aria-hidden>
            +91
          </span>
          <div className='w-px h-6 bg-gray-300 mr-3'></div>
          <Input
            id='mobile'
            type='tel'
            inputMode='numeric'
            maxLength={10}
            placeholder='Enter mobile number'
            value={data.mobile}
            onChange={e => {
              const normalizedMobile = trimAndNormalizeMobile(e.target.value);
              setData(p => ({ ...p, mobile: normalizedMobile }));
            }}
            onPaste={e => {
              e.preventDefault();
              const pastedText = e.clipboardData.getData('text');
              const normalizedMobile = trimAndNormalizeMobile(pastedText);
              setData(p => ({ ...p, mobile: normalizedMobile }));
            }}
            onBlur={() => validate('mobile')}
            aria-invalid={showMobileError}
            aria-describedby={errors.mobile ? 'mobile-error' : 'mobile-help'}
            className='flex-1 h-full border-0 bg-transparent rounded-none focus-visible:outline-none focus-visible:ring-0 focus-visible:border-0 text-sm placeholder:text-gray-400'
            required
            autoComplete='tel-national'
            disabled={requestOtpMutation.isPending}
          />
        </div>
        <p
          id='mobile-help'
          className={`text-[11px] pb-2 ${requestOtpMutation.error ? 'text-destructive' : 'text-muted-foreground'}`}
        >
          {(requestOtpMutation.error as { message?: string })?.message || ''}
        </p>
        {errors.mobile && (
          <p id='mobile-error' className='text-xs text-destructive'>
            {errors.mobile}
          </p>
        )}
      </div>

      <Button
        type='submit'
        className={`w-full mt-2 h-12 text-[13px] ${
          !isMobileValid && !requestOtpMutation.isPending
            ? 'bg-[#C7D7F3] hover:bg-[#C7D7F3] text-white'
            : ''
        }`}
        disabled={!isMobileValid || requestOtpMutation.isPending}
      >
        {requestOtpMutation.isPending ? (
          <>
            <Loader2 className='w-4 h-4 mr-2 animate-spin' />
            Sending OTP...
          </>
        ) : (
          'Continue'
        )}
      </Button>

      <div className='text-xs text-black pt-2'>
        Join us as EduFund Partner.{' '}
        <Link to='/signup' className='underline text-primary'>
          Sign up
        </Link>
      </div>
    </form>
  );
}
