
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function HonestByDesign() {
  return (
    <section className="relative overflow-hidden bg-[#065617] px-5 py-24 text-white md:px-10 lg:py-36">
      <div className="pointer-events-none absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -right-16 -top-16 h-[350px] w-[350px] rounded-full border border-white/10" />

      <div className="relative mx-auto max-w-[1440px]">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">

          {/* Large editorial heading */}
          <div className="lg:col-span-8">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-white/60">
              OUR PHILOSOPHY
            </span>

            <h2 className="mt-8 max-w-5xl font-serif text-5xl leading-[1.12] sm:text-6xl lg:text-7xl">
              We would rather
              <br />
              earn your <span className="italic text-[#c7ddbd]">trust</span>
              <br />
              than win a click.
            </h2>
          </div>

          {/* Supporting text */}
          <div className="flex flex-col justify-end lg:col-span-4">
            <div className="mb-7 h-px w-16 bg-white/50" />

            <p className="text-base leading-8 text-white/80">
              Every amount is on the pack. Every ingredient has a reason
              to be there. We don't make exaggerated promises, and we
              don't hide behind confusing labels. You should always know
              exactly what you are taking.
            </p>

            <Link
              href="/about-us"
              className="group mt-8 inline-flex w-fit items-center gap-3 text-sm font-semibold text-[#d6e7d0] transition-all hover:gap-5"
            >
              Discover our values
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </div>

        {/* Bottom statement */}
        <div className="mt-20 flex flex-wrap items-end justify-between gap-6 border-t border-white/20 pt-8">
          <p className="font-serif text-2xl italic text-white/80 sm:text-3xl">
            Clarity over claims. Always.
          </p>

          <span className="font-serif text-6xl italic text-white/15 sm:text-8xl">
            H9
          </span>
        </div>
      </div>
    </section>
  );
}
