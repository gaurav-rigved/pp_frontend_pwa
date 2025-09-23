import { useState } from "react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
	ChevronDown,
	Download,
	MessageCircle,
	Calendar,
} from "lucide-react";

export default function ProfilePage() {
	return (
		<main className="min-h-dvh bg-[var(--ef-bg)] text-[var(--ef-text)]">
			<div className="mx-auto max-w-screen-2xl px-4 py-4 sm:px-6 sm:py-6">
				<h1 className="mb-4 text-xl font-semibold text-[var(--ef-primary)] sm:text-2xl">
					Profile details
				</h1>

				<SummaryCard />

				<div className="mt-4 space-y-4">
								<BasicDetailsSection />
								<BankDetailsSection />
								<NomineeDetailsSection />
								<RmDetailsSection />
								<ProductsSection />
								<AgreementsSection />
				</div>
			</div>
		</main>
	);
}

function SummaryCard() {
	return (
		<Card className="border-[var(--ef-card)] bg-white">
			<CardContent className="p-4 sm:p-5">
				<div className="flex items-start justify-between gap-4">
					<div className="flex items-center gap-3 sm:gap-4">
						<Avatar className="size-9 sm:size-10">
							<AvatarFallback className="bg-[var(--ef-secondary)] text-white">AP</AvatarFallback>
						</Avatar>
						<div>
							<div className="flex flex-wrap items-center gap-2">
								<p className="text-base font-semibold text-slate-900">Arjun Patel</p>
								<Badge className="bg-[var(--ef-card)] text-[var(--ef-primary)]">Partner</Badge>
							</div>
							<div className="mt-1 flex items-center gap-2 text-xs text-[var(--ef-muted)]">
								<Calendar className="size-3.5" />
								<span>Joined date - 9 Mar 2025</span>
							</div>
						</div>
					</div>
				</div>
			</CardContent>
		</Card>
	);
}

function SectionShell({
	title,
	right,
	children,
	defaultOpen = true,
}: {
	title: string;
	right?: React.ReactNode;
	children: React.ReactNode;
	defaultOpen?: boolean;
}) {
	const [open, setOpen] = useState(defaultOpen);
	return (
		<Card className="border-[var(--ef-card)] bg-white">
			<Collapsible open={open} onOpenChange={setOpen}>
				<CardHeader className="p-0">
					<div className="flex items-center justify-between px-4 py-3 sm:px-5">
						<p className="text-sm font-semibold text-slate-900">{title}</p>
						<div className="flex items-center gap-2">
							{right}
							<CollapsibleTrigger asChild>
								<Button
									variant="outline"
									size="icon"
									aria-label={open ? "Collapse" : "Expand"}
									className="size-8 rounded-md border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-700"
								>
									<ChevronDown className={`transition-transform ${open ? "rotate-180" : "rotate-0"}`} />
								</Button>
							</CollapsibleTrigger>
						</div>
					</div>
				</CardHeader>
				<CollapsibleContent>
					<CardContent className="border-t border-[var(--ef-card)] p-4 sm:p-5">
						{children}
					</CardContent>
				</CollapsibleContent>
			</Collapsible>
		</Card>
	);
}

function BasicDetailsSection() {
	return (
		<SectionShell title="Basic details" defaultOpen>
			<div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
				<div className="space-y-3 text-sm">
								<DetailRow label="Mobile number:" value="8830567483" />
								<DetailRow label="Gender:" value="Male" />
								<DetailRow label="Address:" value={
						"Sterling Tower–B Wing, 1st, 2nd & 3rd floor, Pan Card Club Rd, Baner, Pune, Maharashtra 411045"
					} />
								<div className="flex items-center gap-2">
						<span className="w-36 shrink-0 text-[12px] text-slate-500">GSTIN:</span>
						<Button size="sm" variant="outline" className="h-7 border-[var(--ef-secondary)] text-[var(--ef-secondary)]">
							Add GST number
						</Button>
					</div>
				</div>
				<div className="space-y-3 text-sm">
								<DetailRow label="Email ID:" value="yashgupta@gmail.com" />
								<DetailRow label="DOB:" value="04 Aug 99" />
								<DetailRow label="Pincode :" value="411045" />
				</div>
			</div>
		</SectionShell>
	);
}

