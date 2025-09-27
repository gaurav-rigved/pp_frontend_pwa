export default function Logos() {
  const names = [
    'Franklin Templeton',
    'HDFC Mutual Fund',
    'SBI Mutual Fund',
    'ICICI Prudential',
    'DSP Mutual Fund',
    'Canara Robeco',
    'Axis Mutual Fund',
    'UTI Mutual Fund',
  ];
  return (
    <section className='py-12 sm:py-16'>
      <div className='mx-auto max-w-screen-2xl px-4 sm:px-6'>
        <h3 className='text-center text-lg font-semibold text-slate-900'>
          One platform. 5,000+ regular mutual funds!
        </h3>
        <div className='mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4'>
          {names.map(n => (
            <div
              key={n}
              className='flex h-16 items-center justify-center rounded-md border border-[var(--ef-card)] bg-white px-3 text-center text-xs text-slate-600'
            >
              {n}
            </div>
          ))}
        </div>
        <p className='mt-6 text-center text-xs text-slate-500'>... and 40+ more.</p>
      </div>
    </section>
  );
}
