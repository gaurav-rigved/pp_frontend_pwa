import { useSidebar } from "@/components/ui/sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import * as DropdownMenu from "@radix-ui/react-dropdown-menu"
import { ChevronDown, LogOut, Settings, User } from "lucide-react"
import { HamburgerMenu } from "@/components/ui/hamburger-menu"

type HeaderProps = {
	title?: string
}

export default function Header({ title = "edufund" }: HeaderProps) {
	const { isMobile, openMobile, toggleSidebar } = useSidebar()

	return (
		<header className="bg-[#05055D] text-white relative z-40 ">
			<div className="mx-auto flex h-16 max-w-screen-2xl items-center justify-between gap-3 px-3 sm:px-6">
				<div className="flex items-center gap-3">
					<HamburgerMenu 
						isOpen={openMobile} 
						onClick={toggleSidebar}
						className="text-white/90 hover:text-white md:hidden"
					/>
					<span className="text-xl font-semibold tracking-tight">{title}</span>
				</div>

				<UserMenu />
			</div>
		</header>
	)
}

function UserMenu() {
	return (
		<DropdownMenu.Root>
			<DropdownMenu.Trigger asChild>
				<button className="flex items-center gap-2 rounded-md px-2 py-1.5 text-white/90 outline-hidden transition hover:bg-white/10 hover:text-white">
					<Avatar className="size-8">
						<AvatarImage src="" alt="User avatar" />
						<AvatarFallback>YG</AvatarFallback>
					</Avatar>
					<div className="hidden sm:block">
						<div className="text-sm font-medium">Yash Gupta</div>
						<div className="text-xs text-white/70">Partner</div>
					</div>
					<ChevronDown className="size-4" />
				</button>
			</DropdownMenu.Trigger>

			<DropdownMenu.Portal>
				<DropdownMenu.Content
					sideOffset={8}
					className="z-50 min-w-44 rounded-md border border-white/10 bg-white p-1 text-slate-800 shadow-lg data-[state=open]:animate-in data-[side=bottom]:slide-in-from-top-1"
				>
					<DropdownMenu.Item className="flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden hover:bg-slate-100">
						<User className="size-4" /> Profile
					</DropdownMenu.Item>
					<DropdownMenu.Item className="flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden hover:bg-slate-100">
						<Settings className="size-4" /> Settings
					</DropdownMenu.Item>
					<DropdownMenu.Separator className="my-1 h-px w-full bg-slate-200" />
					<DropdownMenu.Item className="flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm text-red-600 outline-hidden hover:bg-red-50">
						<LogOut className="size-4" /> Logout
					</DropdownMenu.Item>
				</DropdownMenu.Content>
			</DropdownMenu.Portal>
		</DropdownMenu.Root>
	)
}

