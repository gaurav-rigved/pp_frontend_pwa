import {
    Sidebar as UISidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarInset,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarProvider,
    SidebarRail,
    SidebarMenuAction,
    SidebarMenuSub,
    SidebarMenuSubItem,
    SidebarMenuSubButton,
} from "@/components/ui/sidebar"
import { Home, ChartLine,GraduationCap,ChevronDown } from "lucide-react"
import * as React from "react"
import { useLocation } from "react-router-dom"
import { cn } from "@/lib/utils"
import Header from "@/components/layouts/header"
import AutoBreadcrumb from "@/components/layouts/auto-breadcrumb"


type AppSidebarProps = {
    children?: React.ReactNode
}

export default function AppLayout({ children }: AppSidebarProps) {
    const location = useLocation()
    const [mfOpen, setMfOpen] = React.useState(true)
    const [elOpen, setElOpen] = React.useState(true)

    // Helper function to check if a route is active
    const isActive = (path: string) => location.pathname === path
    const isParentActive = (paths: string[]) => paths.some(path => location.pathname.startsWith(path))

    // Auto-expand parent menus based on current route
    React.useEffect(() => {
        if (location.pathname.startsWith('/mutual-fund')) {
            setMfOpen(true)
        }
        if (location.pathname.startsWith('/edu-loan')) {
            setElOpen(true)
        }
    }, [location.pathname])

    return (
        <SidebarProvider>
            <div className="flex h-screen w-full flex-col">
                <Header />
                <div className="flex flex-1 overflow-hidden">
                    <UISidebar collapsible="offcanvas" side="left" variant="sidebar" className="bg-white relative z-[60]">
                        <SidebarContent className="overflow-y-auto p-0">
                    {/* Brand bar */}
                   
                    <SidebarGroup>
                      
                        <SidebarGroupContent>
                            <SidebarMenu>
                                <SidebarMenuItem>
                                    <SidebarMenuSubButton 
                                        href="/"
                                        className={cn(
                                            "transition-colors duration-200 h-12",
                                            isActive('/') && "bg-[#EAEEFD] text-[#2F52EB] font-semibold border-l-[5px] border-[#2F52EB]"
                                        )}
                                    >
                                        <Home />
                                        <span>Home</span>
                                    </SidebarMenuSubButton>
                                </SidebarMenuItem>
                            </SidebarMenu>
                        </SidebarGroupContent>
                    </SidebarGroup>

                    <SidebarGroup>
                        <SidebarGroupContent>
                            <SidebarMenu>
                                <SidebarMenuItem>
                                    <SidebarMenuButton 
                                        className={cn(
                                            "transition-colors duration-200 h-12",
                                            isParentActive(['/mutual-fund']) && " font-semibold text-[#2f52eb]  hover:bg-[#e6eeff] hover:text-[#2f52eb]"
                                        )}
                                    >
                                        {/* <img src={WalletIcon} alt="Wallet" className="w-5 h-5" /> */}
                                        <ChartLine />
                                        <span>Mutual funds</span>
                                    </SidebarMenuButton>
                                    <SidebarMenuAction onClick={() => setMfOpen((o) => !o)}>
                                        <ChevronDown className={cn(
                                            "transition-transform duration-200",
                                            mfOpen ? "rotate-180" : "rotate-0"
                                        )} />
                                    </SidebarMenuAction>
                                    {mfOpen && (
                                        <SidebarMenuSub>
                                            <SidebarMenuSubItem>
                                                <SidebarMenuSubButton 
                                                    href="/mutual-fund"
                                                    className={cn(
                                                        "transition-colors duration-200 h-12",
                                                        isActive('/mutual-fund') && "bg-[#EAEEFD] text-[#2F52EB] border-l-[5px] border-[#2F52EB]"
                                                    )}
                                                >
                                                    Dashboard
                                                </SidebarMenuSubButton>
                                            </SidebarMenuSubItem>
                                            <SidebarMenuSubItem>
                                                <SidebarMenuSubButton 
                                                    href="/mutual-fund/clients"
                                                    className={cn(
                                                        "transition-colors duration-200 h-12",
                                                        isActive('/mutual-fund/clients') && "bg-[#EAEEFD] text-[#2F52EB] border-l-[5px] border-[#2F52EB]"
                                                    )}
                                                >
                                                    Clients
                                                </SidebarMenuSubButton>
                                            </SidebarMenuSubItem>
                                            <SidebarMenuSubItem>
                                                <SidebarMenuSubButton 
                                                    href="/mutual-fund/proposal"
                                                    className={cn(
                                                        "transition-colors duration-200 h-12",
                                                        isActive('/mutual-fund/proposal') && "bg-[#EAEEFD] text-[#2F52EB] border-l-[5px] border-[#2F52EB]"
                                                    )}
                                                >
                                                    Proposal
                                                </SidebarMenuSubButton>
                                            </SidebarMenuSubItem>
                                            <SidebarMenuSubItem>
                                                <SidebarMenuSubButton 
                                                    href="/mutual-fund/transactions"
                                                    className={cn(
                                                        "transition-colors duration-200 h-12",
                                                        isActive('/mutual-fund/transactions') && "bg-[#EAEEFD] text-[#2F52EB] border-l-[5px] border-[#2F52EB]"
                                                    )}
                                                >
                                                    Transactions
                                                </SidebarMenuSubButton>
                                            </SidebarMenuSubItem>
                                            <SidebarMenuSubItem>
                                                <SidebarMenuSubButton 
                                                    href="/mutual-fund/earnings"
                                                    className={cn(
                                                        "transition-colors duration-200 h-12",
                                                        isActive('/mutual-fund/earnings') && "bg-[#EAEEFD] text-[#2F52EB] border-l-[5px] border-[#2F52EB]"
                                                    )}
                                                >
                                                    Earnings
                                                </SidebarMenuSubButton>
                                            </SidebarMenuSubItem>
                                            <SidebarMenuSubItem>
                                                <SidebarMenuSubButton 
                                                    href="/mutual-fund/payout"
                                                    className={cn(
                                                        "transition-colors duration-200 h-12",
                                                        isActive('/mutual-fund/payout') && "bg-[#EAEEFD] text-[#2F52EB] border-l-[5px] border-[#2F52EB]"
                                                    )}
                                                >
                                                    Payout
                                                </SidebarMenuSubButton>
                                            </SidebarMenuSubItem>
                                        </SidebarMenuSub>
                                    )}
                                </SidebarMenuItem>
                            </SidebarMenu>
                        </SidebarGroupContent>
                    </SidebarGroup>

                    <SidebarGroup>
                        <SidebarGroupContent>
                            <SidebarMenu>
                                <SidebarMenuItem>
                                    <SidebarMenuButton
                                        className={cn(
                                            "transition-colors duration-200 h-12",
                                            isParentActive(['/edu-loan']) && "font-semibold text-[#2f52eb] hover:bg-[#e6eeff] hover:text-[#2f52eb]"
                                        )}
                                    >
                                        {/* <img src={EducationIcon} alt="Education" className="w-5 h-5" /> */}
                                        <GraduationCap />
                                        <span>Education loans</span>
                                    </SidebarMenuButton>
                                    <SidebarMenuAction onClick={() => setElOpen((o) => !o)}>
                                        <ChevronDown className={cn(
                                            "transition-transform duration-200",
                                            elOpen ? "rotate-180" : "rotate-0"
                                        )} />
                                    </SidebarMenuAction>
                                    {elOpen && (
                                        <SidebarMenuSub>
                                            <SidebarMenuSubItem>
                                                <SidebarMenuSubButton 
                                                    href="/edu-loan"
                                                    className={cn(
                                                        "transition-colors duration-200 h-12",
                                                        isActive('/edu-loan') && "bg-[#EAEEFD] text-[#2F52EB] border-l-[5px] border-[#2F52EB]"
                                                    )}
                                                >
                                                    Dashboard
                                                </SidebarMenuSubButton>
                                            </SidebarMenuSubItem>
                                            <SidebarMenuSubItem>
                                                <SidebarMenuSubButton 
                                                    href="/edu-loan/clients"
                                                    className={cn(
                                                        "transition-colors duration-200 h-12",
                                                        isActive('/edu-loan/clients') && "bg-[#EAEEFD] text-[#2F52EB] border-l-[5px] border-[#2F52EB]"
                                                    )}
                                                >
                                                    Clients
                                                </SidebarMenuSubButton>
                                            </SidebarMenuSubItem>
                                            <SidebarMenuSubItem>
                                                <SidebarMenuSubButton 
                                                    href="/edu-loan/proposal"
                                                    className={cn(
                                                        "transition-colors duration-200 h-12",
                                                        isActive('/edu-loan/proposal') && "bg-[#EAEEFD] text-[#2F52EB] border-l-[5px] border-[#2F52EB]"
                                                    )}
                                                >
                                                    Proposal
                                                </SidebarMenuSubButton>
                                            </SidebarMenuSubItem>
                                            <SidebarMenuSubItem>
                                                <SidebarMenuSubButton 
                                                    href="/edu-loan/transactions"
                                                    className={cn(
                                                        "transition-colors duration-200 h-12",
                                                        isActive('/edu-loan/transactions') && "bg-[#EAEEFD] text-[#2F52EB] border-l-[5px] border-[#2F52EB]"
                                                    )}
                                                >
                                                    Transactions
                                                </SidebarMenuSubButton>
                                            </SidebarMenuSubItem>
                                            <SidebarMenuSubItem>
                                                <SidebarMenuSubButton 
                                                    href="/edu-loan/earnings"
                                                    className={cn(
                                                        "transition-colors duration-200 h-12",
                                                        isActive('/edu-loan/earnings') && "bg-[#EAEEFD] text-[#2F52EB] border-l-[5px] border-[#2F52EB]"
                                                    )}
                                                >
                                                    Earnings
                                                </SidebarMenuSubButton>
                                            </SidebarMenuSubItem>
                                            <SidebarMenuSubItem>
                                                <SidebarMenuSubButton 
                                                    href="/edu-loan/payout"
                                                    className={cn(
                                                        "transition-colors duration-200 h-12",
                                                        isActive('/edu-loan/payout') && "bg-[#EAEEFD] text-[#2F52EB] border-l-[5px] border-[#2F52EB]"
                                                    )}
                                                >
                                                    Payout
                                                </SidebarMenuSubButton>
                                            </SidebarMenuSubItem>
                                        </SidebarMenuSub>
                                    )}
                                </SidebarMenuItem>
                            </SidebarMenu>
                        </SidebarGroupContent>
                    </SidebarGroup>
                        </SidebarContent>
                        <SidebarFooter />
                        <SidebarRail />
                    </UISidebar>
                    
                    <SidebarInset className="flex-1 flex flex-col min-w-0 w-full">
                        <main className="flex-1 overflow-y-auto bg-[#f9faff]">
                            <AutoBreadcrumb />
                            <div className="py-4">
                                {children}
                            </div>
                        </main>
                    </SidebarInset>
                </div>
            </div>
        </SidebarProvider>
    )
}
