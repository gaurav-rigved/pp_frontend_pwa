import { Button } from '@/components/ui/button';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';
import { Label } from '@/components/ui/label';
import { Loader2, Pencil } from 'lucide-react';
import { type LoginFormData } from '../types/login';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';

interface OtpFormProps {
  data: LoginFormData;
  setData: React.Dispatch<React.SetStateAction<LoginFormData>>;
  errors: Partial<Record<keyof LoginFormData, string>>;
  apiErrors: {
    requestOtp?: string;
    verifyOtp?: string;
    resendOtp?: string;
  };
  clearApiErrors: () => void;
  resendTimer: number;
  verifyOtpMutation: {
    mutate: (params: { mobile: string; otp: string }) => void;
    isPending: boolean;
    error: unknown;
  };
  resendOtpMutation: {
    mutate: (mobile: string) => void;
    isPending: boolean;
    error: unknown;
  };
  verifyOtp: () => void;
  handleResendOtp: () => void;
  onBackToMobile?: () => void;
}

export default function OtpForm({
  data,
  setData,
  errors,
  apiErrors,
  clearApiErrors,
  resendTimer,
  verifyOtpMutation,
  resendOtpMutation,
  verifyOtp,
  handleResendOtp,
  onBackToMobile,
}: OtpFormProps) {
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    verifyOtp();
  };

  // Auto-focus the OTP input when the component mounts
  useEffect(() => {
    // Small delay to ensure the component is fully rendered
    const timer = setTimeout(() => {
      const otpInput = document.querySelector('[data-otp-input]') as HTMLInputElement;
      if (otpInput) {
        otpInput.focus();
      }
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <form onSubmit={onSubmit} className='space-y-3'>
      <div className='space-y-2'>
        <Label className='text-xs font-medium'>Enter OTP</Label>
        <p className='text-[11px] text-muted-foreground'>
          Please enter OTP sent to{' '}
          {onBackToMobile ? (
            <button
              type='button'
              onClick={onBackToMobile}
              className='text-primary hover:underline inline-flex items-center gap-1'
            >
              +91{data.mobile}
              <Pencil className='w-3 h-3' />
            </button>
          ) : (
            <span className='text-primary'>+91{data.mobile}</span>
          )}
        </p>

        <div className='space-y-2'>
          <div className='flex justify-center'>
            <InputOTP
              maxLength={6}
              value={data.otp}
              onChange={val => {
                setData(p => ({ ...p, otp: val.replace(/\D/g, '').slice(0, 6) }));
                if (apiErrors.verifyOtp && val.length > 0) {
                  clearApiErrors();
                }
              }}
              aria-invalid={!!errors.otp || !!apiErrors.verifyOtp}
              aria-describedby={errors.otp ? 'otp-error' : undefined}
              disabled={verifyOtpMutation.isPending || resendOtpMutation.isPending}
              data-otp-input
            >
              <InputOTPGroup className='gap-2 max-[360px]:gap-1.5'>
                <InputOTPSlot
                  index={0}
                  className={`h-10 w-10 max-[360px]:h-9 max-[360px]:w-9 rounded-lg border ${errors.otp || apiErrors.verifyOtp ? 'border-red-500' : 'border-gray-300'} bg-white`}
                  aria-invalid={!!errors.otp || !!apiErrors.verifyOtp}
                />
                <InputOTPSlot
                  index={1}
                  className={`h-10 w-10 max-[360px]:h-9 max-[360px]:w-9 rounded-lg border ${errors.otp || apiErrors.verifyOtp ? 'border-red-500' : 'border-gray-300'} bg-white`}
                  aria-invalid={!!errors.otp || !!apiErrors.verifyOtp}
                />
                <InputOTPSlot
                  index={2}
                  className={`h-10 w-10 max-[360px]:h-9 max-[360px]:w-9 rounded-lg border ${errors.otp || apiErrors.verifyOtp ? 'border-red-500' : 'border-gray-300'} bg-white`}
                  aria-invalid={!!errors.otp || !!apiErrors.verifyOtp}
                />
                <InputOTPSlot
                  index={3}
                  className={`h-10 w-10 max-[360px]:h-9 max-[360px]:w-9 rounded-lg border ${errors.otp || apiErrors.verifyOtp ? 'border-red-500' : 'border-gray-300'} bg-white`}
                  aria-invalid={!!errors.otp || !!apiErrors.verifyOtp}
                />
                <InputOTPSlot
                  index={4}
                  className={`h-10 w-10 max-[360px]:h-9 max-[360px]:w-9 rounded-lg border ${errors.otp || apiErrors.verifyOtp ? 'border-red-500' : 'border-gray-300'} bg-white`}
                  aria-invalid={!!errors.otp || !!apiErrors.verifyOtp}
                />
                <InputOTPSlot
                  index={5}
                  className={`h-10 w-10 max-[360px]:h-9 max-[360px]:w-9 rounded-lg border ${errors.otp || apiErrors.verifyOtp ? 'border-red-500' : 'border-gray-300'} bg-white`}
                  aria-invalid={!!errors.otp || !!apiErrors.verifyOtp}
                />
              </InputOTPGroup>
            </InputOTP>
          </div>
          <div className='flex justify-end'>
            {resendTimer > 0 ? (
              <span className='text-[11px] text-muted-foreground'>
                Resend in: {resendTimer} sec
              </span>
            ) : (
              <button
                type='button'
                onClick={handleResendOtp}
                disabled={resendOtpMutation.isPending}
                className='text-[11px] text-primary hover:underline disabled:opacity-50'
              >
                Resend OTP
              </button>
            )}
          </div>
        </div>

        {errors.otp && (
          <p id='otp-error' className='text-xs text-destructive'>
            {errors.otp}
          </p>
        )}
        {apiErrors.verifyOtp && <p className='text-xs text-destructive'>{apiErrors.verifyOtp}</p>}
        {apiErrors.resendOtp && <p className='text-xs text-destructive'>{apiErrors.resendOtp}</p>}
      </div>

      <Button
        type='submit'
        className='w-full mt-2 h-9 text-[13px]'
        disabled={verifyOtpMutation.isPending}
      >
        {verifyOtpMutation.isPending ? (
          <>
            <Loader2 className='w-4 h-4 mr-2 animate-spin' />
            Verifying...
          </>
        ) : (
          'Verify mobile number'
        )}
      </Button>

      <div className='text-xs text-muted-foreground pt-2'>
        Join us as EduFund Partner.{' '}
        <Link to='/signup' className='underline text-primary'>
          Sign up
        </Link>
      </div>
    </form>
  );
}
