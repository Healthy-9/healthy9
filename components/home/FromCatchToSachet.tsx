
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const journey = [
  {
    number: "01",
    title: "Traceable ingredients",
    description:
      "We focus on traceable ingredients.",
  },
  {
    number: "02",
    title: "Controlled manufacturing",
    description:
      "We focus on controlled manufacturing.",
  },
  {
    number: "03",
    title: "Quality checks",
    description:
      "We focus on quality checks.",
  },
];

export default function FromCatchToSachet() {
  return (
    <section className="overflow-hidden bg-white px-5 py-20 md:px-10 lg:py-28">
      <div className="mx-auto max-w-[1440px]">

        {/* Top editorial layout */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">

          <div className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#065617]">
              BEHIND EVERY SACHET
            </span>

            <h2 className="mt-5 font-serif text-4xl leading-[1.15] text-[#252b27] sm:text-5xl lg:text-6xl">
              From catch
              <br />
              <span className="italic text-[#065617]">
                to sachet.
              </span>
            </h2>

            <p className="mt-7 max-w-lg text-base leading-8 text-[#747c75]">
              Trust starts long before a box reaches your door. We focus
              on traceable ingredients, controlled manufacturing and
              quality checks, and every pack carries a batch number and
              manufacturing date on its base.
            </p>

            <Link
              href="/traceability"
              className="group mt-9 inline-flex items-center gap-4 rounded-full bg-[#065617] px-7 py-4 text-sm font-semibold text-white transition-all hover:bg-[#043f11]"
            >
              See our journey
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

          {/* Image */}
          <div className="relative lg:col-span-7">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[28px] bg-[#e9eee5]">
              <Image
                src="/images/healthy9-traceability.jpg"
                alt="HEALTHY9 product and manufacturing journey"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-5 left-5 rounded-xl bg-[#065617] px-6 py-4 text-white shadow-xl sm:left-10">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/60">
                OUR COMMITMENT
              </p>
              <p className="mt-1 font-serif text-xl italic">
                Know what's inside.
              </p>
            </div>
          </div>
        </div>

        {/* Journey progression */}
        <div className="relative mt-24 grid gap-10 md:grid-cols-3 md:gap-8">
          <div className="absolute left-[8%] right-[8%] top-5 hidden border-t border-dashed border-[#b9cbb5] md:block" />

          {journey.map((item) => (
            <div key={item.number} className="relative">
              <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#065617] bg-white font-serif text-sm text-[#065617]">
                {item.number}
              </div>

              <h3 className="mt-6 font-serif text-2xl text-[#252b27]">
                {item.title}
              </h3>

              <p className="mt-3 max-w-xs text-sm leading-7 text-[#747c75]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Batch information highlight */}
        <div className="mt-20 flex flex-col justify-between gap-6 border-t border-[#e5e9e2] pt-8 sm:flex-row sm:items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#065617]">
              ON EVERY PACK
            </span>
            <h3 className="mt-2 font-serif text-2xl text-[#252b27]">
              Batch number. Manufacturing date.
            </h3>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#747c75]">
            Every pack carries its batch number and manufacturing date
            on the base.
          </p>
        </div>
      </div>
    </section>
  );
}
