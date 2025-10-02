import { RegistrationForm } from '../components/registration-form';

export default function SignUp() {
  return (
    <main
      className='h-screen w-full overflow-hidden'
      style={{
        background: `
          radial-gradient(circle at center, rgba(255,255,255,1) 0%, rgba(255,255,255,0.9) 30%, rgba(255,255,255,0.7) 60%, rgba(255,255,255,0) 100%),
          linear-gradient(135deg, rgba(0, 122, 255, 0.25) 0%, rgba(0, 122, 255, 0) 60%),
          linear-gradient(225deg, rgba(0, 122, 255, 0.25) 0%, rgba(0, 122, 255, 0) 60%),
          linear-gradient(45deg, rgba(0, 122, 255, 0.15) 0%, rgba(0, 122, 255, 0) 70%),
          linear-gradient(-45deg, rgba(0, 122, 255, 0.15) 0%, rgba(0, 122, 255, 0) 70%)
        `,
        backgroundColor: '#f9fbff',
        backgroundBlendMode: 'screen',
      }}
    >
      <div className='flex h-full items-start sm:items-center justify-center px-2 sm:px-4'>
        <div className='mt-2 sm:my-14 w-full max-w-[530px]'>
          <RegistrationForm />
        </div>
      </div>
    </main>
  );
}
