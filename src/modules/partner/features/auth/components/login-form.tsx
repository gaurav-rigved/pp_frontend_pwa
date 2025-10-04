import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useLogin } from '../hooks/useLogin';
import MobileForm from './MobileForm';
import OtpForm from './OtpForm';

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
        className='hidden sm:flex fixed inset-0 w-screen h-screen items-center justify-center overflow-auto'
        style={{
          backgroundImage: "url('/src/assets/Investment page BG.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className='w-full max-w-[530px] mx-auto px-3 sm:px-4 py-8'>
          <div className='text-center mb-6'>
            <h1 className='text-3xl font-bold text-[#202124]'>edufund</h1>
          </div>

          {/* Card width tuned to reference (≈530px) */}
          <Card className='bg-white/95 backdrop-blur-sm shadow-xl border-0'>
            <CardHeader className='p-5 pb-3'>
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
        className='sm:hidden fixed inset-0 w-screen h-screen flex items-center justify-center overflow-auto'
        style={{
          backgroundImage: "url('/src/assets/bg of signup for mobile.png')",
          backgroundSize: '100% 40%',
          backgroundPosition: 'top center',
          backgroundRepeat: 'no-repeat',
          backgroundColor: '#EEF4FF',
        }}
      >
        <div className='w-full max-w-[530px] mx-auto px-3 sm:px-4 py-8'>
          <div className='text-center mb-4'>
            <h1 className='text-2xl font-bold text-[#202124]'>edufund</h1>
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
