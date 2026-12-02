"use client";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from "@/components/ui/pagination";
import { circuitsData } from "@/data/circuits";
import {
  Bird,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Grid2X2,
  LayoutGrid,
  List,
  MapPin,
  Search,
  SearchIcon,
  Star,
  Users,
  X,
} from "lucide-react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "../ui/button";

const fallbackImage = "/assets/images/destination/namibia/tour-namibie.jpg";
const circuitsPerPage = 9;

const circuits = Array.from(
  new Map(circuitsData.map((circuit) => [circuit.id, circuit])).values(),
);

type Circuit = (typeof circuits)[number];
type ViewMode = "grid" | "list";

type FilterOption = {
  label: string;
  value: string;
  count: number;
};

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function buildOptions(
  key: keyof Pick<Circuit, "category" | "categorie" | "type" | "people">,
) {
  const counts = new Map<string, number>();

  circuits.forEach((circuit) => {
    const rawValue = circuit[key];
    if (rawValue === undefined || rawValue === null || rawValue === "") {
      return;
    }

    const value = String(rawValue);
    counts.set(value, (counts.get(value) ?? 0) + 1);
  });

  return Array.from(counts.entries()).map(([value, count]) => ({
    label:
      key === "people" ? `${value} personne${value === "1" ? "" : "s"}` : value,
    value,
    count,
  }));
}

function getImage(circuit: Circuit) {
  return circuit.image?.startsWith("/assets/") ? circuit.image : fallbackImage;
}

