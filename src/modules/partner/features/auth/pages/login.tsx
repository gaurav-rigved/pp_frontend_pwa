import LoginForm from '../components/login-form';

export default function Login() {
  return (
    <main
      className='min-h-screen w-full overflow-y-auto'
      style={{
        background:
          'linear-gradient(324.96deg, rgba(0, 122, 255, 0.15) 4.39%, rgba(0, 122, 255, 0) 69.01%)',
      }}
    >
      <div className='flex h-full items-start justify-center px-4 pt-20'>
        <LoginForm />
      </div>
    </main>
  );
}
