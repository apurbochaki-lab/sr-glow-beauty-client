import { Suspense } from "react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";

export default function DashboardLayout({ children }) {
    return (
        <div className="flex h-screen w-full overflow-hidden bg-[#FAF6F0] text-[#30232B] selection:bg-[#762D49]/20">

            {/* Sidebar with Suspense */}
            <Suspense fallback={<SidebarSkeleton />}>
                <DashboardSidebar />
            </Suspense>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col h-full min-w-0 overflow-hidden relative">

                {/* Subtle Background Glow */}
                <div className="absolute top-0 right-0 w-[500px] h-[300px] bg-[#EBC9D0]/40 rounded-full blur-[120px] pointer-events-none -z-10" />

                {/* Top Header with Suspense */}
                <Suspense fallback={<HeaderSkeleton />}>
                    <DashboardHeader />
                </Suspense>

                {/* Page Content */}
                <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto bg-[#FAF6F0]">
                    {children}
                </main>
            </div>
        </div>
    );
}

/* ---------------------------------- */
/* Skeletons (UI Layout Match)        */
/* ---------------------------------- */
function SidebarSkeleton() {
    return (
        <div className="hidden md:flex flex-col justify-between p-5 border-r border-[#B98A52]/20 w-64 lg:w-72 bg-[#30232B] shrink-0 animate-pulse">
            <div>
                <div className="pb-8 pt-2 px-1 border-b border-[#EBC9D0]/10 mb-6 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/10" />
                    <div className="space-y-1.5">
                        <div className="h-5 w-24 rounded bg-white/10" />
                        <div className="h-2.5 w-20 rounded bg-white/5" />
                    </div>
                </div>
                <div className="flex flex-col gap-2.5">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="h-11 w-full rounded-xl bg-white/5" />
                    ))}
                </div>
            </div>
            <div className="h-14 w-full rounded-xl bg-white/5" />
        </div>
    );
}

function HeaderSkeleton() {
    return (
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-[#EBC9D0]/60 flex items-center justify-between px-4 sm:px-6 shrink-0 z-10 shadow-sm animate-pulse">
            <div className="pl-12 md:pl-0 h-5 w-40 rounded bg-[#30232B]/10" />
            <div className="flex items-center gap-3 sm:gap-4">
                <div className="hidden sm:block h-6 w-16 rounded-full bg-[#762D49]/10" />
                <div className="flex items-center gap-2.5">
                    <div className="hidden xs:block space-y-1 text-right">
                        <div className="h-3 w-20 rounded bg-[#30232B]/15 ml-auto" />
                        <div className="h-2.5 w-28 rounded bg-[#30232B]/10 ml-auto" />
                    </div>
                    <div className="w-9 h-9 rounded-full bg-[#F4E3E3]" />
                </div>
            </div>
        </header>
    );
}