function CircuitCard({ circuit, view }: { circuit: Circuit; view: ViewMode }) {
  const t = useTranslations("Tours");
  const circuitTranslations = t.raw("circuitTranslations") as Record<string, Partial<Circuit>>;
  const filterTranslations = t.raw("filterValueTranslations") as Record<string, string>;
  const localized = { ...circuit, ...circuitTranslations[circuit.slug] };
  localized.category = filterTranslations[circuit.category] ?? localized.category;
  localized.type = filterTranslations[circuit.type] ?? localized.type;
  const href = `/circuits/${circuit.slug}`;

  if (view === "list") {
    return (
      <Card className="circuits-card-list group grid grid-cols-1 overflow-hidden rounded-2xl border border-stone-200/70 bg-white p-0 shadow-[0_2px_12px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)] lg:grid-cols-[280px_1fr]">
        <Link
          href={href}
          className="relative block aspect-[4/3] overflow-hidden bg-stone-950 lg:aspect-auto lg:h-full"
        >
          <Image
            src={getImage(circuit)}
            alt={localized.title}
            fill
            sizes="(min-width: 1024px) 280px, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
          <span className="absolute left-4 top-4 rounded-2xl bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-stone-800 backdrop-blur-sm">
            {localized.category}
          </span>
        </Link>

        <div className="flex min-w-0 flex-1 flex-col justify-between p-6">
          <div>
            <div className="mb-3 flex items-center gap-2 text-[13px] font-medium text-[#BA6827]">
              <Star className="size-3.5 fill-[#BA6827]" />
              <span>{t("tripTypeLabel")} {localized.type}</span>
            </div>

            <h5 className="line-clamp-2 text-xl font-bold leading-snug tracking-tight text-stone-950">
              <Link
                href={href}
                className="block transition-colors group-hover:text-[#BA6827]"
              >
                {localized.title}
              </Link>
            </h5>

            <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-stone-500">
              {localized.desc}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-stone-100 pt-4">
            <ul className="flex flex-wrap items-center gap-4 text-sm text-stone-600">
              <li className="flex items-center gap-1.5">
                <CalendarDays className="size-8 text-stone-400" />
                {circuit.duration} {t("days")}
              </li>
              <li className="flex items-center gap-1.5 border-l border-stone-200 pl-4">
                <Users className="size-8 text-stone-400" />
                {circuit.people} {t("travellerUnit")}
              </li>
            </ul>

            <div className="flex items-center gap-4">
              <div className="text-right leading-tight">
                <span className="block text-[11px] uppercase tracking-wide text-stone-400">
                  {t("startingAt")}
                </span>
                <span className="text-lg font-bold text-stone-950">
                  {circuit.price}
                  <span className="text-sm font-medium text-stone-400">
                    {" "}
                    {t("perPersonShort")}
                  </span>
                </span>
              </div>
              <Link
                href={href}
                className="circuits-details-link inline-flex items-center gap-1.5 whitespace-nowrap rounded-2xl border border-stone-200 px-4 py-2 text-xl font-semibold text-stone-900 transition-colors group-hover:border-[#BA6827] group-hover:bg-[#BA6827] group-hover:!text-white hover:!text-white focus-visible:!text-white"
              >
                {t("tourDetails")}
                <ChevronDown className="size-3.5 -rotate-90" />
              </Link>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200/70 bg-white p-0 shadow-[0_2px_12px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(0,0,0,0.09)]">
      <Link
        href={href}
        className="relative block aspect-[4/3] overflow-hidden bg-stone-950"
      >
        <Image
          src={getImage(circuit)}
          alt={localized.title}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

        <span className="absolute left-4 top-4 rounded-2xl bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-stone-800 backdrop-blur-sm">
          {localized.category}
        </span>

        <span className="absolute right-4 top-4 rounded-2xl bg-[#BA6827] px-3 py-2 text-[11px] font-semibold text-white backdrop-blur-sm">
          {circuit.price}
          <span className="font-normal text-white/70"> {t("perPersonShort")}</span>
        </span>
      </Link>

      <CardContent className="flex flex-1 flex-col px-6">
        <div className="mb-2 flex items-center gap-1.5 text-[13px] font-medium text-[#BA6827]">
          <Star className="size-3.5 fill-[#BA6827]" />
          <span>{t("tripTypeLabel")} {localized.type}</span>
        </div>

        <h5 className="line-clamp-2 text-lg font-bold leading-snug tracking-tight text-stone-950">
          <Link
            href={href}
            className="block transition-colors group-hover:text-[#BA6827]"
          >
            {localized.title}
          </Link>
        </h5>

        <span className="line-clamp-2 flex-1 text-[15px] leading-relaxed text-stone-500">
          {localized.desc}
        </span>

        <ul className="flex items-center gap-4 text-sm text-stone-600">
          <li className="flex items-center gap-1.5">
            <CalendarDays className="size-8 text-stone-400" />
            {circuit.duration} {t("days")}
          </li>
          <li className="flex items-center gap-1.5 border-l border-stone-200 pl-4">
            <Users className="size-8 text-stone-400" />
            {circuit.people} {t("travellerUnit")}
          </li>
        </ul>
      </CardContent>

      <CardFooter className="border-t border-stone-100 py-4">
        <Link
          href={href}
          className="circuits-details-link flex w-full items-center justify-center gap-1.5 rounded-2xl border border-stone-200 py-3 text-xl font-semibold text-stone-900 transition-colors group-hover:border-[#BA6827] group-hover:bg-[#BA6827] group-hover:!text-white hover:!text-white focus-visible:!text-white"
        >
          {t("tourDetails")}
          <ChevronDown className="size-3.5 -rotate-90" />
        </Link>
      </CardFooter>
    </Card>
  );
}

function FilterGroup({
  title,
  options,
  value,
  onChange,
}: {
  title: string;
  options: FilterOption[];
  value: string;
  onChange: (value: string) => void;
}) {
  const t = useTranslations("Tours");
  const groupName = title
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");

  const radioId = (radioValue: string) =>
    `filter-${groupName}-${String(radioValue)
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "")}`;

  return (
    <div className="side-box">
      <h6>{title}</h6>
      <div role="radiogroup" aria-label={title}>
        <ul className="checkbox-list">
          <li className="checkbox-item">
            <label className="!m-0 !flex !flex-row !items-center !gap-3 whitespace-nowrap cursor-pointer">
              <input
                type="radio"
                name={groupName}
                value="all"
                id={radioId("all")}
                checked={value === "all"}
                onChange={() => onChange("all")}
                className="!relative !m-0 !block !size-4 !h-4 !w-4 !max-w-none shrink-0 cursor-pointer !appearance-auto !rounded-full !opacity-100 accent-[#BA6827]"
              />
              <span>{t("all")}</span>
            </label>
          </li>
          {options.map((option) => (
            <li className="checkbox-item" key={option.value}>
              <label className="!m-0 !flex !flex-row !items-center !gap-3 whitespace-nowrap cursor-pointer">
                <input
                  type="radio"
                  name={groupName}
                  value={option.value}
                  id={radioId(option.value)}
                  checked={value === option.value}
                  onChange={() => onChange(option.value)}
                  className="!relative !m-0 !block !size-4 !h-4 !w-4 !max-w-none shrink-0 cursor-pointer !appearance-auto !rounded-full !opacity-100 accent-[#BA6827]"
                />
                <span>{option.label}</span>
              </label>
              <span>{String(option.count).padStart(2, "0")}</span>
            </li>
          ))}
        </ul>
      </div>
      <span className="cross">
        <ChevronDown className="size-4" />
      </span>
    </div>
  );
}

function Circuits({ initialBirding = false }: { initialBirding?: boolean }) {
  const t = useTranslations("Tours");
  const filterValueTranslations = t.raw("filterValueTranslations") as Record<string, string>;
  const circuitTranslations = t.raw("circuitTranslations") as Record<string, Partial<Circuit>>;
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [type, setType] = useState("all");
  const [people, setPeople] = useState("all");
  const [birdingOnly, setBirdingOnly] = useState(initialBirding);
  const site = useTranslations("Site");

  // "Birding tours" links arrive as /circuits?birding=1; the page passes it in.
  useEffect(() => {
    setBirdingOnly(initialBirding);
  }, [initialBirding]);
  const [view, setView] = useState<ViewMode>("grid");
  const [currentPage, setCurrentPage] = useState(1);

  const categories = useMemo(() => buildOptions("categorie"), []);
  const types = useMemo(() => buildOptions("type"), []);
  const peopleOptions = useMemo(() => buildOptions("people"), []);
  const translatedCategories = categories.map((option) => ({
    ...option,
    label: filterValueTranslations[option.value] ?? option.label,
  }));
  const translatedTypes = types.map((option) => ({
    ...option,
    label: filterValueTranslations[option.value] ?? option.label,
  }));
  const translatedPeopleOptions = peopleOptions.map((option) => ({
    ...option,
    label: `${option.value} ${option.value === "1" ? t("travellerUnitSingular") : t("travellerUnit")}`,
  }));

  const filteredCircuits = useMemo(() => {
    const search = normalize(query.trim());

    return circuits.filter((circuit) => {
      const matchesSearch =
        !search ||
        [
          circuit.title,
          circuit.desc,
          circuitTranslations[circuit.slug]?.title,
          circuitTranslations[circuit.slug]?.desc,
          filterValueTranslations[circuit.categorie] ?? circuit.categorie,
          filterValueTranslations[circuit.category] ?? circuit.category,
          filterValueTranslations[circuit.type] ?? circuit.type,
        ]
          .filter(Boolean)
          .some((value) => normalize(String(value)).includes(search));
      const matchesCategory =
        category === "all" || circuit.categorie === category;
      const matchesType = type === "all" || circuit.type === type;
      const matchesPeople = people === "all" || String(circuit.people) === people;
      const matchesBirding = !birdingOnly || circuit.birding;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesType &&
        matchesPeople &&
        matchesBirding
      );
    });
  }, [birdingOnly, category, people, query, type]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCircuits.length / circuitsPerPage),
  );

  const paginatedCircuits = useMemo(() => {
    const start = (currentPage - 1) * circuitsPerPage;

    return filteredCircuits.slice(start, start + circuitsPerPage);
  }, [currentPage, filteredCircuits]);

  useEffect(() => {
    setCurrentPage(1);
  }, [birdingOnly, category, people, query, type]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const goToPage = (page: number) => {
    setCurrentPage(Math.min(Math.max(page, 1), totalPages));
  };

  const resetFilters = () => {
    setQuery("");
    setCategory("all");
    setType("all");
    setPeople("all");
    setBirdingOnly(false);
    setCurrentPage(1);
  };

  return (
    <>
      <div className="rts__section advance__search__section is__home__one home-hiking inner circuits-search-strip">
        <div className="container">
          <div className="form-area">
            <label className="custom-select circuits-search-field">
              <p className="tag">{t("search")}</p>
              {/* <Search className="dropdown-icon size-4 text-[#BA6827]" /> */}
              <InputGroup className="w-full py-4">
                <InputGroupInput
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={t("searchTour")}
                />
                <InputGroupAddon align="inline-end">
                  <SearchIcon />
                </InputGroupAddon>
              </InputGroup>
            </label>
            <label className="custom-select circuits-native-select">
              <p className="tag">{t("category")}</p>
              {/* <ChevronDown className="dropdown-icon size-8 text-[#BA6827]" /> */}
              <Select
                value={category}
                onValueChange={(value) =>
                  setCategory(value ?? "all")
                }
              >
                <SelectTrigger className="py-4">
                  <SelectValue placeholder={t("allCategories")} />
                </SelectTrigger>
                <SelectContent side="bottom">
                  <SelectGroup>
                    <SelectItem
                      key="all"
                      value="all"
                      className="text-md font-normal"
                    >
                      {t("allCategories")}
                    </SelectItem>
                    {translatedCategories.map((option) => (
                      <SelectItem
                        key={option.value}
                        value={option.value}
                        className="text-md font-normal"
                      >
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </label>
            <label className="custom-select circuits-native-select">
              <p className="tag">{t("type")}</p>
              {/* <ChevronDown className="dropdown-icon size-4 text-[#BA6827]" /> */}
              <Select
                value={type}
                onValueChange={(value) => setType(value ?? "all")}
              >
                <SelectTrigger className="py-4">
                  <SelectValue placeholder={t("allTypes")} />
                </SelectTrigger>
                <SelectContent side="bottom">
                  <SelectGroup>
                    <SelectItem
                      key="all"
                      value="all"
                      className="text-md font-normal"
                    >
                      {t("allTypes")}
                    </SelectItem>
                    {translatedTypes.map((option) => (
                      <SelectItem
                        key={option.value}
                        value={option.value}
                        className="text-md font-normal"
                      >
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </label>
            <label className="custom-select circuits-native-select">
              <p className="tag">{t("travellers")}</p>
              {/* <ChevronDown className="dropdown-icon size-4 text-[#BA6827]" /> */}
              <Select
                value={people}
                onValueChange={(value) => setPeople(value ?? "all")}
              >
                <SelectTrigger className="py-4">
                  <SelectValue placeholder={t("allTravellers")} />
                </SelectTrigger>
                <SelectContent side="bottom">
                  <SelectGroup>
                    <SelectItem
                      key="all"
                      value="all"
                      className="text-md font-normal"
                    >
                      {t("allTravellers")}
                    </SelectItem>
                    {translatedPeopleOptions.map((option) => (
                      <SelectItem
                        key={option.value}
                        value={option.value}
                        className="text-md font-normal"
                      >
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </label>
            <div className="button-area">
              <Button
                type="button"
                onClick={resetFilters}
                className="rts-btn btn-primary border bg-[#BA6827]"
              >
                <X className="size-4" /> {t("reset")}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="rts-tour-area inner rts-section-gap circuits-tour-area">
        <div className="container-x">
          <div className="section-inner">
            <div className="row g-5">
              <div className="col-xl-3 col-lg-4">
                <div className="sticky-top circuits-sidebar-sticky">
                  <aside className="left-sidebar-area radius-10">
                    <h2 className="title">{t("allTours")}</h2>
                    <FilterGroup
                      title={t("category")}
                      options={translatedCategories}
                      value={category}
                      onChange={setCategory}
                    />
                    <FilterGroup
                      title={t("tourType")}
                      options={translatedTypes}
                      value={type}
                      onChange={setType}
                    />
                    <FilterGroup
                      title={t("travellers")}
                      options={translatedPeopleOptions}
                      value={people}
                      onChange={setPeople}
                    />
                  </aside>
                </div>
              </div>

              <div className="col-xl-9 col-lg-8">
                <div className="filter-small-top-full mb--30">
                  <div className="left-filter st-birding-row">
                    <span>
                      {filteredCircuits.length} {t("toursFound")}
                    </span>
                    <button
                      type="button"
                      className="st-birding-switch"
                      aria-pressed={birdingOnly}
                      title={site("tours.birdingHint")}
                      onClick={() => setBirdingOnly((value) => !value)}
                    >
                      <Bird size={18} aria-hidden="true" />
                      {site("tours.birdingOnly")}
                    </button>
                  </div>
                  <div className="ml-auto flex shrink-0 flex-nowrap items-center justify-end gap-2">
                    {/* <Button
                      type="button"
                      variant="outline"
                      className="h-10 gap-2 border-neutral-200 bg-white px-3.5 text-sm font-medium text-neutral-700 shadow-sm transition-colors hover:border-neutral-300 hover:bg-neutral-50 hover:text-neutral-950 focus-visible:ring-2 focus-visible:ring-[#DA6C24]/30"
                      onClick={resetFilters}
                    >
                      <X className="size-4" aria-hidden="true" />
                      <span>{t("clearFilters")}</span>
                    </Button> */}
                    <div
                      className="-mr-[3.5px] inline-flex h-auto w-[157px] min-w-[157px] shrink-0 flex-nowrap items-center justify-between gap-2 border border-neutral-200 bg-transparent p-1"
                      role="group"
                        aria-label={t("displayMode")}
                    >
                      <Button
                        variant="ghost"
                        className={`!h-auto !w-[72px] !min-w-[72px] !max-w-[72px] py-3 !bg-[#BA6827] !text-white transition-all hover:!bg-[#BA6827] hover:!text-white focus-visible:ring-2 focus-visible:ring-[#DA6C24]/30 ${
                          view === "grid" ? "" : ""
                        }`}
                        type="button"
                        aria-label={t("gridView")}
                        aria-pressed={view === "grid"}
                        title={t("gridView")}
                        onClick={() => setView("grid")}
                      >
                        {/* <Grid2X2 className="size-8" aria-hidden="true" /> */}
                        <LayoutGrid className="size-10" aria-hidden="true" />
                      </Button>

                      <Button
                        variant="ghost"
                        className={`!h-auto !w-[72px] !min-w-[72px] !max-w-[72px] py-3 !border-1 !border-[#BA6827] transition-all hover:bg-white hover:text-neutral-950 focus-visible:ring-2 focus-visible:ring-[#DA6C24]/30 ${
                          view === "list"
                            ? "bg-white text-[#DA6C24] shadow-none hover:text-[#DA6C24]"
                            : "text-neutral-500"
                        }`}
                        type="button"
                        aria-label={t("listView")}
                        aria-pressed={view === "list"}
                        title={t("listView")}
                        onClick={() => setView("list")}
                      >
                        <List className="size-10" aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                </div>
                {filteredCircuits.length > 0 ? (
                  <>
                    {view === "grid" ? (
                      <div className="row g-5">
                        {paginatedCircuits.map((circuit) => (
                          <div className="col-xl-4 col-md-6" key={circuit.id}>
                            <CircuitCard circuit={circuit} view="grid" />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="tour-list-area d-flex flex-column gap-5">
                        {paginatedCircuits.map((circuit) => (
                          <CircuitCard
                            circuit={circuit}
                            view="list"
                            key={circuit.id}
                          />
                        ))}
                      </div>
                    )}

                    {totalPages > 1 ? (
                      <Pagination className="mt-12 justify-center">
                        <PaginationContent className="justify-center gap-3">
                          <PaginationItem>
                            <button
                              type="button"
                              disabled={currentPage === 1}
                              className="inline-flex h-15 items-center gap-1.5 rounded-lg px-6 text-lg font-medium transition-colors hover:bg-stone-100 disabled:pointer-events-none disabled:opacity-50"
                              onClick={() => goToPage(currentPage - 1)}
                            >
                              <ChevronLeft className="size-5" />
                              <span>{t("previous")}</span>
                            </button>
                          </PaginationItem>

                          {Array.from({ length: totalPages }, (_, index) => {
                            const page = index + 1;

                            return (
                              <PaginationItem key={page}>
                                <button
                                  type="button"
                                  aria-current={
                                    page === currentPage ? "page" : undefined
                                  }
                                  className={`circuits-page-button inline-flex h-15 min-w-15 items-center justify-center rounded-lg px-5 text-lg font-semibold transition-colors ${
                                    page === currentPage
                                      ? "circuits-page-button-active !bg-[#BA6827] !text-white shadow-sm"
                                      : "text-stone-700 hover:bg-stone-100"
                                  }`}
                                  onClick={() => goToPage(page)}
                                >
                                  {page}
                                </button>
                              </PaginationItem>
                            );
                          })}

                          <PaginationItem>
                            <button
                              type="button"
                              disabled={currentPage === totalPages}
                              className="inline-flex h-15 items-center gap-1.5 rounded-lg px-6 text-lg font-medium transition-colors hover:bg-stone-100 disabled:pointer-events-none disabled:opacity-50"
                              onClick={() => goToPage(currentPage + 1)}
                            >
                              <span>{t("next")}</span>
                              <ChevronRight className="size-5" />
                            </button>
                          </PaginationItem>
                        </PaginationContent>
                      </Pagination>
                    ) : null}
                  </>
                ) : (
                  <div className="circuits-empty radius-10 border text-center">
                    <h3>{t("noToursMatch")}</h3>
                    <p>
                      {t("broadenSearch")}
                    </p>
                    <button
                      type="button"
                      className="rts-btn btn-primary border"
                      onClick={resetFilters}
                    >
                      {t("resetFilters")}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Circuits;
