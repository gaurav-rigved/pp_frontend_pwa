import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useLogin } from '../hooks/useLogin';
import MobileForm from './MobileForm';
import OtpForm from './OtpForm';
import LogoSvg from '@/assets/logo/logo.svg';
import InvestmentBg from '@/assets/Investment page BG.png';
import MobileSignupBg from '@/assets/bg of signup for mobile.png';

export default function LoginForm() {
  const {
    stage,
    data,
    setData,
    errors,
    apiErrors,
    clearApiErrors,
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
    <>
      {/* Desktop Background */}
      <div
        className='hidden sm:flex fixed inset-0 w-screen h-screen justify-center overflow-auto'
        style={{
          backgroundImage: `url(${InvestmentBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className='w-full max-w-[530px] mx-auto px-3 sm:px-4 pt-24'>
          <div className='text-center mb-6'>
            <img src={LogoSvg} alt='EduFund' className='h-6 mx-auto' />
          </div>

          {/* Card width tuned to reference (≈530px) */}
          <Card className='bg-white/95 backdrop-blur-sm shadow-xl border-0'>
            <CardHeader className='p-5 pb-3 pt-0'>
              <CardTitle className='text-xl font-semibold'>Sign in</CardTitle>
              <CardDescription className='text-gray-600'>
                Grow with confidence, partner with EduFund.
              </CardDescription>
            </CardHeader>
            <CardContent className='p-5 pt-3'>
              {stage === 'mobile' && (
                <MobileForm
                  data={data}
                  setData={setData}
                  errors={errors}
                  apiErrors={apiErrors}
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
                  apiErrors={apiErrors}
                  clearApiErrors={clearApiErrors}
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
      </div>

      {/* Mobile Background */}
      <div
        className='sm:hidden fixed inset-0 w-screen h-screen flex justify-center overflow-auto'
        style={{
          backgroundImage: `url(${MobileSignupBg})`,
          backgroundSize: '100% 40%',
          backgroundPosition: 'top center',
          backgroundRepeat: 'no-repeat',
          backgroundColor: '#EEF4FF',
        }}
      >
        <div className='w-full max-w-[530px] mx-auto px-3 sm:px-4 pt-24'>
          <div className='text-center mb-4'>
            <img src={LogoSvg} alt='EduFund' className='h-6 mx-auto' />
          </div>

          <Card className='bg-white/95 backdrop-blur-sm shadow-xl border-0'>
            <CardHeader className='p-5 pb-3'>
              <CardTitle className='text-lg'>Sign in</CardTitle>
              <CardDescription className='text-gray-600'>
                Grow with confidence, partner with EduFund.
              </CardDescription>
            </CardHeader>
            <CardContent className='p-5 pt-3'>
              {stage === 'mobile' && (
                <MobileForm
                  data={data}
                  setData={setData}
                  errors={errors}
                  apiErrors={apiErrors}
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
                  apiErrors={apiErrors}
                  clearApiErrors={clearApiErrors}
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
      </div>
    </>
  );
}
