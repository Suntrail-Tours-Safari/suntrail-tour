"use client";

import { useEffect, useState, useTransition } from "react";
import { useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Link, usePathname, useRouter } from "@/i18n/navigation";

export interface FilterCategory {
  slug: string;
  title: string;
}

interface Props {
  categories: FilterCategory[];
  labels: {
    search: string;
    placeholder: string;
    clearSearch: string;
    categories: string;
    all: string;
  };
}

// Search box (debounced, writes ?q=) + category pills (write ?categorie=).
// The server page reads both params and does the filtering.
export default function BlogFilters({ categories, labels }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const urlQuery = searchParams.get("q") ?? "";
  const activeCategory = searchParams.get("categorie") ?? "";
  const [value, setValue] = useState(urlQuery);

  // Keep the input in sync when the URL changes from elsewhere (reset link, back button)
  useEffect(() => setValue(urlQuery), [urlQuery]);

  // Debounced URL update while typing
  useEffect(() => {
    if (value.trim() === urlQuery.trim()) return;
    const id = setTimeout(() => {
      const next = new URLSearchParams(searchParams.toString());
      if (value.trim()) next.set("q", value.trim());
      else next.delete("q");
      const qs = next.toString();
      startTransition(() =>
        router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false }),
      );
    }, 300);
    return () => clearTimeout(id);
  }, [value, urlQuery, searchParams, pathname, router]);

  const hrefFor = (slug: string) => {
    const next = new URLSearchParams(searchParams.toString());
    if (slug) next.set("categorie", slug);
    else next.delete("categorie");
    const qs = next.toString();
    return qs ? `${pathname}?${qs}` : pathname;
  };

  const pill = (selected: boolean) =>
    `inline-flex shrink-0 items-center rounded-full border px-4 py-2.5 text-xl font-semibold transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${
      selected
        ? "border-emerald-950 bg-emerald-950 text-white shadow-sm"
        : "border-stone-200 bg-white text-stone-600 hover:border-emerald-800/40 hover:bg-emerald-50/70 hover:text-emerald-950"
    }`;

  return (
    <div
      aria-busy={isPending}
      className={`rounded-2xl border border-stone-200/90 bg-white p-4 shadow-[0_8px_30px_-20px_rgba(15,23,42,0.22)] transition-opacity sm:p-5 ${isPending ? "opacity-75" : ""}`}
    >
      <div className="grid gap-5 lg:grid-cols-[minmax(16rem,0.85fr)_minmax(0,1.5fr)] lg:items-end lg:gap-8">
        <div role="search" className="min-w-0">
          <label
            htmlFor="blog-search"
            className="mb-2 block text-md font-semibold uppercase tracking-[0.14em] text-stone-500"
          >
            {labels.search}
          </label>
          <div className="group relative flex items-center rounded-xl border border-stone-200 bg-stone-50 transition focus-within:border-emerald-800/40 focus-within:bg-white focus-within:ring-4 focus-within:ring-emerald-900/5">
            <Search
              className="ml-4 h-[18px] w-[18px] shrink-0 text-[#737a75] transition-colors group-focus-within:text-emerald-800"
              aria-hidden="true"
            />
            <Input
              id="blog-search"
              type="search"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={labels.placeholder}
              aria-label={labels.search}
              className="h-12 min-w-0 flex-1 rounded-xl border-0 !bg-transparent px-3 pr-12 text-md text-stone-900 shadow-none placeholder:!text-[#737a75] placeholder:!opacity-60 focus-visible:border-0 focus-visible:ring-0 md:text-md [&::-webkit-search-cancel-button]:hidden"
            />
            {value && (
              <button
                type="button"
                onClick={() => setValue("")}
                aria-label={labels.clearSearch}
                className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-stone-500 transition hover:bg-stone-200/70 hover:text-stone-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-emerald-700"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <nav aria-label={labels.categories} className="min-w-0">
          <p className="mb-3 !text-md font-semibold uppercase tracking-[0.12em] text-stone-600">
            {labels.categories}
          </p>
          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:thin]">
            <Link
              href={hrefFor("")}
              scroll={false}
              aria-current={!activeCategory ? "true" : undefined}
              className={pill(!activeCategory)}
            >
              {labels.all}
            </Link>
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={hrefFor(c.slug)}
                scroll={false}
                aria-current={activeCategory === c.slug ? "true" : undefined}
                className={pill(activeCategory === c.slug)}
              >
                {c.title}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </div>
  );
}
