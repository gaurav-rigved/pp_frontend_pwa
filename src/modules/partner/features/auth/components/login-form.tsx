import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useLogin } from '../hooks/useLogin';
import MobileForm from './MobileForm';
import OtpForm from './OtpForm';
import logoBlue from '@/assets/logo_blue.png';

export default function LoginForm() {
  const {
    stage,
    data,
    setData,
    errors,

    validate,
    resendTimer,
    requestOtp,
    verifyOtp,
    handleResendOtp,
    handleBackToMobile,
    requestOtpMutation,
    verifyOtpMutation,
    resendOtpMutation,
  } = useLogin();

  return (
    <div className='w-full mx-auto px-3 sm:px-4'>
      <div className='text-center mb-4'>
        <img src={logoBlue} alt='EduFund' className='h-6 mx-auto' />
      </div>

      {/* Card with rounded border matching Figma */}
      <Card className='max-w-[530px] mx-auto bg-white border-2 border-gray-200 rounded-2xl shadow-sm'>
        <CardHeader className='p-5 pt-0 pb-0'>
          <CardTitle className='text-lg font-semibold'>Sign in</CardTitle>
          <CardDescription className='text-xs text-gray-500'>
            Grow with confidence, partner with EduFund.
          </CardDescription>
        </CardHeader>
        <CardContent className='p-5 pt-0'>
          {stage === 'mobile' && (
            <MobileForm
              data={data}
              setData={setData}
              errors={errors}
              validate={validate}
              requestOtpMutation={requestOtpMutation}
              requestOtp={requestOtp}
            />
          )}

          {stage === 'otp' && (
            <OtpForm
              data={data}
              setData={setData}
              errors={errors}
              resendTimer={resendTimer}
              verifyOtpMutation={verifyOtpMutation}
              resendOtpMutation={resendOtpMutation}
              verifyOtp={verifyOtp}
              handleResendOtp={handleResendOtp}
              onBackToMobile={handleBackToMobile}
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
