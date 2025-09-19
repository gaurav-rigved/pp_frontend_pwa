import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, PiggyBank } from "lucide-react";

export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-screen-2xl p-4 sm:p-6">
      <div className="mb-2 text-sm text-slate-600">Home</div>
      <WelcomeBanner />
      <div className="mt-6 space-y-4">
        <FeatureCard
          title="Mutual funds"
          desc="Ready to boost your income? Activate mutual funds on EduFund and start earning high commissions."
          icon={<PiggyBank className="size-6" />}
          onLearnHref="#"
          onActivateHref="#"
        />
        <FeatureCard
          title="Education loan"
          desc="Start distributing education loans through EduFund. Help your clients fulfill their dreams and activate a new revenue stream."
          icon={<GraduationCap className="size-6" />}
          onLearnHref="#"
          onActivateHref="#"
        />
      </div>
    </div>
  );
}

function WelcomeBanner() {
  return (
    <Card className="border-[var(--ef-card)] bg-white">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">Welcome to the partner portal</CardTitle>
        <p className="text-sm text-muted-foreground">Start offering investment options to your clients.</p>
      </CardHeader>
      <CardContent>
        <div className="h-44 w-full rounded-lg bg-[var(--ef-card)] sm:h-52" />
      </CardContent>
    </Card>
  );
}



type FeatureCardProps = {
  title: string;
  desc: string;
  icon: React.ReactNode;
  onLearnHref?: string;
  onActivateHref?: string;
};

function FeatureCard({ title, desc, icon, onLearnHref = "#", onActivateHref = "#" }: FeatureCardProps) {
  return (
    <Card className="border-[var(--ef-card)] bg-white">
      <CardContent className="flex items-start justify-between gap-4 p-4 sm:p-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
          <p className="mt-1 max-w-3xl text-sm text-slate-600">{desc}</p>
          <div className="mt-4 flex gap-3">
            <Button variant="outline" className="border-[var(--ef-card)]" asChild>
              <a href={onLearnHref}>Learn more</a>
            </Button>
            <Button className="bg-[var(--ef-secondary)] text-white hover:brightness-95" asChild>
              <a href={onActivateHref}>Activate now</a>
            </Button>
          </div>
        </div>
        <div className="hidden shrink-0 sm:block">
          <div className="grid size-12 place-items-center rounded-full bg-[var(--ef-card)] text-[var(--ef-secondary)]">
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
