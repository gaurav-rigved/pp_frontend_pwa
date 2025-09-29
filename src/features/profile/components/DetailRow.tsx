interface DetailRowProps {
  label: string;
  value: string;
}

export function DetailRow({ label, value }: DetailRowProps) {
  return (
    <div className='block sm:grid sm:grid-cols-[144px,1fr] sm:gap-2'>
      <span className='block text-[12px] font-medium text-slate-500'>{label}</span>
      <span className='mt-1 block text-[13px] font-bold text-slate-700 leading-5 break-words sm:mt-0'>
        {value}
      </span>
    </div>
  );
}
