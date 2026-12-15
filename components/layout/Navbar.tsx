
"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  UserRound,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";

// Shop Dropdown Menu Items
const shopMenuItems = [
  {
    name: "All Products",
    slug: "/shop",
  },
  {
    name: "Marine Collagen Mango",
    slug: "/shop/marine-collagen-mango",
  },
  {
    name: "Marine Collagen Strawberry",
    slug: "/shop/marine-collagen-strawberry",
  },
  {
    name: "Pure Marine Collagen",
    slug: "/shop/pure-marine-collagen",
  },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);

  const shopRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        shopRef.current &&
        !shopRef.current.contains(event.target as Node)
      ) {
        setShopOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-[#065617] px-4 py-2 text-center text-xs tracking-wide text-white">
        Discover a healthier lifestyle with Healthy 9.
        <Link
          href="/shop"
          className="ml-2 font-semibold underline underline-offset-4"
        >
          Shop Now
        </Link>
      </div>

      <header className="sticky top-0 z-50 border-b border-[#e9e9e2] bg-[#f8f8f4]">

        <div className="mx-auto flex h-[82px] max-w-[1440px] items-center justify-between px-5 md:px-10">

          {/* Logo */}
          <Link href="/" className="flex items-center">
            <img
              src="/images/healthy9-logo.png"
              alt="Healthy 9"
              className="h-[58px] w-[105px] object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-9 text-[14px] font-medium text-[#252b27] lg:flex">

            <Link
              href="/"
              className="transition hover:text-[#065617]"
            >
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
                  className={`transition-transform duration-300 ${
                    shopOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Dropdown Menu */}
              <div
                className={`absolute left-0 top-full z-50 w-64 pt-3 transition-all duration-300 ease-out ${
                  shopOpen
                    ? "visible translate-y-0 opacity-100"
                    : "invisible pointer-events-none -translate-y-2 opacity-0"
                }`}
              >
                <div className="rounded-lg border border-gray-100 bg-white p-3 shadow-xl">

                  {shopMenuItems.map((item) => (
                    <Link
                      key={item.slug}
                      href={item.slug}
                      onClick={() => setShopOpen(false)}
                      className="block rounded-md px-3 py-2.5 text-sm transition-colors duration-200 hover:bg-[#edf3ed] hover:text-[#065617]"
                    >
                      {item.name}
                    </Link>
                  ))}

                </div>
              </div>
            </div>

            <Link
              href="/about-us"
              className="transition hover:text-[#065617]"
            >
              About Us
            </Link>

            <Link
              href="/journals"
              className="transition hover:text-[#065617]"
            >
              Journal
            </Link>

            <Link
              href="/contact"
              className="transition hover:text-[#065617]"
            >
              Contact
            </Link>

          </nav>

          {/* Right Icons */}
          <div className="flex items-center gap-5 text-[#252b27]">

            <Link href="/search" aria-label="Search">
              <Search size={21} strokeWidth={1.6} />
            </Link>

            <Link
              href="/account"
              aria-label="Account"
              className="hidden sm:block"
            >
              <UserRound size={21} strokeWidth={1.6} />
            </Link>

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
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X size={23} />
              ) : (
                <Menu size={23} />
              )}
            </button>

          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`grid transition-all duration-300 ease-in-out lg:hidden ${
            mobileOpen
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="border-t border-[#e9e9e2] bg-[#f8f8f4] px-6 py-5">

              <nav className="flex flex-col gap-5 text-sm font-medium text-[#252b27]">

                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                >
                  Home
                </Link>

                <div className="flex flex-col gap-3">
                  <span className="font-semibold text-[#065617]">
                    Shop
                  </span>

                  {shopMenuItems.map((item) => (
                    <Link
                      key={item.slug}
                      href={item.slug}
                      onClick={() => setMobileOpen(false)}
                      className="pl-3 text-sm transition hover:text-[#065617]"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>

                <Link
                  href="/about-us"
                  onClick={() => setMobileOpen(false)}
                >
                  About Us
                </Link>

                <Link
                  href="/blog"
                  onClick={() => setMobileOpen(false)}
                >
                  Journal
                </Link>

                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                >
                  Contact
                </Link>

              </nav>

            </div>
          </div>
        </div>

      </header>
    </>
  );
}
