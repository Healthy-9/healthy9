
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const categories = [
  {
    name: "Vitamins & Supplements",
    slug: "vitamins-supplements",
    description: "Everyday wellness essentials",
    image:
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Nutrition & Protein",
    slug: "nutrition-protein",
    description: "Fuel your everyday lifestyle",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Herbal Wellness",
    slug: "herbal-wellness",
    description: "Inspired by nature",
    image:
      "https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Personal Care",
    slug: "personal-care",
    description: "Care for yourself every day",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85",
  },
];

export default function CategorySection() {
  return (
    <section className="bg-white px-5 py-20 md:px-10 lg:py-28">
      <div className="mx-auto max-w-[1440px]">

        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-[#065617]">
              EXPLORE OUR COLLECTION
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#252b27] md:text-5xl">
              Find what makes
              <br />
              <span className="italic text-[#065617]">
                you feel better.
              </span>
            </h2>
          </div>

          <Link
            href="/categories"
            className="group flex w-fit items-center gap-2 border-b border-[#065617] pb-2 text-sm font-medium text-[#065617]"
          >
            Explore all categories
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => (
            <Link
              href={`/categories/${category.slug}`}
              key={category.slug}
              className="group"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#edf0e9]">
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent" />

                <div className="absolute bottom-0 left-0 w-full p-6 text-white">
                  <p className="mb-2 text-[11px] tracking-widest text-white/75">
                    0{index + 1} / COLLECTION
                  </p>

                  <h3 className="font-serif text-2xl leading-tight">
                    {category.name}
                  </h3>

                  <div className="mt-3 flex items-center justify-between">
                    <p className="text-xs text-white/75">
                      {category.description}
                    </p>

                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/50 transition group-hover:bg-white group-hover:text-[#065617]">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
