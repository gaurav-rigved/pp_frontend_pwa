import { Card, CardContent } from '@/components/ui/card';

export default function LoanCoverage() {
  const coverageItems = [
    {
      title: 'Tuition fees',
      icon: '🎓',
      bgColor: 'bg-purple-50',
      iconBg: 'bg-purple-100',
    },
    {
      title: 'Living expenses',
      icon: '🏠',
      bgColor: 'bg-blue-50',
      iconBg: 'bg-blue-100',
    },
    {
      title: 'Travel costs',
      icon: '✈️',
      bgColor: 'bg-green-50',
      iconBg: 'bg-green-100',
    },
    {
      title: 'Other academic related expenses',
      icon: '📚',
      bgColor: 'bg-orange-50',
      iconBg: 'bg-orange-100',
    },
  ];

  return (
    <section className='py-10 sm:py-14'>
      <div className='mx-auto max-w-screen-xl px-4 sm:px-6'>
        <div className='text-center mb-8'>
          <h2 className='text-2xl font-bold text-slate-900 sm:text-3xl'>
            What does an education loans cover?
          </h2>
        </div>

        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto'>
          {coverageItems.map((item, index) => (
            <Card
              key={index}
              className={`border-0 ${item.bgColor} shadow-[0_8px_20px_-14px_rgba(2,18,64,0.18)] hover:shadow-[0_12px_28px_-14px_rgba(2,18,64,0.24)] transition-shadow duration-200`}
            >
              <CardContent className='px-6 py-7 text-center'>
                <div
                  className={`inline-flex h-16 w-16 items-center justify-center rounded-full ${item.iconBg} mb-4`}
                >
                  <span className='text-2xl'>{item.icon}</span>
                </div>
                <h3 className='font-semibold text-slate-900 text-sm leading-relaxed'>
                  {item.title}
                </h3>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
