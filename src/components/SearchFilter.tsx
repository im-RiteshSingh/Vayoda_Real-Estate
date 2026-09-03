import { Search } from "lucide-react";

import { cn } from "@/lib/utils";

export interface Filters {
  keyword: string;
  location: string;
  type: string;
  purpose: string;
  maxPrice: number;
  minArea: number;
}

export const defaultFilters: Filters = {
  keyword: "",
  location: "All",
  type: "All",
  purpose: "All",
  maxPrice: 40000000,
  minArea: 0,
};

const fieldClass =
  "w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-gold";

interface Props {
  filters: Filters;
  onChange: (next: Filters) => void;
  locations: string[];
  types: readonly string[];
  onReset?: () => void;
  className?: string;
  showPurpose?: boolean;
  typeLabel?: string;
}

export function SearchFilter({
  filters,
  onChange,
  locations,
  types,
  onReset,
  className,
  showPurpose = true,
  typeLabel = "Property Type",
}: Props) {
  const set = <K extends keyof Filters>(key: K, value: Filters[K]) =>
    onChange({ ...filters, [key]: value });

  return (
    <div className={cn("surface-card p-5 sm:p-6", className)}>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <label className="block">
          <span className="mb-2 block text-xs font-bold tracking-[0.14em] text-muted-foreground uppercase">
            Keyword
          </span>
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={filters.keyword}
              onChange={(e) => set("keyword", e.target.value)}
              placeholder="Search by title or area"
              className={cn(fieldClass, "pl-9")}
            />
          </div>
        </label>

        <label className="block">
          <span className="mb-2 block text-xs font-bold tracking-[0.14em] text-muted-foreground uppercase">
            Location
          </span>
          <select
            value={filters.location}
            onChange={(e) => set("location", e.target.value)}
            className={fieldClass}
          >
            <option value="All">All Locations</option>
            {locations.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-2 block text-xs font-bold tracking-[0.14em] text-muted-foreground uppercase">
            {typeLabel}
          </span>
          <select
            value={filters.type}
            onChange={(e) => set("type", e.target.value)}
            className={fieldClass}
          >
            <option value="All">All Types</option>
            {types.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>

        {showPurpose && (
          <label className="block">
            <span className="mb-2 block text-xs font-bold tracking-[0.14em] text-muted-foreground uppercase">
              Buy / Rent
            </span>
            <select
              value={filters.purpose}
              onChange={(e) => set("purpose", e.target.value)}
              className={fieldClass}
            >
              <option value="All">Buy or Rent</option>
              <option value="Sale">Buy</option>
              <option value="Rent">Rent</option>
            </select>
          </label>
        )}

        <label className="block">
          <span className="mb-2 block text-xs font-bold tracking-[0.14em] text-muted-foreground uppercase">
            Max Budget · ₹{(filters.maxPrice / 100000).toFixed(0)} Lakh
          </span>
          <input
            type="range"
            min={500000}
            max={40000000}
            step={500000}
            value={filters.maxPrice}
            onChange={(e) => set("maxPrice", Number(e.target.value))}
            className="mt-3 w-full accent-[var(--gold)]"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-xs font-bold tracking-[0.14em] text-muted-foreground uppercase">
            Min Area · {filters.minArea.toLocaleString("en-IN")} Sq. Ft.
          </span>
          <input
            type="range"
            min={0}
            max={9000}
            step={100}
            value={filters.minArea}
            onChange={(e) => set("minArea", Number(e.target.value))}
            className="mt-3 w-full accent-[var(--gold)]"
          />
        </label>
      </div>

      {onReset && (
        <button
          type="button"
          onClick={onReset}
          className="mt-5 rounded-full border border-border px-5 py-2 text-sm font-semibold text-foreground transition-colors hover:border-gold hover:text-gold"
        >
          Reset Filters
        </button>
      )}
    </div>
  );
}

export function applyFilters<
  T extends {
    title: string;
    location: string;
    city: string;
    type: string;
    purpose: string;
    price: number;
    area: number;
    category: string;
  },
>(items: T[], filters: Filters, typeKey: "type" | "landUse" = "type"): T[] {
  const kw = filters.keyword.trim().toLowerCase();
  return items.filter((item) => {
    if (
      kw &&
      !`${item.title} ${item.location} ${item.city} ${item.category}`.toLowerCase().includes(kw)
    )
      return false;
    if (filters.location !== "All" && item.location !== filters.location) return false;
    if (filters.type !== "All") {
      const value = (item as Record<string, unknown>)[typeKey];
      if (value !== filters.type) return false;
    }
    if (filters.purpose !== "All" && item.purpose !== filters.purpose) return false;
    if (item.purpose === "Sale" && item.price > filters.maxPrice) return false;
    if (item.area < filters.minArea) return false;
    return true;
  });
}
