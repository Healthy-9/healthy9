
import Link from "next/link";
import { ArrowUpRight, Leaf, Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="overflow-hidden bg-[#f8f8f4]">
      <div className="mx-auto grid min-h-[620px] max-w-[1440px] items-center gap-12 px-5 py-16 md:px-10 lg:grid-cols-2 lg:py-20">

        {/* Left Content */}
        <div className="relative z-10 max-w-[590px]">

          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#dce5d9] bg-white px-4 py-2 text-xs font-medium tracking-wide text-[#065617]">
            <Leaf size={14} />
            YOUR WELLNESS, OUR PRIORITY
          </div>

          <h1 className="font-serif text-[48px] leading-[1.08] tracking-tight text-[#252b27] sm:text-[60px] lg:text-[68px]">
            A healthier you,
            <br />
            <span className="italic text-[#065617]">
              starts here.
            </span>
          </h1>

          <p className="mt-7 max-w-[460px] text-[15px] leading-8 text-[#6d746e]">
            Discover thoughtfully selected wellness essentials
            designed to support your everyday health and
            help you feel your best.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/products"
              className="group inline-flex items-center gap-3 bg-[#065617] px-7 py-4 text-sm font-medium text-white transition hover:bg-[#043e10]"
            >
              Explore Products
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <Link
              href="/about"
              className="border-b border-[#252b27] pb-1 text-sm font-medium text-[#252b27] transition hover:text-[#065617]"
            >
              Discover Healthy 9
            </Link>
          </div>

          <div className="mt-14 flex items-center gap-3 text-xs text-[#747c75]">
            <Sparkles size={16} className="text-[#065617]" />
            Thoughtful choices for everyday wellbeing
          </div>
        </div>

        {/* Right Visual */}
        <div className="relative mx-auto w-full max-w-[570px]">

          <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-[#e5eddf] blur-3xl" />

          <div className="relative aspect-[4/4.3] overflow-hidden rounded-t-[48%] rounded-b-[12px] bg-[#e6eddf]">

            <img
              src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1100&q=85"
              alt="Wellness and skincare product collection"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#173d32]/20 to-transparent" />
          </div>

          {/* Floating Brand Card */}
          <div className="absolute -bottom-5 -left-4 flex items-center gap-3 bg-white p-4 shadow-xl sm:-left-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#eaf1e7] text-[#065617]">
              <Leaf size={21} />
            </div>
            <div>
              <p className="font-serif text-lg text-[#252b27]">
                Live Well.
              </p>
              <p className="text-[11px] text-[#7b827c]">
                Every single day.
              </p>
            </div>
          </div>

          <div className="absolute -right-3 top-10 hidden h-20 w-20 items-center justify-center rounded-full bg-[#065617] text-center text-xs leading-5 text-white sm:flex">
            Feel
            <br />
            Better
            <br />
            Every Day
          </div>
        </div>
      </div>
    </section>
  );
}
