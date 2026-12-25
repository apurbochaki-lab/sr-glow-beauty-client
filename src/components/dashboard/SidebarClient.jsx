'use client';

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Bars,
    House,
    Person,
    ShoppingBag,
    Heart,
    Star,
    Layers,
    SquarePlus,
    Persons,
    ChartBar,
    Comment,
    ArrowRightFromSquare,
    Sparkles
} from "@gravity-ui/icons";
import { Button, Drawer } from "@heroui/react";

export default function SidebarClient({ role = "customer", user }) {
    const pathname = usePathname();

    // Role-based Navigation Links for SR Glow Beauty
    const dashboardNavLinks = {
        customer: [
            { icon: House, label: "Home", href: "/" },
            { icon: ShoppingBag, label: "My Orders", href: "/dashboard/customer/my-orders" },
            { icon: Heart, label: "My Wishlist", href: "/dashboard/customer/wishlist" },
            { icon: Comment, label: "My Reviews", href: "/dashboard/customer/my-reviews" },
            { icon: Person, label: "My Profile", href: "/dashboard/customer/my-profile" },
        ],
        admin: [
            { icon: House, label: "Home", href: "/dashboard/admin" },
            { icon: ChartBar, label: "Overview", href: "/dashboard/admin/overview" },
            { icon: Layers, label: "All Products", href: "/dashboard/admin/all-products" },
            { icon: SquarePlus, label: "Add Product", href: "/dashboard/admin/add-product" },
            { icon: ShoppingBag, label: "All Orders", href: "/dashboard/admin/all-orders" },
            { icon: Persons, label: "All Customers", href: "/dashboard/admin/all-customers" },
            { icon: Star, label: "Reviews", href: "/dashboard/admin/reviews" },
            { icon: Person, label: "My Profile", href: "/dashboard/admin/profile" },
        ],
    };

    const navItems = dashboardNavLinks[role] || dashboardNavLinks.customer;

    // Reusable Nav List UI
    const NavLinks = ({ isMobile = false }) => (
        <div className="flex flex-col gap-1.5">
            {navItems.map((item) => {
                const isActive = pathname === item.href;

                return (
                    <Link
                        href={item.href}
                        key={item.label}
                        className={`group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${isActive
                                ? "bg-gradient-to-r from-[#762D49] to-[#5E223B] text-[#FAF6F0] shadow-md shadow-[#762D49]/25 border-l-4 border-[#B98A52]"
                                : "text-[#EBC9D0]/80 hover:bg-white/5 hover:text-[#FAF6F0] border-l-4 border-transparent"
                            }`}
                    >
                        <item.icon
                            className={`size-5 transition-transform duration-200 group-hover:scale-110 ${isActive ? "text-[#B98A52]" : "text-[#EBC9D0]/70 group-hover:text-[#B98A52]"
                                }`}
                        />
                        <span>{item.label}</span>
                    </Link>
                );
            })}
        </div>
    );

    // Reusable Brand Logo
    const BrandLogo = ({ compact = false }) => (
        <Link href="/" className="flex items-center gap-3 group">
            <div
                className={`${compact ? "w-9 h-9" : "w-10 h-10"
                    } rounded-xl bg-gradient-to-br from-[#762D49] to-[#3B1E2E] border border-[#B98A52]/40 flex items-center justify-center shadow-lg group-hover:scale-105 transition-all duration-300`}
            >
                <Sparkles className="text-[#FAF6F0]" size={20} />
            </div>
            <div className="flex flex-col">
                <span className={`font-playfair font-bold tracking-wide text-[#FAF6F0] ${compact ? "text-xl" : "text-2xl"}`}>
                    SR <span className="text-[#B98A52]">Glow</span>
                </span>
                <span className="text-[9px] uppercase tracking-[0.2em] text-[#EBC9D0]/70">
                    Your Beauty Ritual
                </span>
            </div>
        </Link>
    );

    return (
        <Drawer>
            {/* Mobile Hamburger Button */}
            <div className="md:hidden absolute top-3 left-4 z-50">
                <Button
                    isIconOnly
                    aria-label="Open Menu"
                    className="bg-[#30232B] border border-[#B98A52]/40 text-[#FAF6F0] hover:bg-[#762D49] min-w-10 h-10 rounded-xl shadow-md"
                    variant="flat"
                >
                    <Bars size={20} />
                </Button>
            </div>

            {/* Desktop Sidebar */}
            <nav className="hidden md:flex flex-col justify-between p-5 border-r border-[#B98A52]/20 w-64 lg:w-72 bg-[#30232B] text-[#FAF6F0] shrink-0 shadow-xl z-20">

                <div>
                    {/* Brand */}
                    <div className="pb-8 pt-2 px-1 border-b border-[#EBC9D0]/10 mb-6">
                        <BrandLogo/>
                    </div>

                    {/* Links */}
                    <NavLinks />
                </div>

                {/* Bottom User Info / Logout Placeholder */}
                <div className="pt-4 border-t border-[#EBC9D0]/10">
                    <div className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-white/5 border border-[#EBC9D0]/10">
                        <div className="min-w-0">
                            <p className="text-xs font-semibold text-[#FAF6F0] truncate">
                                {user?.name || "User"}
                            </p>
                            <p className="text-[10px] text-[#B98A52] capitalize">
                                {role} Account
                            </p>
                        </div>
                        <Link
                            href="/"
                            title="Back to Store"
                            className="p-2 rounded-lg text-[#EBC9D0]/70 hover:text-[#FAF6F0] hover:bg-[#762D49] transition-colors"
                        >
                            <ArrowRightFromSquare size={16} />
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Mobile Drawer */}
            <Drawer.Backdrop className="bg-black/70 backdrop-blur-sm z-[100]">
                <Drawer.Content
                    placement="left"
                    className="!bg-[#30232B] border-r border-[#B98A52]/30 w-72 h-full !text-[#FAF6F0] !m-0 !p-0 shadow-2xl"
                >
                    <Drawer.Dialog className="h-full w-full bg-[#30232B] !m-0 !p-0 rounded-none flex flex-col">

                        {/* Drawer Header */}
                        <div className="flex items-center justify-between border-b border-[#EBC9D0]/10 px-5 py-4">
                            <BrandLogo compact />
                            <Drawer.CloseTrigger className="text-[#EBC9D0] hover:bg-[#762D49] hover:text-white rounded-lg p-1.5 transition-colors" />
                        </div>

                        {/* Drawer Body */}
                        <Drawer.Body className="p-4 bg-[#30232B] flex-1 overflow-y-auto">
                            <NavLinks isMobile />
                        </Drawer.Body>
                    </Drawer.Dialog>
                </Drawer.Content>
            </Drawer.Backdrop>
        </Drawer>
    );
}