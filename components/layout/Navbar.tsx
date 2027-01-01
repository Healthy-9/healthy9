
"use client";

import { useState, useRef, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Search,
  UserRound,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  LogIn,
  UserPlus,
  LogOut,
} from "lucide-react";
const shopMenuItems = [
  { name: "All Products", slug: "/shop" },
  { name: "Marine Collagen Mango", slug: "/shop/marine-collagen-mango" },
  { name: "Marine Collagen Strawberry", slug: "/shop/marine-collagen-strawberry" },
  { name: "Pure Marine Collagen", slug: "/shop/pure-marine-collagen" },
];

const navigationItems = [
  { name: "Home", slug: "/" },
  { name: "About Us", slug: "/about-us" },
  { name: "Journal", slug: "/journal" },
  { name: "Contact", slug: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const pathname = usePathname();

  const router = useRouter();

  const [session, setSession] = useState<
    "loading" | "guest" | "customer" | "admin"
  >("loading");

  const shopRef = useRef<HTMLDivElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);

  // Close desktop dropdowns when clicking outside
  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      const target = event.target as Node;

      if (shopRef.current && !shopRef.current.contains(target)) {
        setShopOpen(false);
      }

      if (accountRef.current && !accountRef.current.contains(target)) {
        setAccountOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);



  useEffect(() => {
    let active = true;

    async function checkSession() {
      try {
        const response = await fetch("/api/auth/session", {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        });

        const data = await response.json();

        if (!active) return;

        if (data.authenticated && data.role === "admin") {
          setSession("admin");
        } else if (data.authenticated && data.role === "customer") {
          setSession("customer");
        } else {
          setSession("guest");
        }
      } catch {
        if (active) setSession("guest");
      }
    }

    checkSession();

    window.addEventListener("focus", checkSession);

    return () => {
      active = false;
      window.removeEventListener("focus", checkSession);
    };
  }, [pathname]);


  const handleLogout = async () => {
    try {
      const endpoint =
        session === "admin"
          ? "/api/admin/logout"
          : "/api/auth/logout";

      const response = await fetch(endpoint, {
        method: "POST",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Logout failed");
      }

      setSession("guest");
      setAccountOpen(false);
      setMobileOpen(false);

      router.refresh();
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMobileMenu = () => {
    setMobileOpen(false);
  };

  return (
    <>
      {/* Announcement Bar */}
      <div className="relative z-[51] bg-[#065617] px-4 py-2 text-center text-xs tracking-wide text-white">
        Discover a healthier lifestyle with HEALTHY9.
        <Link
          href="/shop"
          className="ml-2 font-semibold underline underline-offset-4"
        >
          Shop Now
        </Link>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 border-b border-[#e9e9e2] bg-[#f8f8f4]">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 md:px-10">

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0"
            onClick={closeMobileMenu}
          >
            <img
              src="/images/healthy9-logo.png"
              alt="HEALTHY9"
              className="h-[56px] w-[80px] bg-blak object-contain"
            />
            <img
              src="/images/LogoName.webp"
              alt="HEALTHY9"
              className="h-[56px] w-[205px] object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 text-[14px] font-medium text-[#252b27] lg:flex">

            <Link href="/" className="transition hover:text-[#065617]">
              Home
            </Link>

            {/* Shop Dropdown */}
            <div
              ref={shopRef}
              className="relative"
              onMouseEnter={() => setShopOpen(true)}
              onMouseLeave={() => setShopOpen(false)}
            >
              <button
                type="button"
                onClick={() => setShopOpen((prev) => !prev)}
                aria-expanded={shopOpen}
                aria-haspopup="true"
                className="flex items-center gap-1.5 transition hover:text-[#065617]"
              >
                Shop
                <ChevronDown
                  size={15}
                  className={`transition-transform duration-300 ${shopOpen ? "rotate-180" : ""
                    }`}
                />
              </button>

              <div
                className={`absolute left-0 top-full z-50 w-64 pt-3 transition-all duration-200 ${shopOpen
                  ? "visible translate-y-0 opacity-100"
                  : "invisible pointer-events-none -translate-y-2 opacity-0"
                  }`}
              >
                <div className="rounded-xl border border-gray-100 bg-white p-3 shadow-xl">
                  {shopMenuItems.map((item) => (
                    <Link
                      key={item.slug}
                      href={item.slug}
                      onClick={() => setShopOpen(false)}
                      className="block rounded-md px-3 py-2.5 text-sm transition-colors hover:bg-[#edf3ed] hover:text-[#065617]"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {navigationItems.slice(1).map((item) => (
              <Link
                key={item.slug}
                href={item.slug}
                className="transition hover:text-[#065617]"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-5 text-[#252b27]">

            <Link href="/search" aria-label="Search">
              <Search size={21} strokeWidth={1.6} />
            </Link>

            {/* Desktop Account Dropdown */}
            {session !== "loading" && (
              <div ref={accountRef} className="relative hidden lg:block">
                <button
                  type="button"
                  onClick={() => setAccountOpen((prev) => !prev)}
                  aria-label="Account menu"
                  aria-expanded={accountOpen}
                  className="flex items-center gap-2 transition hover:text-[#065617]"
                >
                  <UserRound size={21} strokeWidth={1.6} />
                  <span className="text-sm font-medium">Account</span>
                  <ChevronDown
                    size={14}
                    className={accountOpen ? "rotate-180" : ""}
                  />
                </button>

                <div
                  className={`absolute right-0 top-full z-50 w-52 pt-4 transition-all duration-200 ${accountOpen
                    ? "visible translate-y-0 opacity-100"
                    : "invisible pointer-events-none -translate-y-2 opacity-0"
                    }`}
                >
                  <div className="rounded-xl border border-gray-100 bg-white p-2 shadow-xl">
                    {session === "guest" && (
                      <>
                        <Link
                          href="/login"
                          onClick={() => setAccountOpen(false)}
                          className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm hover:bg-[#edf3ed] hover:text-[#065617]"
                        >
                          <LogIn size={17} />
                          Sign In
                        </Link>

                        <Link
                          href="/register"
                          onClick={() => setAccountOpen(false)}
                          className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm hover:bg-[#edf3ed] hover:text-[#065617]"
                        >
                          <UserPlus size={17} />
                          Create Account
                        </Link>
                      </>
                    )}

                    {session === "customer" && (
                      <>
                        <Link
                          href="/account"
                          onClick={() => setAccountOpen(false)}
                          className="block rounded-lg px-3 py-3 text-sm hover:bg-[#edf3ed] hover:text-[#065617]"
                        >
                          My Account
                        </Link>

                        <button
                          type="button"
                          onClick={handleLogout}
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm hover:bg-[#edf3ed] hover:text-[#065617]"
                        >
                          <LogOut size={17} />
                          Logout
                        </button>
                      </>
                    )}

                    {session === "admin" && (
                      <>
                        <Link
                          href="/healthy9-control-panel/dashboard"
                          onClick={() => setAccountOpen(false)}
                          className="block rounded-lg px-3 py-3 text-sm hover:bg-[#edf3ed] hover:text-[#065617]"
                        >
                          Admin Dashboard
                        </Link>

                        <button
                          type="button"
                          onClick={handleLogout}
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm hover:bg-[#edf3ed] hover:text-[#065617]"
                        >
                          <LogOut size={17} />
                          Logout
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Mobile Account Icon */}
            {session !== "loading" && (
              <Link
                href={
                  session === "admin"
                    ? "/healthy9-control-panel/dashboard"
                    : session === "customer"
                      ? "/account"
                      : "/login"
                }
                aria-label="Account"
                className="lg:hidden"
              >
                <UserRound size={21} strokeWidth={1.6} />
              </Link>
            )}

            {/* Cart */}
            <Link
              href="/cart"
              aria-label="Shopping cart"
              className="relative"
            >
              <ShoppingBag size={21} strokeWidth={1.6} />

              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#065617] text-[9px] text-white">
                0
              </span>
            </Link>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <Menu size={24} strokeWidth={1.7} />
            </button>
          </div>
        </div>
      </header>

      {/* Full Screen Mobile Navigation */}
      <div
        className={`fixed inset-0 z-[100] bg-[#f8f8f4] lg:hidden transition-all duration-300 ease-in-out ${mobileOpen
          ? "visible translate-x-0 opacity-100"
          : "invisible translate-x-full opacity-0 pointer-events-none"
          }`}
        aria-hidden={!mobileOpen}
      >
        <div className="flex h-full flex-col">

          {/* Mobile Menu Header */}
          <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-[#e9e9e2] px-6">
            <Link href="/" onClick={closeMobileMenu}>
              <img
                src="/images/healthy9-logo.png"
                alt="HEALTHY9"
                className="h-[55px] w-[105px] object-contain"
              />
            </Link>

            <button
              type="button"
              onClick={closeMobileMenu}
              aria-label="Close menu"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#e3e7e1] text-[#252b27] transition hover:bg-[#edf3ed]"
            >
              <X size={23} />
            </button>
          </div>

          {/* Navigation Content */}
          <div className="flex-1 overflow-y-auto px-7 py-8">

            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#929992] mb-6">
              Navigation
            </p>

            <nav className="flex flex-col">

              <Link
                href="/"
                onClick={closeMobileMenu}
                className="border-b border-[#e9e9e2] py-4 text-xl font-medium text-[#252b27] hover:text-[#065617]"
              >
                Home
              </Link>

              {/* Shop Section */}
              <div className="border-b border-[#e9e9e2] py-4">
                <button
                  type="button"
                  onClick={() => setShopOpen((prev) => !prev)}
                  className="flex w-full items-center justify-between text-xl font-medium text-[#252b27]"
                  aria-expanded={shopOpen}
                >
                  Shop
                  <ChevronDown
                    size={20}
                    className={`transition-transform duration-300 ${shopOpen ? "rotate-180" : ""
                      }`}
                  />
                </button>

                <div
                  className={`grid transition-all duration-300 ${shopOpen
                    ? "grid-rows-[1fr] opacity-100 mt-4"
                    : "grid-rows-[0fr] opacity-0"
                    }`}
                >
                  <div className="overflow-hidden">
                    <div className="flex flex-col gap-4 border-l-2 border-[#065617] pl-5">
                      {shopMenuItems.map((item) => (
                        <Link
                          key={item.slug}
                          href={item.slug}
                          onClick={closeMobileMenu}
                          className="text-sm text-[#666e67] transition hover:text-[#065617]"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {navigationItems.slice(1).map((item) => (
                <Link
                  key={item.slug}
                  href={item.slug}
                  onClick={closeMobileMenu}
                  className="border-b border-[#e9e9e2] py-4 text-xl font-medium text-[#252b27] transition hover:text-[#065617]"
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Account Section */}
            {session !== "loading" && (
              <div className="mt-10">
                <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#929992]">
                  Your Account
                </p>

                {session === "guest" && (
                  <div className="grid grid-cols-2 gap-3">
                    <Link
                      href="/login"
                      onClick={closeMobileMenu}
                      className="flex items-center justify-center gap-2 rounded-xl border border-[#065617] px-4 py-4 text-sm font-semibold text-[#065617]"
                    >
                      <LogIn size={18} />
                      Sign In
                    </Link>

                    <Link
                      href="/register"
                      onClick={closeMobileMenu}
                      className="flex items-center justify-center gap-2 rounded-xl bg-[#065617] px-4 py-4 text-sm font-semibold text-white"
                    >
                      <UserPlus size={18} />
                      Register
                    </Link>
                  </div>
                )}

                {session === "customer" && (
                  <div className="flex flex-col gap-3">
                    <Link
                      href="/account"
                      onClick={closeMobileMenu}
                      className="rounded-xl border border-[#065617] px-4 py-4 text-center text-sm font-semibold text-[#065617]"
                    >
                      My Account
                    </Link>

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="rounded-xl bg-[#065617] px-4 py-4 text-sm font-semibold text-white"
                    >
                      Logout
                    </button>
                  </div>
                )}

                {session === "admin" && (
                  <div className="flex flex-col gap-3">
                    <Link
                      href="/healthy9-control-panel/dashboard"
                      onClick={closeMobileMenu}
                      className="rounded-xl border border-[#065617] px-4 py-4 text-center text-sm font-semibold text-[#065617]"
                    >
                      Admin Dashboard
                    </Link>

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="rounded-xl bg-[#065617] px-4 py-4 text-sm font-semibold text-white"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Shop CTA */}
            <Link
              href="/shop"
              onClick={closeMobileMenu}
              className="mt-8 flex items-center justify-between rounded-xl bg-[#edf3ed] px-5 py-5 text-[#065617]"
            >
              <div>
                <p className="font-semibold">Explore HEALTHY9</p>
                <p className="mt-1 text-xs text-[#69736b]">
                  Discover our marine collagen range.
                </p>
              </div>
              <ArrowRight size={21} />
            </Link>
          </div>

          {/* Bottom Footer */}
          <div className="shrink-0 border-t border-[#e9e9e2] px-7 py-5">
            <p className="text-center text-xs text-[#929992]">
              HEALTHY9 — Marine collagen, made simple.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
