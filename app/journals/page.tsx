
"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, BookOpen, Search } from "lucide-react";

const categories = [
  "All",
  "Collagen Basics",
  "Ingredients Explained",
  "Everyday Nutrition",
  "About HEALTHY9",
];

const articles = [
  {
    number: "01",
    title: "What Is Marine Collagen?",
    phrase: "what is marine collagen",
    category: "Collagen Basics",
    description:
      "Understand where marine collagen comes from, what hydrolysed means and how it is used in everyday routines.",
    href: "/journal/what-is-marine-collagen",
    status: "Read article",
  },
  {
    number: "02",
    title: "Marine Collagen vs Bovine Collagen: What's the Difference?",
    phrase: "marine vs bovine collagen",
    category: "Collagen Basics",
    description:
      "Explore the differences in source, dietary requirements, allergens and what to consider when choosing.",
    href: null,
    status: "Coming soon",
  },
  {
    number: "03",
    title: "What Does Hydrolysed Collagen Mean?",
    phrase: "hydrolysed collagen meaning",
    category: "Collagen Basics",
    description:
      "A simple explanation of collagen peptides and why many collagen supplements use hydrolysed collagen.",
    href: null,
    status: "Coming soon",
  },
  {
    number: "04",
    title: "Vitamin C and Collagen: What the Rules Allow Us to Say",
    phrase: "vitamin C collagen formation",
    category: "Ingredients Explained",
    description:
      "Understand the authorised vitamin C statement and what it means in plain English.",
    href: null,
    status: "Coming soon",
  },
  {
    number: "05",
    title: "Collagen Powder vs Liquid Collagen: Which Format Suits You?",
    phrase: "collagen powder vs liquid",
    category: "Collagen Basics",
    description:
      "Compare formats, sachet convenience, taste and cost per day.",
    href: null,
    status: "Coming soon",
  },
  {
    number: "06",
    title: "How to Add Collagen to Your Day",
    phrase: "how to take collagen powder",
    category: "Everyday Nutrition",
    description:
      "Practical ways to include a collagen powder in drinks and foods such as tea, smoothies and porridge.",
    href: null,
    status: "Coming soon",
  },
  {
    number: "07",
    title: "Biotin and Niacin Explained",
    phrase: "biotin niacin what they do",
    category: "Ingredients Explained",
    description:
      "A plain-English look at the authorised statements for biotin and niacin.",
    href: null,
    status: "Coming soon",
  },
  {
    number: "08",
    title: "How to Read a Supplement Label",
    phrase: "how to read supplement label UK",
    category: "Everyday Nutrition",
    description:
      "Learn how to check ingredient lists, quantities, allergens and best-before dates.",
    href: null,
    status: "Coming soon",
  },
  {
    number: "09",
    title: "Do Collagen Supplements Have Approved Health Claims in the UK?",
    phrase: "collagen health claims UK",
    category: "About HEALTHY9",
    description:
      "What UK rules say about collagen health claims and why clear, careful wording matters.",
    href: null,
    status: "Coming soon",
  },
  {
    number: "10",
    title: "Fish Allergy and Marine Collagen: What to Know",
    phrase: "marine collagen fish allergy",
    category: "Collagen Basics",
    description:
      "Understand fish allergen labelling and why marine collagen is not suitable for people with a fish allergy.",
    href: null,
    status: "Coming soon",
  },
];

