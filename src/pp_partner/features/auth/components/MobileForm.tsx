import { Button } from '../../../../components/ui/button';
import { Input } from '../../../../components/ui/input';
import { Label } from '../../../../components/ui/label';
import { Loader2 } from 'lucide-react';
import { cn } from '../../../../lib/utils';
import { type LoginFormData } from '../types/login';
import { Link } from 'react-router-dom';
import { formatMobileWithCountryCode } from '../../../../utils/phoneUtils';
import { trimAndNormalizeMobile } from '../../../../utils/inputUtils';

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
            'flex items-center h-9 rounded-md px-2 border bg-white',
            showMobileError ? 'border-red-500' : 'border-input'
          )}
        >
          <span className='select-none text-xs text-muted-foreground pr-2' aria-hidden>
            +91
          </span>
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
            className='flex-1 h-full border-0 bg-transparent rounded-none focus-visible:outline-none focus-visible:ring-0'
            required
            autoComplete='tel-national'
            disabled={requestOtpMutation.isPending}
          />
        </div>
        {errors.mobile && (
          <p id='mobile-error' className='text-xs text-destructive'>
            {errors.mobile}
          </p>
        )}
        {apiErrors.requestOtp && <p className='text-xs text-destructive'>{apiErrors.requestOtp}</p>}
        <p id='mobile-help' className='text-[11px] text-muted-foreground'>
          Enter 10-digit mobile number.
        </p>
      </div>

      <Button
        type='submit'
        className='w-full mt-2 h-9 text-[13px]'
        disabled={requestOtpMutation.isPending}
      >
        {requestOtpMutation.isPending ? (
          <>
            <Loader2 className='w-4 h-4 mr-2 animate-spin' />
            Sending OTP...
          </>
        ) : (
          'Send OTP'
        )}
      </Button>

      <div className='text-xs text-muted-foreground pt-2 space-y-2'>
        <div className='text-center'>
          Join us as EduFund Partner.{' '}
          <Link to='/signup' className='underline text-primary'>
            Sign up
          </Link>
        </div>
        <div className='text-center'>
          <Link to='/admin-login' className='underline text-primary'>
            Login as Admin
          </Link>
        </div>
      </div>
    </form>
  );
}
