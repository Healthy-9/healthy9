
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Eye,
  ShieldCheck,
  HeartHandshake,
  Users,
  Sprout,
  Target,
  Compass,
} from "lucide-react";

const values = [
  {
    number: "01",
    title: "Transparency",
    description:
      "You should know exactly what you are taking. Every amount is on the pack.",
    icon: Eye,
  },
  {
    number: "02",
    title: "Quality",
    description:
      "Every ingredient is chosen for a reason and made to high standards.",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Trust",
    description:
      "Trust is earned through consistency, honesty and accountability.",
    icon: HeartHandshake,
  },
  {
    number: "04",
    title: "Customer first",
    description:
      "We listen, we answer and we keep improving.",
    icon: Users,
  },
  {
    number: "05",
    title: "Long-term thinking",
    description:
      "We would rather build something people rely on for years than chase a trend.",
    icon: Sprout,
  },
];

export default function AboutUs() {
  return (
    <main className="bg-[#f8f8f4] text-[#252b27]">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#065617] px-6 py-24 text-white md:py-32">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
        <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full border border-white/10" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-white/65">
            The story behind HEALTHY9
          </p>

          <h1 className="max-w-4xl font-serif text-5xl leading-[1.08] tracking-tight md:text-7xl">
            Nutrition should be
            <span className="block italic text-[#d7e5ce]">
              simple and honest.
            </span>
          </h1>

          <div className="mt-10 flex max-w-2xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <p className="max-w-xl text-base leading-8 text-white/75 md:text-lg">
              Meet the people behind HEALTHY9 and the simple idea that drives
              us: honest labels, clear amounts and straightforward nutrition.
            </p>

            <Link
              href="/shop"
              className="inline-flex shrink-0 items-center gap-3 text-sm font-semibold text-white transition hover:gap-5"
            >
              Explore our products <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2 md:gap-20">
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-[#e8e9df]">
              <Image
                src="/images/healthy9-founders.jpg"
                alt="HEALTHY9 founders"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            <div className="absolute -bottom-6 -right-4 bg-[#065617] px-6 py-5 text-white md:-right-8">
              <p className="font-serif text-3xl italic">HEALTHY9</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/70">
                Built on honesty
              </p>
            </div>
          </div>

          <div className="pt-4 md:pt-0">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#66816a]">
              Where it began
            </p>

            <h2 className="font-serif text-4xl leading-tight md:text-5xl">
              Why we started HEALTHY9
            </h2>

            <div className="mt-8 space-y-5 text-base leading-8 text-[#626a63]">
              <p>
                HEALTHY9 was founded by Aamir, who has a background in food
                science, and [PARTNER NAME], who has a background in pharmacy.
              </p>

              <p>
                We kept seeing supplement labels that were hard to read and
                promises that were hard to believe. So we set out to build a
                collagen brand that does the opposite: clear labels, honest
                amounts and straightforward information.
              </p>
            </div>

            <div className="mt-9 border-l-2 border-[#065617] pl-5">
              <p className="font-serif text-xl italic leading-relaxed text-[#065617]">
                “You deserve to know exactly what you are taking.”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-white px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 grid gap-6 md:grid-cols-[1fr_0.7fr] md:items-end">
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#66816a]">
                What guides us
              </p>
              <h2 className="max-w-xl font-serif text-4xl leading-tight md:text-5xl">
                What we stand for.
              </h2>
            </div>

            <p className="max-w-md text-base leading-8 text-[#69716a]">
              These principles shape how we think about our products, our
              customers and the brand we want to build.
            </p>
          </div>

          <div className="border-t border-[#e5e8e1]">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.number}
                  className="grid gap-5 border-b border-[#e5e8e1] py-8 md:grid-cols-[90px_1fr_1.2fr_50px] md:items-center md:gap-8"
                >
                  <span className="text-sm text-[#8b948c]">
                    {value.number}
                  </span>

                  <h3 className="font-serif text-2xl md:text-3xl">
                    {value.title}
                  </h3>

                  <p className="max-w-lg text-sm leading-7 text-[#69716a] md:text-base">
                    {value.description}
                  </p>

                  <div className="hidden h-11 w-11 items-center justify-center rounded-full bg-[#f1f4ed] text-[#065617] md:flex">
                    <Icon size={20} strokeWidth={1.5} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2">
          <div className="bg-[#065617] p-8 text-white md:p-12">
            <Target size={28} strokeWidth={1.4} className="mb-10 text-white/70" />

            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-white/60">
              Our mission
            </p>

            <h2 className="font-serif text-3xl leading-snug md:text-4xl">
              To help people feel stronger, healthier and more confident every
              day through practical, high-quality nutrition.
            </h2>
          </div>

          <div className="border border-[#dfe4da] bg-[#eff1e9] p-8 md:p-12">
            <Compass size={28} strokeWidth={1.4} className="mb-10 text-[#065617]" />

            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#66816a]">
              Our vision
            </p>

            <h2 className="font-serif text-3xl leading-snug text-[#252b27] md:text-4xl">
              To become the most trusted beauty and performance nutrition brand
              in Britain.
            </h2>
          </div>
        </div>
      </section>

      {/* BRAND NOTE */}
      <section className="bg-[#e9ede3] px-6 py-20 md:py-28">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-8 text-xs font-semibold uppercase tracking-[0.25em] text-[#66816a]">
            A note from HEALTHY9
          </p>

          <div className="mb-8 flex justify-center">
            <span className="font-serif text-6xl leading-none text-[#065617]">
              “
            </span>
          </div>

          <blockquote className="font-serif text-2xl leading-relaxed text-[#253b2a] md:text-4xl md:leading-relaxed">
            We don't believe in selling unrealistic promises; we believe in
            earning your trust through what matters most: quality, honesty and
            care.
          </blockquote>

          <p className="mx-auto mt-8 max-w-3xl text-sm leading-8 text-[#687269] md:text-base">
            Our customers always come first. We believe everyone deserves
            honest, transparent and quality nutrition without confusing claims
            or unnecessary compromises. Every ingredient should have a purpose,
            every quantity should matter, and every penny you spend should
            deliver genuine value.
          </p>

          <p className="mt-10 text-xs font-semibold uppercase tracking-[0.25em] text-[#065617]">
            The HEALTHY9 promise
          </p>
        </div>
      </section>

      {/* COMPANY DETAILS */}
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#66816a]">
              The business behind the brand
            </p>

            <h2 className="font-serif text-4xl leading-tight md:text-5xl">
              Company details.
            </h2>

            <p className="mt-6 max-w-sm text-sm leading-7 text-[#69716a]">
              We believe transparency should extend beyond our ingredients to
              the company behind the products.
            </p>
          </div>

          <div className="border-t border-[#dfe4da]">
            <div className="grid gap-2 border-b border-[#dfe4da] py-7 sm:grid-cols-[180px_1fr]">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#788178]">
                Company
              </p>
              <p className="text-base leading-7">
                Healthy9 Limited, registered in the United Kingdom.
              </p>
            </div>

            <div className="grid gap-2 border-b border-[#dfe4da] py-7 sm:grid-cols-[180px_1fr]">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#788178]">
                Made by
              </p>
              <p className="text-base leading-7">
                Vencora Healthcare Private Limited, India.
                <span className="mt-1 block text-xs text-[#9a6b38]">
                  Manufacturer wording to be confirmed.
                </span>
              </p>
            </div>

            <div className="grid gap-2 border-b border-[#dfe4da] py-7 sm:grid-cols-[180px_1fr]">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#788178]">
                Contact
              </p>
              <div className="space-y-2 text-base leading-7">
                <p>Email: [CONFIRM EMAIL]</p>
                <p>WhatsApp: [CONFIRM NUMBER]</p>
                <p>Address: [CONFIRM REGISTERED ADDRESS]</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-[#065617] px-6 py-20 text-center text-white md:py-24">
        <div className="mx-auto max-w-3xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-white/60">
            Simple by choice
          </p>

          <h2 className="font-serif text-4xl leading-tight md:text-6xl">
            Get to know what goes into your daily routine.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/70 md:text-base">
            Explore our marine collagen range and find the formula that suits
            your preference.
          </p>

          <Link
            href="/shop"
            className="mt-9 inline-flex items-center gap-3 bg-white px-7 py-4 text-sm font-semibold text-[#065617] transition hover:bg-[#e9ede3]"
          >
            Explore our products <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
