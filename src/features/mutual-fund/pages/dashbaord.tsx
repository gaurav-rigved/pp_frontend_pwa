import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2,CheckSquare2Icon } from "lucide-react";
import logo from "@/assets/images/landing/logo.png";
import dashboardSnippet from "@/assets/images/landing/dashboard-snippet.png";

export default function EduHome() {
	return (
		<main className="min-h-dvh bg-[var(--ef-bg)] text-slate-800">
						<Hero />
			<WhyChoose />
			<Benefits />
			<WhyRecommend />
			<Logos />
			<CTA />
		</main>
	);
}

function Hero() {
	return (
		<section className="relative">
			<div className="mx-auto max-w-screen-2xl px-4 sm:px-6">
				<div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#2E4FE0] to-[#032deb] text-white">
					<div className="grid grid-cols-1 gap-3 p-4 md:grid-cols-2 md:p-6 lg:p-8">
						<div className="flex flex-col justify-center gap-2">
							<h1 className="text-xl font-semibold leading-tight sm:text-2xl">
								Join EduFund's partner program
							</h1>
							<p className="text-white/80 text-sm">
								One platform. More earnings. More impact.
							</p>
							
						</div>
						<div className="relative flex items-center justify-center md:block">
							{/* Jar/Piggy Bank Illustration */}
							<div className="relative">
								<div className="relative z-10 flex h-32 w-32 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
									<div className="h-20 w-14 rounded-t-full bg-white/20 relative">
										{/* Jar body */}
										<div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-2 bg-white/30 rounded-t-lg"></div>
										{/* Coins inside jar */}
										<div className="absolute top-4 left-2 w-2 h-2 rounded-full bg-yellow-300/80"></div>
										<div className="absolute top-6 right-3 w-1.5 h-1.5 rounded-full bg-yellow-400/70"></div>
										<div className="absolute top-8 left-3 w-1.5 h-1.5 rounded-full bg-yellow-300/60"></div>
										<div className="absolute top-10 right-2 w-2 h-2 rounded-full bg-yellow-400/80"></div>
										<div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-yellow-300/70"></div>
									</div>
								</div>
								{/* Background circles */}
								<div className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-white/5"></div>
								<div className="absolute -bottom-3 -left-3 h-6 w-6 rounded-full bg-white/5"></div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

function WhyChoose() {
	const items = [
		{
			
			title: "Seamless integration with BSE",
			desc: "Real-time validation and submission to minimise rejections.",
		},
		{
		
			title: "Faster processing",
			desc: "Same-day NAV if payment completes before cut-off time.",
		},
		{
			
			title: "High loan limits",
			desc: "Easy eKYC for new customer transactions.",
		},
		{
			
			title: "Wide coverage",
			desc: "Access to all AMCs through a single platform.",
		},
		{
			
			title: "Easy SIP setup & reporting",
			desc: "Simple to start with detailed client-level reporting.",
		},
	];

	return (
		<section className="py-12 sm:py-16">
			<div className="mx-auto max-w-screen-2xl px-4 sm:px-6">
			<h2 className="mb-6 text-center text-xl font-semibold text-[var(--ef-primary)] sm:mb-10 sm:text-2xl">
					Why choose EduFund for mutual funds?
				</h2>
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{items.map(({  title, desc }) => (
						<Card key={title} className="border-[var(--ef-card)] bg-white">
							<CardHeader>
								<div className="flex items-center gap-3">
									<CheckCircle2 className="mt-0.5 size-7 shrink-0 text-green-300" />
									<CardTitle className="text-base font-semibold">{title}</CardTitle>
								</div>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-slate-600">{desc}</p>
							</CardContent>
						</Card>
					))}
				</div>
			</div>
		</section>
	);
}

function Benefits() {
	const points = [
		"Pro dashboard for easy status tracking",
		"100% digital, paperless process",
		"10x AUM growth with 5,000+ mutual funds",
		"Attractive revenue sharing",
		"Zero operational cost",
		"Incentives for account opening",
	];

	return (
		<section className="py-12 sm:py-16">
			<div className="mx-auto max-w-screen-2xl px-4 sm:px-6">
				<h3 className="mb-8 text-center text-xl font-bold text-slate-900 sm:text-xl">
					Earn more. Spend less.
				</h3>
				<div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2">
					<ul className="space-y-3">
						{points.map((p) => (
							<li key={p} className="flex items-start gap-3">
								<CheckSquare2Icon className="mt-0.5 size-5 shrink-0 text-green-400" />
								<span className="text-sm text-slate-700">{p}</span>
							</li>
						))}
					</ul>
                    <div className="mx-auto w-full max-w-md rounded-xl border border-[var(--ef-card)] bg-white p-4 shadow-sm">
                        <img
                            src={dashboardSnippet}
                            alt="Sample dashboard preview"
                            className="h-48 w-full rounded-lg object-cover"
                        />
                    </div>
				</div>
			</div>
		</section>
	);
}

function WhyRecommend() {
    const features = [
        "SIPs from just ₹100/month",
        "One app to track all investments",
        "Mutual funds from all major AMCs",
        "Research-backed bundles",
        "Goal-based investing & tax-saving ELSS funds",
    ];

    return (
        <section className="bg-[#F6F8FF] py-12 sm:py-16">
            <div className="mx-auto max-w-screen-2xl px-4 sm:px-6">
                <h3 className="mb-8 text-center text-xl font-bold text-slate-900 sm:text-xl">
                    Why recommend our mutual funds to your clients?
                </h3>
                <div className="grid grid-cols- gap-6 sm:grid-cols-2 lg:grid-cols-2 lg:gap-4">
                    {features.map((feature, index) => (
                        <div key={feature} className="flex items-start gap-3">
                            <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-white text-sm font-medium text-[var(--ef-secondary)] shadow-sm">
                                {index + 1}
                            </span>
                            <span className="text-lg font-semibold text-slate-700">{feature}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function Logos() {
	const names = [
		"Franklin Templeton",
		"HDFC Mutual Fund",
		"SBI Mutual Fund",
		"ICICI Prudential",
		"DSP Mutual Fund",
		"Canara Robeco",
		"Axis Mutual Fund",
		"UTI Mutual Fund",
	];
	return (
		<section className="py-12 sm:py-16">
			<div className="mx-auto max-w-screen-2xl px-4 sm:px-6">
				<h3 className="text-center text-lg font-semibold text-slate-900">
					One platform. 5,000+ regular mutual funds!
				</h3>
				<div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
					{names.map((n) => (
						<div
							key={n}
							className="flex h-16 items-center justify-center rounded-md border border-[var(--ef-card)] bg-white px-3 text-center text-xs text-slate-600"
						>
							{n}
						</div>
					))}
				</div>
				<p className="mt-6 text-center text-xs text-slate-500">... and 40+ more.</p>
			</div>
		</section>
	);
}

function CTA() {
    return (
        <section className="pb-16">
            <div className="mx-auto max-w-screen-2xl px-4 sm:px-6">
                <div className="overflow-hidden rounded-2xl bg-gradient-to-r from-[#E8F4FD] to-[#F0F4FF]">
                    <div className="grid grid-cols-1 items-center gap-6 p-6 md:grid-cols-3 md:p-10">
                        <div className="md:col-span-2">
                            <h4 className="text-xl font-semibold text-[var(--ef-text)] md:text-2xl">
                                Join 200+ partners growing with EduFund.
                            </h4>
                            <p className="mt-2 text-base text-[var(--ef-muted)]">
                                Start earning more, serving better, and scaling faster — all on one platform.
                            </p>
                        </div>
                        <div className="flex items-center justify-center md:justify-end">
                            <div className="flex size-16 items-center justify-center rounded-full ">
                                <img
                                    src={logo}
                                    alt="EduFund Logo"
                                    className="size-10"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
