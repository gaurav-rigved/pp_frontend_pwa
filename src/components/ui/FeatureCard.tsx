import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

type FeatureCardProps = {
  title: string;
  desc: string;
  icon: React.ReactNode;
  onLearnHref?: string;
  onActivateHref?: string;
  canActivate?: boolean;
  onLearnMore?: () => void;
  onActivate?: () => void;
};

export function FeatureCard({
  title,
  desc,
  icon,
  onLearnHref = '#',
  onActivateHref = '#',
  canActivate = true,
  onLearnMore,
  onActivate,
}: FeatureCardProps) {
  return (
    <Card className='border-[var(--ef-card)] bg-white'>
      <CardContent className='flex flex-col gap-4 p-4 sm:flex-row sm:items-start sm:justify-between sm:p-6'>
        <div className='flex-1'>
          <h3 className='text-lg font-semibold text-slate-900'>{title}</h3>
          <p className='mt-1 max-w-3xl text-sm text-slate-600'>{desc}</p>
          <div className='mt-4 flex flex-col gap-3 sm:flex-row'>
            {onLearnMore ? (
              <Button
                variant='outline'
                className='border-blue-600 text-blue-700 '
                onClick={onLearnMore}
              >
                Learn more
              </Button>
            ) : (
              <Button variant='outline' className='border-blue-600 text-blue-700 ' asChild>
                <a href={onLearnHref}>Learn more</a>
              </Button>
            )}
            {onActivate ? (
              <Button
                className={`${canActivate ? 'bg-[var(--ef-secondary)] text-white hover:brightness-95' : 'bg-gray-400 text-white cursor-not-allowed'}`}
                disabled={!canActivate}
                onClick={onActivate}
              >
                {canActivate ? 'Activate now' : 'Complete verification'}
              </Button>
            ) : (
              <Button
                className={`${canActivate ? 'bg-[var(--ef-secondary)] text-white hover:brightness-95' : 'bg-gray-400 text-white cursor-not-allowed'}`}
                disabled={!canActivate}
                asChild={canActivate}
              >
                {canActivate ? (
                  <a href={onActivateHref}>Activate now</a>
                ) : (
                  <span>Complete verification</span>
                )}
              </Button>
            )}
          </div>
        </div>
        <div className='flex justify-center sm:block sm:shrink-0'>
          <div className='grid size-16 place-items-center rounded-full bg-[var(--ef-card)] text-[var(--ef-secondary)]'>
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
