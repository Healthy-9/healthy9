
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="bg-white px-5 py-12 md:px-10 lg:py-16">
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[30px] bg-[#065617]">

        {/* Decorative circles */}
        <div className="pointer-events-none absolute -right-32 -top-40 h-[450px] w-[450px] rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-20 -top-28 h-[320px] w-[320px] rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -bottom-48 left-[35%] h-[400px] w-[400px] rounded-full bg-white/[0.04]" />

        <div className="relative z-10 grid items-center gap-8 px-7 py-14 sm:px-12 sm:py-20 lg:grid-cols-12 lg:px-16">

          {/* Text */}
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-white/60">
              YOUR DAILY ROUTINE STARTS HERE
            </span>

            <h2 className="mt-7 max-w-3xl font-serif text-5xl leading-[1.08] text-white sm:text-6xl lg:text-7xl">
              Make collagen
              <br />
              part of your
              <br />
              <span className="italic text-[#c7ddbd]">
                day.
              </span>
            </h2>

            <p className="mt-7 max-w-md text-sm leading-7 text-white/75 sm:text-base">
              Pick your flavour, tear open a sachet and stir.
              It really is that simple.
            </p>

            <Link
              href="/shop"
              className="group mt-9 inline-flex items-center gap-5 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#065617] transition-all duration-300 hover:bg-[#e9eee5]"
            >
              Shop Now
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#edf3ed] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight size={18} />
              </span>
            </Link>

            <p className="mt-7 text-[10px] font-medium uppercase tracking-[0.18em] text-white/40">
              HEALTHY9 · SIMPLY KNOW WHAT'S INSIDE
            </p>
          </div>

          {/* Product visual */}
          <div className="relative flex min-h-[280px] items-center justify-center lg:col-span-5 lg:min-h-[430px]">
            <div className="absolute h-[260px] w-[260px] rounded-full bg-white/[0.08] sm:h-[340px] sm:w-[340px]" />

            <div className="relative h-[280px] w-full max-w-[400px] sm:h-[380px]">
              <Image
                src="/images/healthy9-cta-products.png"
                alt="HEALTHY9 marine collagen product range"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-contain drop-shadow-2xl"
              />
            </div>

            <span className="absolute bottom-1 right-0 font-serif text-5xl italic text-white/20 sm:bottom-0 sm:right-3 sm:text-7xl">
              H9
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
