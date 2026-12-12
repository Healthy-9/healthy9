
import {
  Fish,
  PackageCheck,
  ClipboardCheck,
  ShieldCheck,
  Leaf,
} from "lucide-react";

const trustItems = [
  {
    name: "Marine collagen from fish",
    icon: Fish,
  },
  {
    name: "Individually sealed sachets",
    icon: PackageCheck,
  },
  {
    name: "Clear, honest labelling",
    icon: ClipboardCheck,
  },
  {
    name: "Halal",
    icon: ShieldCheck,
    confirmed: false,
  },
  {
    name: "Non-GMO",
    icon: Leaf,
    confirmed: false,
  },
];

export default function TrustBar() {
  // Show only verified claims
  const visibleItems = trustItems.filter(
    (item) => item.confirmed !== false
  );

  return (
    <section className="border-y border-[#e9e9e2] bg-white">
      <div className="mx-auto max-w-[1440px] px-5 py-7 md:px-10 lg:py-8">

        <div className="grid grid-cols-2 gap-y-7 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">

          {visibleItems.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.name}
                className="flex items-center justify-center gap-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#edf3ed] text-[#065617]">
                  <Icon size={19} strokeWidth={1.7} />
                </div>

                <p className="max-w-[150px] text-xs font-medium leading-5 text-[#424a43] sm:text-sm">
                  {item.name}
                </p>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
