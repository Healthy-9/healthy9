
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  UserRound,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-[#065617] px-4 py-2 text-center text-xs tracking-wide text-white">
        Discover a healthier lifestyle with Healthy 9.
        <span className="ml-2 font-semibold underline underline-offset-4">
          Shop Now
        </span>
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
            <Link href="/" className="transition hover:text-[#065617]">
              Home
            </Link>

            <div className="relative">
              <button
                onClick={() => setShopOpen(!shopOpen)}
                className="flex items-center gap-1.5 transition hover:text-[#065617]"
              >
                Shop
                <ChevronDown size={15} />
              </button>

              {shopOpen && (
                <div className="absolute left-0 top-8 w-52 rounded-lg border border-gray-100 bg-white p-3 shadow-xl">
                  {[
                    "All Products",
                    "Vitamins & Supplements",
                    "Nutrition",
                    "Wellness",
                  ].map((item) => (
                    <Link
                      key={item}
                      href="/products"
                      onClick={() => setShopOpen(false)}
                      className="block rounded-md px-3 py-2.5 text-sm hover:bg-[#edf3ed] hover:text-[#065617]"
                    >
                      {item}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/about" className="transition hover:text-[#065617]">
              About Us
            </Link>

            <Link href="/blog" className="transition hover:text-[#065617]">
              Journal
            </Link>

            <Link href="/contact" className="transition hover:text-[#065617]">
              Contact
            </Link>
          </nav>

          {/* Right Icons */}
          <div className="flex items-center gap-5 text-[#252b27]">
            <Link href="/search" aria-label="Search">
              <Search size={21} strokeWidth={1.6} />
            </Link>

            <Link href="/account" aria-label="Account" className="hidden sm:block">
              <UserRound size={21} strokeWidth={1.6} />
            </Link>

            <Link href="/cart" aria-label="Shopping cart" className="relative">
              <ShoppingBag size={21} strokeWidth={1.6} />
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#065617] text-[9px] text-white">
                0
              </span>
            </Link>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div className="border-t border-[#e9e9e2] bg-[#f8f8f4] px-6 py-5 lg:hidden">
            <nav className="flex flex-col gap-5 text-sm font-medium text-[#252b27]">
              <Link href="/" onClick={() => setMobileOpen(false)}>Home</Link>
              <Link href="/products" onClick={() => setMobileOpen(false)}>Shop All</Link>
              <Link href="/categories" onClick={() => setMobileOpen(false)}>Categories</Link>
              <Link href="/about" onClick={() => setMobileOpen(false)}>About Us</Link>
              <Link href="/blog" onClick={() => setMobileOpen(false)}>Journal</Link>
              <Link href="/contact" onClick={() => setMobileOpen(false)}>Contact</Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
