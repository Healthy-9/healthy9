
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function MeetFounders() {
  return (
    <section className="overflow-hidden bg-white px-5 py-20 md:px-10 lg:py-28">
      <div className="mx-auto max-w-[1440px]">

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">

          {/* Left: Story */}
          <div className="relative lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#065617]">
              THE PEOPLE BEHIND HEALTHY9
            </span>

            <h2 className="mt-6 font-serif text-4xl leading-[1.15] text-[#252b27] sm:text-5xl lg:text-6xl">
              Meet the
              <br />
              <span className="italic text-[#065617]">founders.</span>
            </h2>

            <div className="my-8 h-px w-16 bg-[#065617]" />

            <p className="max-w-lg text-base leading-8 text-[#626b63]">
              HEALTHY9 was started by people with backgrounds in food
              science and pharmacy who wanted collagen labels to be
              easier to understand.
            </p>

            <p className="mt-5 text-sm leading-7 text-[#858d85]">
              We believe people should know what goes into the products
              they choose. That belief is at the heart of HEALTHY9.
            </p>

            <Link
              href="/about-us"
              className="group mt-9 inline-flex items-center gap-3 border-b border-[#065617] pb-2 text-sm font-semibold text-[#065617] transition-all hover:gap-5"
            >
              Read our story
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

          {/* Right: Founder photograph */}
          <div className="relative lg:col-span-7">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[28px] bg-[#e9eee5]">
              <Image
                src="/images/healthy9-founders.jpg"
                alt="The founders of HEALTHY9"
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />

              {/* Image overlay */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/50 to-transparent p-7 sm:p-10">
                <p className="font-serif text-2xl italic text-white sm:text-3xl">
                  The people behind the purpose.
                </p>
              </div>
            </div>

            {/* Decorative brand element */}
            <div className="absolute -right-3 -top-5 -z-10 h-28 w-28 rounded-full border border-[#cbd8c7] sm:-right-6 sm:-top-8 sm:h-40 sm:w-40" />

            <span className="absolute -bottom-5 -left-3 font-serif text-6xl italic text-[#065617]/10 sm:-left-8 sm:text-8xl">
              H9
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}
