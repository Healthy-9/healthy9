
import { Scissors, GlassWater, CalendarCheck } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Tear",
    description: "Open one individually sealed sachet.",
    icon: Scissors,
    label: "OPEN YOUR SACHET",
  },
  {
    number: "02",
    title: "Stir",
    description:
      "Add it to 200–250 ml of your drink or food and stir.",
    icon: GlassWater,
    label: "MIX IT YOUR WAY",
  },
  {
    number: "03",
    title: "Repeat",
    description:
      "Make it part of your daily routine. One sachet a day.",
    icon: CalendarCheck,
    label: "YOUR DAILY HABIT",
  },
];

export default function HowToUse() {
  return (
    <section className="bg-[#f8f8f4] px-5 py-20 md:px-10 lg:py-24">

      <div className="mx-auto max-w-[1440px]">

        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-[650px] text-center">

          <span className="text-xs font-semibold tracking-[0.2em] text-[#065617]">
            SIMPLE BY DESIGN
          </span>

          <h2 className="mt-4 font-serif text-4xl leading-tight text-[#252b27] sm:text-5xl">
            One sachet.
            <br />
            <span className="italic text-[#065617]">
              One simple habit.
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-[#747c75] sm:text-base">
            No complicated routine. Just three simple steps to
            make marine collagen part of your day.
          </p>

        </div>

        {/* Steps */}
        <div className="relative grid gap-6 md:grid-cols-3">

          {/* Connecting Line - Desktop */}
          <div className="absolute left-[16%] right-[16%] top-[48px] hidden border-t border-dashed border-[#cbd8c7] md:block" />

          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="group relative rounded-2xl border border-[#e8ebe4] bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl sm:p-9"
              >

                {/* Step Number & Icon */}
                <div className="relative z-10 flex items-center justify-between">

                  <div className="flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[#065617] font-serif text-xl text-white shadow-md">
                    {step.number}
                  </div>

                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#edf3ed] text-[#065617] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                    <Icon size={25} strokeWidth={1.6} />
                  </div>

                </div>

                {/* Content */}
                <div className="mt-10">

                  <span className="text-[10px] font-semibold tracking-[0.17em] text-[#8a928b]">
                    {step.label}
                  </span>

                  <h3 className="mt-3 font-serif text-3xl text-[#252b27]">
                    {step.title}
                  </h3>

                  <p className="mt-4 max-w-[300px] text-sm leading-7 text-[#747c75]">
                    {step.description}
                  </p>

                </div>

                {/* Bottom Accent */}
                <div className="mt-9 h-[2px] w-10 bg-[#065617] transition-all duration-300 group-hover:w-full" />

              </div>
            );
          })}

        </div>

        {/* Bottom Note */}
        <div className="mt-10 text-center">

          <p className="text-xs font-medium tracking-wide text-[#747c75]">
            YOUR MARINE COLLAGEN ROUTINE, MADE SIMPLE.
          </p>

        </div>

      </div>

    </section>
  );
}
