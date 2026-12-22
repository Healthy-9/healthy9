
import { Suspense } from "react";
import { redirect } from "next/navigation";
import Link from "next/link";
import {
    LayoutDashboard,
    UserRound,
    Package,
    MapPin,
    Heart,
    LockKeyhole,
    Headset,
    ShoppingBag,
    ArrowRight,
    Leaf,
    ChevronRight,
    LogOut,
} from "lucide-react";

import { getSessionUser } from "@/lib/auth";

async function AccountContent() {
    const user = await getSessionUser();

    if (!user) {
        redirect("/login");
    }

    const menuItems = [
        { name: "Dashboard", href: "#dashboard", icon: LayoutDashboard },
        { name: "My Profile", href: "#profile", icon: UserRound },
        { name: "My Orders", href: "#orders", icon: Package },
        { name: "My Addresses", href: "#addresses", icon: MapPin },
        { name: "Wishlist", href: "#wishlist", icon: Heart },
        { name: "Security", href: "#security", icon: LockKeyhole },
        { name: "Help & Support", href: "#support", icon: Headset },
    ];

    return (
        <main className="min-h-screen bg-[#f8f8f4] text-[#252b27]">
            {/* Header */}
          

            {/* Heading */}
            <section className="mx-auto max-w-7xl px-5 pb-8 pt-10">
                <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-[#065617]">
                    CUSTOMER ACCOUNT
                </p>

                <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                    My Account
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                    Welcome back, {user.name}. Manage your account and orders here.
                </p>
            </section>

            {/* Dashboard */}
            <section className="mx-auto grid max-w-7xl gap-7 px-5 pb-16 lg:grid-cols-[255px_1fr]">

                {/* Sidebar */}
                <aside className="h-fit overflow-hidden rounded-2xl border border-gray-200 bg-white">
                    <div className="border-b border-gray-100 p-5">
                        <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#eaf2e9] text-lg font-semibold text-[#065617]">
                                {user.name.charAt(0).toUpperCase()}
                            </div>

                            <div className="min-w-0">
                                <p className="truncate text-sm font-semibold">
                                    {user.name}
                                </p>
                                <p className="truncate text-xs text-gray-500">
                                    {user.email}
                                </p>
                            </div>
                        </div>
                    </div>

                    <nav className="space-y-1 p-3">
                        {menuItems.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${index === 0
                                            ? "bg-[#eaf2e9] font-semibold text-[#065617]"
                                            : "text-gray-600 hover:bg-gray-50 hover:text-[#065617]"
                                        }`}
                                >
                                    <Icon size={18} strokeWidth={1.8} />
                                    {item.name}

                                    {index === 0 && (
                                        <ChevronRight size={16} className="ml-auto" />
                                    )}
                                </a>
                            );
                        })}
                    </nav>

                    {/* Logout */}
                    <div className="border-t border-gray-100 p-4">
                        <form action="/api/auth/logout" method="POST">
                            <button
                                type="submit"
                                className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50"
                            >
                                <LogOut size={18} />
                                Logout
                            </button>
                        </form>
                    </div>
                </aside>

                {/* Main Content */}
                <div className="min-w-0 space-y-7">

                    {/* Welcome Banner */}
                    <section
                        id="dashboard"
                        className="relative scroll-mt-24 overflow-hidden rounded-2xl bg-[#065617] p-7 text-white sm:p-10"
                    >
                        <div className="relative z-10 max-w-xl">
                            <div className="mb-4 flex items-center gap-2 text-sm text-green-100">
                                <Leaf size={17} />
                                Your HEALTHY9 account
                            </div>

                            <h2 className="text-2xl font-semibold leading-snug sm:text-3xl">
                                Your wellness journey starts here.
                            </h2>

                            <p className="mt-3 max-w-md text-sm leading-6 text-green-100">
                                Explore our products and keep track of your purchases
                                from your personal account.
                            </p>

                            <Link
                                href="/shop"
                                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#065617] transition hover:bg-green-50"
                            >
                                Explore Products
                                <ArrowRight size={16} />
                            </Link>
                        </div>

                        <div className="absolute -right-12 -top-16 h-64 w-64 rounded-full border border-white/10" />
                        <div className="absolute -bottom-28 right-20 h-64 w-64 rounded-full border border-white/10" />
                    </section>

                    {/* Quick Access */}
                    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        {[
                            {
                                title: "My Orders",
                                description: "View your purchases and delivery status.",
                                icon: Package,
                                href: "#orders",
                            },
                            {
                                title: "My Addresses",
                                description: "Manage your delivery addresses.",
                                icon: MapPin,
                                href: "#addresses",
                            },
                            {
                                title: "My Profile",
                                description: "View your personal information.",
                                icon: UserRound,
                                href: "#profile",
                            },
                        ].map((item) => {
                            const Icon = item.icon;

                            return (
                                <a
                                    key={item.title}
                                    href={item.href}
                                    className="group rounded-xl border border-gray-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#065617]/40 hover:shadow-sm"
                                >
                                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf2e9] text-[#065617]">
                                        <Icon size={21} />
                                    </div>

                                    <h3 className="font-semibold">{item.title}</h3>

                                    <p className="mt-2 text-sm leading-5 text-gray-500">
                                        {item.description}
                                    </p>

                                    <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-[#065617]">
                                        View details <ArrowRight size={15} />
                                    </div>
                                </a>
                            );
                        })}
                    </section>

                    {/* Orders */}
                    <section
                        id="orders"
                        className="scroll-mt-24 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-semibold">Recent Orders</h2>
                                <p className="mt-1 text-sm text-gray-500">
                                    Your latest purchases.
                                </p>
                            </div>
                            <Package className="text-[#065617]" size={24} />
                        </div>

                        <div className="mt-7 rounded-xl bg-[#f8f8f4] px-5 py-10 text-center">
                            <Package className="mx-auto text-gray-400" size={34} />

                            <h3 className="mt-4 font-semibold">No orders yet</h3>

                            <p className="mx-auto mt-2 max-w-sm text-sm text-gray-500">
                                Once you place an order, your order details and delivery
                                updates will appear here.
                            </p>

                            <Link
                                href="/shop"
                                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#065617] hover:underline"
                            >
                                Start shopping <ArrowRight size={16} />
                            </Link>
                        </div>
                    </section>

                    {/* Profile */}
                    <section
                        id="profile"
                        className="scroll-mt-24 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-semibold">
                                    Personal Information
                                </h2>
                                <p className="mt-1 text-sm text-gray-500">
                                    Your registered account details.
                                </p>
                            </div>

                            <UserRound className="text-[#065617]" size={24} />
                        </div>

                        <div className="mt-7 grid gap-6 sm:grid-cols-2">
                            <div>
                                <p className="text-xs text-gray-500">Full Name</p>
                                <p className="mt-2 text-sm font-medium">{user.name}</p>
                            </div>

                            <div>
                                <p className="text-xs text-gray-500">Email Address</p>
                                <p className="mt-2 break-all text-sm font-medium">
                                    {user.email}
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Addresses */}
                    <section
                        id="addresses"
                        className="scroll-mt-24 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8"
                    >
                        <div className="flex items-center gap-3">
                            <MapPin className="text-[#065617]" size={23} />
                            <div>
                                <h2 className="text-xl font-semibold">My Addresses</h2>
                                <p className="mt-1 text-sm text-gray-500">
                                    Manage your delivery addresses.
                                </p>
                            </div>
                        </div>

                        <div className="mt-6 flex items-center gap-4 rounded-xl bg-[#f8f8f4] p-5">
                            <MapPin className="shrink-0 text-gray-400" size={25} />
                            <div>
                                <p className="text-sm font-medium">No saved addresses</p>
                                <p className="mt-1 text-xs text-gray-500">
                                    Your saved delivery addresses will appear here.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Wishlist */}
                    <section
                        id="wishlist"
                        className="scroll-mt-24 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8"
                    >
                        <div className="flex items-center gap-3">
                            <Heart className="text-[#065617]" size={23} />
                            <div>
                                <h2 className="text-xl font-semibold">My Wishlist</h2>
                                <p className="mt-1 text-sm text-gray-500">
                                    Your favourite products.
                                </p>
                            </div>
                        </div>

                        <p className="mt-5 rounded-xl bg-[#f8f8f4] p-5 text-sm text-gray-500">
                            Products saved to your wishlist will appear here.
                        </p>
                    </section>

                    {/* Security */}
                    <section
                        id="security"
                        className="scroll-mt-24 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8"
                    >
                        <div className="flex items-center gap-3">
                            <LockKeyhole className="text-[#065617]" size={23} />
                            <div>
                                <h2 className="text-xl font-semibold">Security</h2>
                                <p className="mt-1 text-sm text-gray-500">
                                    Manage your password and account security.
                                </p>
                            </div>
                        </div>

                        <p className="mt-5 rounded-xl bg-[#f8f8f4] p-5 text-sm text-gray-500">
                            Password management will be available here.
                        </p>
                    </section>

                    {/* Support */}
                    <section
                        id="support"
                        className="scroll-mt-24 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8"
                    >
                        <div className="flex items-center gap-3">
                            <Headset className="text-[#065617]" size={23} />
                            <div>
                                <h2 className="text-xl font-semibold">Help & Support</h2>
                                <p className="mt-1 text-sm text-gray-500">
                                    We are here to help you.
                                </p>
                            </div>
                        </div>

                        <Link
                            href="/contact"
                            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#065617] hover:underline"
                        >
                            Contact Support <ArrowRight size={16} />
                        </Link>
                    </section>

                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-gray-200 bg-white px-5 py-7 text-center text-xs text-gray-500">
                © {new Date().getFullYear()} HEALTHY9. All rights reserved.
            </footer>
        </main>
    );
}

export default function AccountPage() {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen bg-[#f8f8f4] p-8 text-sm text-gray-500">
                    Loading account...
                </div>
            }
        >
            <AccountContent />
        </Suspense>
    );
}
