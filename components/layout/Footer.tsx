
import Link from "next/link";
import {
//   Instagram,
//   Facebook,
  Mail,
  ArrowRight,
  Leaf,
  MapPin,
  Phone,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#073d19] text-white">

      {/* Newsletter Section */}
      <div className="border-b border-white/15">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-8 px-6 py-14 md:px-10 lg:flex-row lg:items-center">

          <div className="max-w-lg">
            <p className="mb-3 text-xs font-medium tracking-[0.2em] text-[#b8d2b9]">
              THE HEALTHY 9 JOURNAL
            </p>

            <h2 className="font-serif text-3xl leading-tight md:text-4xl">
              A little wellness,
              <br />
              straight to your inbox.
            </h2>

            <p className="mt-3 text-sm leading-6 text-white/65">
              Subscribe to receive wellness insights, new arrivals
              and exclusive offers.
            </p>
          </div>

          <form className="flex w-full max-w-md border-b border-white/50 pb-3">
            <input
              type="email"
              placeholder="Enter your email address"
              required
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/50"
            />

            <button
              type="submit"
              aria-label="Subscribe"
              className="ml-3 text-white transition hover:text-[#c4dfc3]"
            >
              <ArrowRight size={22} />
            </button>
          </form>

        </div>
      </div>

      {/* Main Footer */}
      <div className="mx-auto grid max-w-[1440px] gap-12 px-6 py-16 md:px-10 md:grid-cols-2 lg:grid-cols-4">

        {/* Brand */}
        <div>
          <Link href="/" className="inline-block">
            <span className="font-serif text-4xl tracking-tight">
              HEALTHY 9
            </span>
          </Link>

          <div className="mt-4 flex items-center gap-2 text-[#b8d2b9]">
            <Leaf size={16} />
            <span className="text-xs tracking-widest">
              LIVE WELL. EVERY DAY.
            </span>
          </div>

          <p className="mt-6 max-w-xs text-sm leading-7 text-white/65">
            Thoughtfully selected wellness essentials to support
            your everyday journey towards a healthier lifestyle.
          </p>

          <div className="mt-7 flex items-center gap-3">
            {/* <Link
              href="https://www.instagram.com/"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition hover:bg-white hover:text-[#073d19]"
            >
              <Instagram size={17} />
            </Link>

            <Link
              href="https://www.facebook.com/"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition hover:bg-white hover:text-[#073d19]"
            >
              <Facebook size={17} />
            </Link> */}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-7 text-sm font-semibold tracking-wider">
            QUICK LINKS
          </h3>

          <ul className="space-y-4 text-sm text-white/65">
            <li>
              <Link href="/" className="transition hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link href="/products" className="transition hover:text-white">
                Shop All
              </Link>
            </li>
            <li>
              <Link href="/categories" className="transition hover:text-white">
                Categories
              </Link>
            </li>
            <li>
              <Link href="/about" className="transition hover:text-white">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/blog" className="transition hover:text-white">
                Journal
              </Link>
            </li>
            <li>
              <Link href="/contact" className="transition hover:text-white">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Customer Support */}
        <div>
          <h3 className="mb-7 text-sm font-semibold tracking-wider">
            CUSTOMER CARE
          </h3>

          <ul className="space-y-4 text-sm text-white/65">
            <li>
              <Link href="/faq" className="transition hover:text-white">
                Frequently Asked Questions
              </Link>
            </li>
            <li>
              <Link href="/shipping-policy" className="transition hover:text-white">
                Shipping Information
              </Link>
            </li>
            <li>
              <Link href="/returns" className="transition hover:text-white">
                Returns & Refunds
              </Link>
            </li>
            <li>
              <Link href="/track-order" className="transition hover:text-white">
                Track Your Order
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="transition hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="transition hover:text-white">
                Terms & Conditions
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-7 text-sm font-semibold tracking-wider">
            GET IN TOUCH
          </h3>

          <div className="space-y-5 text-sm text-white/65">
            <div className="flex items-start gap-3">
              <Mail size={18} className="mt-0.5 shrink-0 text-[#b8d2b9]" />
              <a
                href="mailto:support@healthy9.com"
                className="transition hover:text-white"
              >
                support@healthy9.com
              </a>
            </div>

            <div className="flex items-start gap-3">
              <Phone size={18} className="mt-0.5 shrink-0 text-[#b8d2b9]" />
              <span>Customer Support</span>
            </div>

            <div className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-[#b8d2b9]" />
              <span>
                Serving customers across
                <br />
                the United Kingdom.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-5 px-6 py-6 text-xs text-white/55 md:flex-row md:px-10">

          <p>
            ©
             {/* {new Date().getFullYear()}  */}
            Healthy 9. All rights reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
            <Link href="/cookies" className="hover:text-white">
              Cookies
            </Link>
          </div>

          <p>Designed for better everyday living.</p>

        </div>
      </div>

    </footer>
  );
}
