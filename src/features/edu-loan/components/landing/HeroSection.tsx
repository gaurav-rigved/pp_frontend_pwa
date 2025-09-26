import { Card } from "@/components/ui/card";
import campusImage from "@/assets/images/landing/campus.png";

export default function HeroSection() {
  return (
    <section className="py-6 sm:py-8">
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-6">
        <Card className="overflow-hidden bg-gradient-to-r from-blue-50 to-indigo-50 border-0">
          <div className="grid grid-cols-1 gap-4 p-6 md:grid-cols-2 md:p-8 lg:gap-8">
            <div className="flex flex-col justify-center space-y-3">
              <h1 className="text-2xl font-bold leading-tight text-slate-900 sm:text-3xl lg:text-4xl">
                Empower student dreams, grow your earnings.
              </h1>
              <p className="text-base text-slate-600 sm:text-lg">
                Build your future, help them build theirs.
              </p>
            </div>
            <div className="relative flex items-center justify-center">
              <div className="relative h-40 w-full max-w-sm overflow-hidden rounded-lg bg-gradient-to-br from-blue-100 to-indigo-100 sm:h-48">
                {/* Placeholder for university image */}
              <img src={campusImage} alt="college campus image" />
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}