export default function JournalPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesCategory =
        activeCategory === "All" || article.category === activeCategory;

      const query = search.trim().toLowerCase();
      const matchesSearch =
        !query ||
        article.title.toLowerCase().includes(query) ||
        article.description.toLowerCase().includes(query) ||
        article.phrase.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  return (
    <main className="bg-[#f8f8f4] text-[#252b27]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#065617] px-5 py-20 text-white md:py-28">
        <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -right-8 -top-16 h-64 w-64 rounded-full border border-white/10" />

        <div className="relative mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/65">
            THE HEALTHY9 JOURNAL
          </p>

          <h1 className="mt-6 max-w-3xl text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
            Learn. Understand.
            <br />
            <span className="text-[#c9d9c5]">Decide.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-white/80 md:text-lg">
            Honest guides to collagen, ingredients and everyday nutrition.
            Clear information, without the complicated language or
            exaggerated promises.
          </p>

          <div className="mt-10 flex items-center gap-3 text-sm text-white/70">
            <BookOpen size={18} />
            <span>Understand what goes into your daily routine.</span>
          </div>
        </div>
      </section>

      {/* Intro and filters */}
      <section className="mx-auto max-w-7xl px-5 py-14 md:py-20">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#065617]">
              EXPLORE THE JOURNAL
            </p>
            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
              Knowledge, made clearer.
            </h2>
            <p className="mt-4 max-w-xl leading-7 text-[#737a71]">
              Read practical guides that help you understand ingredients,
              supplement labels and the science behind the words.
            </p>
          </div>

          <div className="relative w-full lg:max-w-sm">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8a9188]"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search journal articles"
              aria-label="Search journal articles"
              className="h-12 w-full rounded-full border border-[#dedfd7] bg-white pl-11 pr-5 text-sm outline-none transition focus:border-[#065617]"
            />
          </div>
        </div>

        {/* Category filters */}
        <div className="mt-10 flex gap-2 overflow-x-auto pb-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`shrink-0 rounded-full px-5 py-3 text-sm font-medium transition ${
                activeCategory === category
                  ? "bg-[#065617] text-white"
                  : "border border-[#dedfd7] bg-white text-[#646b63] hover:border-[#065617] hover:text-[#065617]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Article count */}
        <div className="mt-8 flex items-center justify-between border-b border-[#dedfd7] pb-5">
          <p className="text-sm text-[#737a71]">
            {filteredArticles.length}{" "}
            {filteredArticles.length === 1 ? "article" : "articles"}
          </p>
          <p className="text-xs uppercase tracking-wider text-[#8a9188]">
            HEALTHY9 JOURNAL
          </p>
        </div>

        {/* Articles */}
        {filteredArticles.length > 0 ? (
          <div className="mt-4">
            {filteredArticles.map((article, index) => (
              <article
                key={article.number}
                className="group grid gap-4 border-b border-[#dedfd7] py-8 transition md:grid-cols-[70px_1fr_auto] md:items-center md:gap-8 md:py-10"
              >
                <span className="text-sm font-medium tabular-nums text-[#9aa096]">
                  {article.number}
                </span>

                <div>
                  <div className="mb-3 flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-[#e9eee5] px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#065617]">
                      {article.category}
                    </span>
                    {article.href ? (
                      <span className="text-xs text-[#737a71]">
                        Available now
                      </span>
                    ) : (
                      <span className="text-xs text-[#92988f]">
                        Planned article
                      </span>
                    )}
                  </div>

                  <h3 className="max-w-3xl text-xl font-semibold leading-snug transition group-hover:text-[#065617] md:text-2xl">
                    {article.title}
                  </h3>

                  <p className="mt-3 max-w-2xl text-sm leading-7 text-[#737a71]">
                    {article.description}
                  </p>
                </div>

                <div className="md:text-right">
                  {article.href ? (
                    <Link
                      href={article.href}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#065617] transition hover:gap-3"
                    >
                      Read article <ArrowRight size={17} />
                    </Link>
                  ) : (
                    <span className="text-xs font-medium text-[#92988f]">
                      Coming soon
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <p className="text-lg font-semibold">No articles found.</p>
            <p className="mt-2 text-sm text-[#737a71]">
              Try another search phrase or category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveCategory("All");
              }}
              className="mt-5 text-sm font-semibold text-[#065617] underline underline-offset-4"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      {/* Editorial principle */}
      <section className="bg-white px-5 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#065617]">
              OUR APPROACH
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-5xl">
              Information before promises.
            </h2>
          </div>

          <div>
            <p className="leading-8 text-[#646b63]">
              We believe supplement information should be straightforward.
              Our journal focuses on explaining ingredients, reading labels
              and understanding what nutrition claims actually mean.
            </p>
            <p className="mt-5 font-semibold text-[#065617]">
              Clarity over claims. Always.
            </p>
          </div>
        </div>
      </section>

      {/* Shop CTA */}
      <section className="bg-[#065617] px-5 py-16 text-center text-white md:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/65">
          EXPLORE HEALTHY9
        </p>
        <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold md:text-4xl">
          Know what goes into your routine.
        </h2>
        <p className="mx-auto mt-4 max-w-xl leading-7 text-white/75">
          Explore our marine collagen range and read every ingredient clearly.
        </p>
        <Link
          href="/shop"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-[#065617] transition hover:bg-[#edf3eb]"
        >
          Explore the shop <ArrowRight size={17} />
        </Link>
        
      </section>
    </main>
  );
}
