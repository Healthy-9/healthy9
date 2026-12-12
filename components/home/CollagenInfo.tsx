
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";

export default function CollagenInfo() {
  return (
    <section className="overflow-hidden bg-white px-5 py-20 md:px-10 lg:py-28">

      <div className="mx-auto grid max-w-[1440px] items-center gap-14 lg:grid-cols-2 lg:gap-20">

        {/* Left Content */}
        <div className="max-w-[600px]">

          <span className="text-xs font-semibold tracking-[0.2em] text-[#065617]">
            UNDERSTANDING COLLAGEN
          </span>

          <h2 className="mt-5 font-serif text-4xl leading-tight text-[#252b27] sm:text-5xl lg:text-[56px]">
            Collagen,
            <br />
            <span className="italic text-[#065617]">
              in plain English.
            </span>
          </h2>

          <p className="mt-7 text-[15px] leading-8 text-[#6d746e]">
            Collagen is the most abundant protein in the human body.
            It is part of the structure of our skin, bones, cartilage
            and connective tissues. Our bodies make it naturally,
            and that natural production is understood to slow as we
            get older.
          </p>

          <p className="mt-5 text-[15px] leading-8 text-[#6d746e]">
            Marine collagen peptides are collagen from fish, broken
            down into small pieces so that they mix easily into a
            drink. A daily sachet is a simple way to add collagen
            to your diet.
          </p>

          {/* Science Link */}
          <Link
            href="/science"
            className="group mt-9 inline-flex items-center gap-3 border-b border-[#065617] pb-2 text-sm font-semibold text-[#065617] transition hover:gap-5"
          >
            Read the science

            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>

        </div>

        {/* Right Visual */}
        <div className="relative mx-auto w-full max-w-[560px]">

          {/* Background Decoration */}
          <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full bg-[#e9efe5] blur-3xl" />

          <div className="relative overflow-hidden rounded-[28px] bg-[#edf1e9]">

            <img
              src="/images/collagen-science.jpg"
              alt="Marine collagen powder being mixed into a glass of water"
              className="aspect-[4/4.3] w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#183b2c]/30 via-transparent to-transparent" />

            {/* Floating Image Caption */}
            <div className="absolute bottom-6 left-6 right-6 rounded-xl border border-white/30 bg-white/90 p-5 backdrop-blur-md">

              <p className="text-[10px] font-semibold tracking-[0.18em] text-[#065617]">
                MARINE COLLAGEN PEPTIDES
              </p>

              <p className="mt-2 font-serif text-xl text-[#252b27]">
                Simple science. Everyday routine.
              </p>

            </div>

          </div>

          {/* Decorative Circle */}
          <div className="absolute -left-5 top-12 hidden h-20 w-20 items-center justify-center rounded-full border border-[#dce5d9] bg-white text-center font-serif text-sm leading-5 text-[#065617] shadow-lg sm:flex">
            Know
            <br />
            Your
            <br />
            Collagen
          </div>

        </div>

      </div>

    </section>
  );
}
