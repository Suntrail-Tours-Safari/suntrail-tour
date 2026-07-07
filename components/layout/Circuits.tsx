"use client";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { circuitsData } from "@/data/circuits";
import {
  CalendarDays,
  ChevronDown,
  Grid2X2,
  List,
  MapPin,
  Search,
  Star,
  Users,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

const fallbackImage = "/assets/images/destination/namibia/tour-namibie.jpg";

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
  key: keyof Pick<Circuit, "category" | "type" | "people">,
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
  const href = `/circuits/${circuit.slug}`;

  if (view === "list") {
    return (
      <Card className="circuits-card-list group overflow-hidden border border-stone-200 bg-white p-0 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
        <Link
          href={href}
          className="relative block min-h-[220px] overflow-hidden bg-stone-950 lg:min-h-full"
        >
          <Image
            src={getImage(circuit)}
            alt={circuit.title}
            fill
            sizes="(min-width: 1024px) 280px, 100vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <span className="absolute left-5 top-5 rounded-full bg-[#BA6827] px-4 py-2 text-sm font-semibold text-white shadow">
            {circuit.price}/pers.
          </span>
        </Link>

        <div className="flex min-w-0 flex-1 flex-col">
          <CardHeader className="gap-3 p-5 pb-0">
            <ul className="flex flex-wrap gap-4 text-sm text-stone-600">
              <li className="flex items-center gap-1.5">
                <MapPin className="size-4 text-[#BA6827]" /> {circuit.category}
              </li>
              <li className="flex items-center gap-1.5">
                <CalendarDays className="size-4 text-[#BA6827]" />{" "}
                {circuit.duration}
              </li>
              <li className="flex items-center gap-1.5">
                <Users className="size-4 text-[#BA6827]" /> {circuit.people}{" "}
                pers.
              </li>
            </ul>
            <CardTitle className="text-2xl font-bold leading-tight text-stone-950">
              <Link href={href}>{circuit.title}</Link>
            </CardTitle>
          </CardHeader>

          <CardContent className="flex-1 p-5 pt-3">
            <p className="line-clamp-2 text-base leading-relaxed text-stone-600">
              {circuit.desc}
            </p>
            <div className="mt-3 flex items-center gap-2 text-sm text-stone-600">
              <Star className="size-4 fill-[#BA6827] text-[#BA6827]" />
              Circuit {circuit.type}
            </div>
          </CardContent>

          <CardFooter className="justify-between gap-4 border-t border-stone-200 bg-[#FBF9F4] p-5">
            <div>
              <span className="text-sm text-stone-500">A partir de</span>
              <div className="text-2xl font-bold text-[#BA6827]">
                {circuit.price}
              </div>
            </div>
            <Link href={href} className="rts-btn btn-primary border">
              Voir details
            </Link>
          </CardFooter>
        </div>
      </Card>
    );
  }

  return (
    <Card className="group h-full overflow-hidden border border-stone-200 bg-white p-0 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <Link
        href={href}
        className="relative block h-[210px] overflow-hidden bg-stone-950"
      >
        <Image
          src={getImage(circuit)}
          alt={circuit.title}
          fill
          sizes="(min-width: 1024px) 42vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-5 top-5 rounded-full bg-[#BA6827] px-4 py-2 text-sm font-semibold text-white shadow">
          {circuit.price}/pers.
        </span>
      </Link>

      <CardHeader className="gap-3 p-5 pb-0">
        <ul className="flex flex-wrap gap-3 text-sm text-stone-600">
          <li className="flex items-center gap-1.5">
            <MapPin className="size-4 text-[#BA6827]" /> {circuit.category}
          </li>
          <li className="flex items-center gap-1.5">
            <CalendarDays className="size-4 text-[#BA6827]" />{" "}
            {circuit.duration}
          </li>
          <li className="flex items-center gap-1.5">
            <Users className="size-4 text-[#BA6827]" /> {circuit.people} pers.
          </li>
        </ul>
        <CardTitle className="text-lg font-bold leading-tight text-stone-950">
          <Link href={href}>{circuit.title}</Link>
        </CardTitle>
      </CardHeader>

      <CardContent className="flex-1 p-5 pt-3">
        <p className="line-clamp-2 text-base leading-relaxed text-stone-600">
          {circuit.desc}
        </p>
        <div className="mt-3 flex items-center gap-2 text-sm text-stone-600">
          <Star className="size-4 fill-[#BA6827] text-[#BA6827]" />
          Circuit {circuit.type}
        </div>
      </CardContent>

      <CardFooter className="justify-between gap-4 border-t border-stone-200 bg-[#FBF9F4] p-5">
        <div>
          <span className="text-sm text-stone-500">A partir de</span>
          <div className="text-2xl font-bold text-[#BA6827]">
            {circuit.price}
          </div>
        </div>
        <Link href={href} className="rts-btn btn-primary border">
          Voir details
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
  return (
    <div className="side-box">
      <h6>{title}</h6>
      <ul className="checkbox-list">
        <li className="checkbox-item">
          <label className="checkbox-label">
            <input
              type="radio"
              name={title}
              checked={value === "all"}
              onChange={() => onChange("all")}
            />
            <span>Tous</span>
          </label>
        </li>
        {options.map((option) => (
          <li className="checkbox-item" key={option.value}>
            <label className="checkbox-label">
              <input
                type="radio"
                name={title}
                checked={value === option.value}
                onChange={() => onChange(option.value)}
              />
              <span>{option.label}</span>
            </label>
            <span>{String(option.count).padStart(2, "0")}</span>
          </li>
        ))}
      </ul>
      <span className="cross">
        <ChevronDown className="size-4" />
      </span>
    </div>
  );
}

function Circuits() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [type, setType] = useState("all");
  const [people, setPeople] = useState("all");
  const [view, setView] = useState<ViewMode>("grid");

  const categories = useMemo(() => buildOptions("category"), []);
  const types = useMemo(() => buildOptions("type"), []);
  const peopleOptions = useMemo(() => buildOptions("people"), []);

  const filteredCircuits = useMemo(() => {
    const search = normalize(query.trim());

    return circuits.filter((circuit) => {
      const matchesSearch =
        !search ||
        [circuit.title, circuit.desc, circuit.category, circuit.type]
          .filter(Boolean)
          .some((value) => normalize(String(value)).includes(search));
      const matchesCategory =
        category === "all" || circuit.category === category;
      const matchesType = type === "all" || circuit.type === type;
      const matchesPeople =
        people === "all" || String(circuit.people) === people;

      return matchesSearch && matchesCategory && matchesType && matchesPeople;
    });
  }, [category, people, query, type]);

  const resetFilters = () => {
    setQuery("");
    setCategory("all");
    setType("all");
    setPeople("all");
  };

  return (
    <>
      <div className="rts__section advance__search__section is__home__one home-hiking inner circuits-search-strip">
        <div className="container">
          <div className="form-area">
            <label className="custom-select circuits-search-field">
              <p className="tag">Recherche</p>
              <Search className="dropdown-icon size-4 text-[#BA6827]" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Nom du circuit"
                className="custom-select-trigger w-full bg-transparent outline-none"
              />
            </label>
            <label className="custom-select circuits-native-select">
              <p className="tag">Categorie</p>
              <ChevronDown className="dropdown-icon size-4 text-[#BA6827]" />
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                <option value="all">Toutes categories</option>
                {categories.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="custom-select circuits-native-select">
              <p className="tag">Type</p>
              <ChevronDown className="dropdown-icon size-4 text-[#BA6827]" />
              <select
                value={type}
                onChange={(event) => setType(event.target.value)}
              >
                <option value="all">Tous types</option>
                {types.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="custom-select circuits-native-select">
              <p className="tag">Voyageurs</p>
              <ChevronDown className="dropdown-icon size-4 text-[#BA6827]" />
              <select
                value={people}
                onChange={(event) => setPeople(event.target.value)}
              >
                <option value="all">Tous voyageurs</option>
                {peopleOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
            <div className="button-area">
              <button
                type="button"
                onClick={resetFilters}
                className="rts-btn btn-primary border"
              >
                <X className="size-4" /> Reset
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="rts-tour-area inner rts-section-gap circuits-tour-area">
        <div className="container">
          <div className="section-inner">
            <div className="row g-5">
              <div className="col-xl-3 col-lg-4">
                <div className="sticky-top circuits-sidebar-sticky">
                  <aside className="left-sidebar-area radius-10">
                    <h2 className="title">Tous nos circuits</h2>
                    <FilterGroup
                      title="Categorie"
                      options={categories}
                      value={category}
                      onChange={setCategory}
                    />
                    <FilterGroup
                      title="Type de voyage"
                      options={types}
                      value={type}
                      onChange={setType}
                    />
                    <FilterGroup
                      title="Voyageurs"
                      options={peopleOptions}
                      value={people}
                      onChange={setPeople}
                    />
                  </aside>
                </div>
              </div>

              <div className="col-xl-9 col-lg-8">
                <div className="filter-small-top-full mb--30">
                  <div className="left-filter">
                    <span>
                      {filteredCircuits.length} circuit
                      {filteredCircuits.length > 1 ? "s" : ""} trouve
                      {filteredCircuits.length > 1 ? "s" : ""}
                    </span>
                  </div>
                  <div className="flex flex-nowrap items-center justify-center gap-3 sm:justify-end">
                    <button
                      type="button"
                      className="filter"
                      onClick={resetFilters}
                    >
                      Clear Filter
                    </button>
                    <ul
                      className="nav nav-tabs flex-nowrap items-center gap-2"
                      role="tablist"
                    >
                      <li className="nav-item" role="presentation">
                        <button
                          className={`nav-link inline-flex size-10 items-center justify-center ${view === "grid" ? "active" : ""}`}
                          type="button"
                          aria-label="Vue grille"
                          onClick={() => setView("grid")}
                        >
                          <Grid2X2 className="size-4" />
                        </button>
                      </li>
                      <li className="nav-item" role="presentation">
                        <button
                          className={`nav-link inline-flex size-10 items-center justify-center ${view === "list" ? "active" : ""}`}
                          type="button"
                          aria-label="Vue liste"
                          onClick={() => setView("list")}
                        >
                          <List className="size-4" />
                        </button>
                      </li>
                    </ul>
                  </div>
                </div>

                {filteredCircuits.length > 0 ? (
                  view === "grid" ? (
                    <div className="row g-5">
                      {filteredCircuits.map((circuit) => (
                        <div className="col-xl-4 col-md-6" key={circuit.id}>
                          <CircuitCard circuit={circuit} view="grid" />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="tour-list-area d-flex flex-column gap-5">
                      {filteredCircuits.map((circuit) => (
                        <CircuitCard
                          circuit={circuit}
                          view="list"
                          key={circuit.id}
                        />
                      ))}
                    </div>
                  )
                ) : (
                  <div className="circuits-empty radius-10 border text-center">
                    <h3>Aucun circuit ne correspond a ces filtres.</h3>
                    <p>
                      Elargissez votre recherche ou demandez-nous un itineraire
                      sur mesure.
                    </p>
                    <button
                      type="button"
                      className="rts-btn btn-primary border"
                      onClick={resetFilters}
                    >
                      Reinitialiser les filtres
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