function BankDetailsSection() {
	return (
		<SectionShell
			title="Bank details"
			defaultOpen={false}
					right={
						<div className="flex items-center gap-2">
							<Badge className="border border-orange-200 bg-orange-50 text-orange-700">Pending</Badge>
							<Button size="sm" variant="outline" className="h-7">Add bank</Button>
						</div>
					}
		>
			<p className="text-sm text-slate-600">No bank details added yet.</p>
		</SectionShell>
	);
}

function NomineeDetailsSection() {
	return (
		<SectionShell
			title="Nominee details"
			defaultOpen={false}
					right={
						<div className="flex items-center gap-2">
							<Badge className="border border-orange-200 bg-orange-50 text-orange-700">Pending</Badge>
							<Button size="sm" variant="outline" className="h-7">Add nominee</Button>
						</div>
					}
		>
			<p className="text-sm text-slate-600">No nominee details added yet.</p>
		</SectionShell>
	);
}

function RmDetailsSection() {
	return (
		<SectionShell title="RM details" defaultOpen>
			<div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
				<div className="space-y-3 text-sm">
					<DetailRow label="Name:" value="Rahul Mahajan" />
					<DetailRow label="Email ID:" value="rahulmahajan@gmail.com" />
				</div>
				<div className="space-y-3 text-sm">
					<DetailRow label="Mobile number:" value="9830567483" />
					<div className="flex items-center gap-2">
						<span className="w-36 shrink-0 text-[12px] text-slate-500">Connect:</span>
						<Button
							size="sm"
							variant="outline"
							className="h-8 border-green-500 text-green-600 hover:bg-green-50"
						>
							<MessageCircle className="mr-2 size-4" />
							Connect on
							<span className="ml-1 rounded-full bg-green-500 px-1.5 text-white">W</span>
						</Button>
					</div>
				</div>
			</div>
		</SectionShell>
	);
}

function ProductsSection() {
	return (
		<SectionShell title="Products" defaultOpen={false}>
			<p className="text-sm text-slate-600">No products linked yet.</p>
		</SectionShell>
	);
}

function AgreementsSection() {
	const items: { id: number; label: string; href?: string }[] = [
		{ id: 1, label: "Education loans agreement" },
		{ id: 2, label: "Platform agreement" },
		{ id: 3, label: "T&C and Privacy policy" },
		{ id: 4, label: "Disclaimer" },
	];
		return (
			<SectionShell title="Agreements" defaultOpen>
			<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
				{items.map((i) => (
					<AgreementRow key={i.id} index={i.id} label={i.label} href={i.href} />)
				)}
			</div>
		</SectionShell>
	);
}

function AgreementRow({ index, label, href }: { index: number; label: string; href?: string }) {
	const content = (
		<div className="flex items-center justify-between rounded-md border border-[var(--ef-card)] bg-white px-3 py-2">
			<div className="flex items-center gap-3">
				<span className="inline-flex size-6 items-center justify-center rounded-full bg-[var(--ef-card)] text-[12px] font-medium text-[var(--ef-secondary)]">
					{index}
				</span>
				<span className="text-sm font-medium text-[var(--ef-primary)]">{label}</span>
			</div>
					<Button variant="outline" size="icon" className="size-8 rounded-md border-slate-200 text-[var(--ef-secondary)]">
						<Download className="size-4" />
					</Button>
		</div>
	);
	if (href) {
		return (
			<Link to={href} className="block">
				{content}
			</Link>
		);
	}
	return content;
}

function DetailRow({ label, value }: { label: string; value: string }) {
	return (
		<div className="flex items-start gap-3">
			<span className="w-36 shrink-0 text-[12px] text-slate-500">{label}</span>
			<span className="text-[13px] text-slate-800">{value}</span>
		</div>
	);
}

