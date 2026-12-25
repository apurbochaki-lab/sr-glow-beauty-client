import { getSessionServer } from "@/lib/sessions/session-server";
import Image from "next/image";
import Link from "next/link";

export default async function DashboardHeader() {
    const user = await getSessionServer();
    const role = user?.role || "customer";

    return (
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-[#EBC9D0]/60 flex items-center justify-between px-4 sm:px-6 shrink-0 z-10 shadow-sm">

            {/* Left Title / Mobile Spacer */}
            <div className="pl-12 md:pl-0">
                <h1 className="font-playfair font-semibold text-base sm:text-lg text-[#30232B]">
                    {role === "admin" ? "Admin Control Panel" : "Customer Dashboard"}
                </h1>
            </div>

            {/* Right User Info */}
            <div className="flex items-center gap-3 sm:gap-4">
                {/* Role Badge */}
                <span
                    className={`hidden sm:inline-flex items-center px-3 py-1 rounded-full text-xs font-dm-sans font-semibold capitalize border ${role === "admin"
                            ? "bg-[#762D49]/10 text-[#762D49] border-[#762D49]/30"
                            : "bg-[#B98A52]/15 text-[#8A6230] border-[#B98A52]/30"
                        }`}
                >
                    {role}
                </span>

                {/* User Profile Link */}
                <Link
                    href={`/dashboard/${role}/profile`}
                    className="flex items-center gap-2.5 group"
                >
                    {/* <div className="text-right hidden xs:block">
                        <p className="text-xs font-semibold text-[#30232B] leading-tight group-hover:text-[#762D49] transition-colors">
                            {user?.name || "User"}
                        </p>
                        <p className="text-[10px] text-[#30232B]/60 truncate max-w-[120px]">
                            {user?.email}
                        </p>
                    </div> */}
                    <div className="w-9 h-9 rounded-full border-2 border-[#B98A52]/50 overflow-hidden bg-[#F4E3E3] flex items-center justify-center shadow-sm group-hover:border-[#762D49] transition-colors">
                        {user?.image ? (
                            <Image
                                src={user.image}
                                width={200}
                                height={200}
                                alt={user.name || "Profile"}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <span className="text-sm font-bold text-[#762D49]">
                                {user?.name?.charAt(0)?.toUpperCase() || "U"}
                            </span>
                        )}
                    </div>
                </Link>
            </div>
        </header>
    );
}