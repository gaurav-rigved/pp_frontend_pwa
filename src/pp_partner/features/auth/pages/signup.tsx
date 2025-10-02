import { RegistrationForm } from '../components/registration-form';

export default function SignUp() {
  return (
    <main
      className='min-h-screen w-full overflow-y-auto'
      style={{
        background:
          'linear-gradient(324.96deg, rgba(0, 122, 255, 0.15) 4.39%, rgba(0, 122, 255, 0) 69.01%)',
      }}
    >
      <div className='flex justify-center px-4 py-6'>
        <RegistrationForm />
      </div>
    </main>
  );
}
