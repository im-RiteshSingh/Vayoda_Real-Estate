import { useMemo, useState } from "react";

import apartmentImg from "@/assets/apartment.jpg";
import { PageHeader } from "@/components/PageHeader";
import { PropertyCard } from "@/components/PropertyCard";
import { applyFilters, defaultFilters, SearchFilter, type Filters } from "@/components/SearchFilter";
import { locations, properties, propertyTypes } from "@/data/properties";

export function PropertiesPage({ initial }: { initial?: Partial<Filters> }) {
  const [filters, setFilters] = useState<Filters>({ ...defaultFilters, ...initial });

  const results = useMemo(() => applyFilters(properties, filters), [filters]);

  return (
    <>
      <PageHeader
        eyebrow="Listings"
        title="Explore Properties"
        subtitle="Discover properties that match your lifestyle and investment goals."
        image={apartmentImg}
      />

      <section className="py-14 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SearchFilter
            filters={filters}
            onChange={setFilters}
            locations={locations}
            types={propertyTypes}
            onReset={() => setFilters(defaultFilters)}
          />

          <p className="mt-8 text-sm text-muted-foreground">
            Showing <span className="font-bold text-foreground">{results.length}</span> of{" "}
            {properties.length} properties
          </p>

          {results.length === 0 ? (
            <div className="mt-8 rounded-3xl border border-dashed border-border p-14 text-center">
              <h3 className="text-xl text-foreground">No properties match your filters</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Try clearing the location filter or reducing the minimum area.
              </p>
            </div>
          ) : (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((p, i) => (
                <PropertyCard key={p.id} property={p} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
