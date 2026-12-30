
"use client";

import { useState } from "react";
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
    Mail,
    Phone,
    ShieldCheck,
    Info,
} from "lucide-react";

type AccountUser = {
    name: string;
    email: string;
};

type Tab =
    | "dashboard"
    | "profile"
    | "orders"
    | "addresses"
    | "security"
    | "support";

const menuItems: {
    id: Tab;
    name: string;
    icon: typeof LayoutDashboard;
}[] = [
        { id: "dashboard", name: "Dashboard", icon: LayoutDashboard },
        { id: "profile", name: "My Profile", icon: UserRound },
        { id: "orders", name: "My Orders", icon: Package },
        { id: "addresses", name: "My Addresses", icon: MapPin },
        { id: "security", name: "Security", icon: LockKeyhole },
        { id: "support", name: "Help & Support", icon: Headset },
    ];

export default function UserDashboard({
    user,
}: {
    user: AccountUser;
}) {
    const [activeTab, setActiveTab] = useState<Tab>("dashboard");

    const initial =
        user?.name?.trim()?.charAt(0)?.toUpperCase() || "U";

    return (
        <main className="min-h-screen bg-[#f8f8f4] text-[#252b27]">

            {/* PAGE HEADING */}
            <section className="mx-auto max-w-7xl px-5 pb-8 pt-10">
                <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-[#065617]">
                    CUSTOMER ACCOUNT
                </p>

                <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                    My Account
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                    Welcome back, {user?.name}. Manage your account from one place.
                </p>
            </section>

            <section className="mx-auto grid max-w-7xl gap-7 px-5 pb-16 lg:grid-cols-[255px_minmax(0,1fr)]">

                {/* SIDEBAR */}
                <aside className="h-fit overflow-hidden rounded-2xl border border-gray-200 bg-white lg:sticky lg:top-6">

                    <div className="border-b border-gray-100 p-5">
                        <div className="flex items-center gap-3">

                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#eaf2e9] text-lg font-semibold text-[#065617]">
                                {initial}
                            </div>

                            <div className="min-w-0">
                                <p className="truncate text-sm font-semibold">
                                    {user?.name}
                                </p>

                                <p className="truncate text-xs text-gray-500">
                                    {user?.email}
                                </p>
                            </div>

                        </div>
                    </div>

                    <nav aria-label="Account sections" className="space-y-1 p-3">

                        {menuItems.map((item) => {
                            const Icon = item.icon;
                            const active = activeTab === item.id;

                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => setActiveTab(item.id)}
                                    aria-current={active ? "page" : undefined}
                                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm transition ${active
                                        ? "bg-[#eaf2e9] font-semibold text-[#065617]"
                                        : "text-gray-600 hover:bg-gray-50 hover:text-[#065617]"
                                        }`}
                                >
                                    <Icon size={18} strokeWidth={1.8} />

                                    <span>{item.name}</span>

                                    {active && (
                                        <ChevronRight
                                            size={16}
                                            className="ml-auto"
                                        />
                                    )}
                                </button>
                            );
                        })}

                    </nav>

                    {/* LOGOUT */}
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

                {/* MAIN CONTENT */}
                <div className="min-w-0">

                    {/* DASHBOARD */}
                    {activeTab === "dashboard" && (
                        <div className="space-y-6">

                            <section className="relative overflow-hidden rounded-2xl bg-[#065617] p-7 text-white sm:p-10">

                                <div className="relative z-10 max-w-xl">

                                    <div className="mb-4 flex items-center gap-2 text-sm text-green-100">
                                        <Leaf size={17} />
                                        Your HEALTHY9 account
                                    </div>

                                    <h2 className="text-2xl font-semibold leading-snug sm:text-3xl">
                                        Your wellness journey starts here.
                                    </h2>

                                    <p className="mt-3 max-w-md text-sm leading-6 text-green-100">
                                        Explore our products and manage your purchases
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

                            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">

                                {[
                                    {
                                        title: "My Orders",
                                        description: "View purchases and delivery updates.",
                                        icon: Package,
                                        tab: "orders" as Tab,
                                    },
                                    {
                                        title: "My Profile",
                                        description: "Review your registered information.",
                                        icon: UserRound,
                                        tab: "profile" as Tab,
                                    },
                                    {
                                        title: "Help & Support",
                                        description: "Get help with your account or order.",
                                        icon: Headset,
                                        tab: "support" as Tab,
                                    },
                                ].map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <button
                                            key={item.title}
                                            type="button"
                                            onClick={() => setActiveTab(item.tab)}
                                            className="group rounded-xl border border-gray-200 bg-white p-5 text-left transition hover:-translate-y-0.5 hover:border-[#065617]/40 hover:shadow-sm"
                                        >
                                            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf2e9] text-[#065617]">
                                                <Icon size={21} />
                                            </div>

                                            <h3 className="font-semibold">
                                                {item.title}
                                            </h3>

                                            <p className="mt-2 text-sm leading-5 text-gray-500">
                                                {item.description}
                                            </p>

                                            <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-[#065617]">
                                                View details
                                                <ArrowRight size={15} />
                                            </div>
                                        </button>
                                    );
                                })}

                            </section>

                            <section className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">

                                <h2 className="text-lg font-semibold">
                                    Account Overview
                                </h2>

                                <div className="mt-5 grid gap-4 sm:grid-cols-2">

                                    <Detail
                                        label="Account name"
                                        value={user?.name}
                                    />

                                    <Detail
                                        label="Registered email"
                                        value={user?.email}
                                    />

                                </div>

                            </section>

                        </div>
                    )}

                    {/* PROFILE */}
                    {activeTab === "profile" && (
                        <Panel
                            icon={<UserRound size={23} />}
                            title="Personal Information"
                            description="Your registered account details."
                        >

                            <div className="grid gap-5 sm:grid-cols-2">

                                <Detail
                                    label="Full Name"
                                    value={user?.name}
                                />

                                <Detail
                                    label="Email Address"
                                    value={user?.email}
                                />

                                <Detail
                                    label="Mobile Number"
                                    value="Not available in your account profile"
                                />

                                <Detail
                                    label="Account Type"
                                    value="Customer Account"
                                />

                            </div>

                            <Notice>
                                Your name and email are taken from your registered
                                account. Mobile number and delivery details can be
                                entered during checkout. They are not currently stored
                                in your account profile.
                            </Notice>

                        </Panel>
                    )}

                    {/* ORDERS */}
                    {activeTab === "orders" && (
                        <Panel
                            icon={<Package size={23} />}
                            title="My Orders"
                            description="Review your purchases, payment status and delivery progress."
                        >

                            <EmptyState
                                icon={<ShoppingBag size={32} />}
                                title="Order history is not connected yet"
                                description="Your orders will appear here once the customer orders API and order-history view are connected."
                                action={
                                    <Link
                                        href="/shop"
                                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#065617] hover:underline"
                                    >
                                        Start Shopping
                                        <ArrowRight size={16} />
                                    </Link>
                                }
                            />

                        </Panel>
                    )}

                    {/* ADDRESSES */}
                    {activeTab === "addresses" && (
                        <Panel
                            icon={<MapPin size={23} />}
                            title="My Addresses"
                            description="Manage the addresses used for your deliveries."
                        >

                            <EmptyState
                                icon={<MapPin size={32} />}
                                title="No saved addresses"
                                description="Your current account system does not store saved addresses. You can enter your delivery address during checkout."
                                action={
                                    <Link
                                        href="/checkout"
                                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#065617] hover:underline"
                                    >
                                        Go to Checkout
                                        <ArrowRight size={16} />
                                    </Link>
                                }
                            />

                        </Panel>
                    )}

                    {/* WISHLIST */}
                    {/* {activeTab === "wishlist" && (
                        <Panel
                            icon={<Heart size={23} />}
                            title="My Wishlist"
                            description="Keep your favourite HEALTHY9 products in one place."
                        >

                            <EmptyState
                                icon={<Heart size={32} />}
                                title="Wishlist is not connected yet"
                                description="Wishlist items will appear here after wishlist storage and its API are implemented."
                                action={
                                    <Link
                                        href="/shop"
                                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#065617] hover:underline"
                                    >
                                        Browse Products
                                        <ArrowRight size={16} />
                                    </Link>
                                }
                            />

                        </Panel>
                    )} */}

                    {/* SECURITY */}
                    {activeTab === "security" && (
                        <Panel
                            icon={<LockKeyhole size={23} />}
                            title="Security"
                            description="Information about your account access and security."
                        >

                            <div className="rounded-xl border border-[#dfe4da] bg-[#f8f8f4] p-5">

                                <div className="flex items-start gap-3">

                                    <ShieldCheck
                                        className="mt-0.5 shrink-0 text-[#065617]"
                                        size={22}
                                    />

                                    <div>
                                        <h3 className="text-sm font-semibold">
                                            Account Sign-in
                                        </h3>

                                        <p className="mt-1 text-sm leading-6 text-gray-600">
                                            You are viewing a protected customer account.
                                            Sign out when using a shared device.
                                        </p>
                                    </div>

                                </div>

                            </div>

                            <div className="mt-4 rounded-xl border border-gray-200 p-5">

                                <h3 className="text-sm font-semibold">
                                    Password Management
                                </h3>

                                <p className="mt-1 text-sm leading-6 text-gray-500">
                                    A change-password or reset-password option is not
                                    connected to this account page yet.
                                </p>

                            </div>

                        </Panel>
                    )}

                    {/* SUPPORT */}
                    {activeTab === "support" && (
                        <Panel
                            icon={<Headset size={23} />}
                            title="Help & Support"
                            description="Need assistance with an order or your account?"
                        >

                            <div className="grid gap-4 sm:grid-cols-2">

                                <div className="rounded-xl border border-gray-200 p-5">

                                    <Mail
                                        className="text-[#065617]"
                                        size={22}
                                    />

                                    <h3 className="mt-3 text-sm font-semibold">
                                        Contact Support
                                    </h3>

                                    <p className="mt-2 text-sm leading-6 text-gray-500">
                                        Send your query through the HEALTHY9 contact page.
                                    </p>

                                    <Link
                                        href="/contact"
                                        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#065617] hover:underline"
                                    >
                                        Contact Us
                                        <ArrowRight size={15} />
                                    </Link>

                                </div>

                                <div className="rounded-xl border border-gray-200 p-5">

                                    <Phone
                                        className="text-[#065617]"
                                        size={22}
                                    />

                                    <h3 className="mt-3 text-sm font-semibold">
                                        Order Assistance
                                    </h3>

                                    <p className="mt-2 text-sm leading-6 text-gray-500">
                                        For delivery or payment queries, use the contact
                                        page and include your order number if you have one.
                                    </p>

                                </div>

                            </div>

                            <Notice>
                                Support email address and phone number have not been
                                added here because verified contact details were not
                                present in the supplied account page.
                            </Notice>

                        </Panel>
                    )}

                </div>
            </section>

            {/* FOOTER */}
            {/* <footer className="border-t border-gray-200 bg-white px-5 py-7 text-center text-xs text-gray-500">
                © {new Date().getFullYear()} HEALTHY9. All rights reserved.
            </footer> */}

        </main>
    );
}

/* REUSABLE COMPONENTS */

function Panel({
    icon,
    title,
    description,
    children,
}: {
    icon: React.ReactNode;
    title: string;
    description: string;
    children: React.ReactNode;
}) {
    return (
        <section className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">

            <div className="mb-7 flex items-start gap-3 border-b border-gray-100 pb-6">

                <div className="mt-0.5 text-[#065617]">
                    {icon}
                </div>

                <div>
                    <h2 className="text-xl font-semibold">
                        {title}
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        {description}
                    </p>
                </div>

            </div>

            {children}

        </section>
    );
}

function Detail({
    label,
    value,
}: {
    label: string;
    value: string;
}) {
    return (
        <div className="rounded-xl bg-[#f8f8f4] p-5">

            <p className="text-xs text-gray-500">
                {label}
            </p>

            <p className="mt-2 break-words text-sm font-medium">
                {value || "Not provided"}
            </p>

        </div>
    );
}

function Notice({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="mt-6 flex gap-3 rounded-xl border border-[#dfe4da] bg-[#f8f8f4] p-4 text-sm leading-6 text-gray-600">

            <Info
                size={19}
                className="mt-0.5 shrink-0 text-[#065617]"
            />

            <p>{children}</p>

        </div>
    );
}

function EmptyState({
    icon,
    title,
    description,
    action,
}: {
    icon: React.ReactNode;
    title: string;
    description: string;
    action?: React.ReactNode;
}) {
    return (
        <div className="rounded-xl bg-[#f8f8f4] px-5 py-12 text-center">

            <div className="mx-auto flex justify-center text-gray-400">
                {icon}
            </div>

            <h3 className="mt-4 font-semibold">
                {title}
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
                {description}
            </p>

            {action && (
                <div className="mt-5">
                    {action}
                </div>
            )}

        </div>
    );
}
