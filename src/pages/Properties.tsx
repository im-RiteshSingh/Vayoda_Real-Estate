import { useMemo, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";

import apartmentImg from "@/assets/apartment.jpg";
import { PageHeader } from "@/components/PageHeader";
import { PropertyCard } from "@/components/PropertyCard";
import { applyFilters, defaultFilters, SearchFilter, type Filters } from "@/components/SearchFilter";
import { locations, properties, propertyTypes } from "@/data/properties";
import { COMPANY, whatsappLink } from "@/lib/company";

export function PropertiesPage({ initial }: { initial?: Partial<Filters> }) {
  const [filters, setFilters] = useState<Filters>({ ...defaultFilters, ...initial });

  const results = useMemo(() => applyFilters(properties, filters), [filters]);

  return (
    <>
      <PageHeader
        eyebrow="All Properties"
        title="Every Listing, Verified Before It Goes Live"
        subtitle="Browse residential plots, residential land and commercial land across Patna, Bakhtiyarpur, Barh, Fatuha and Khushrupur — each one checked for title, measurement and approvals before it reaches you."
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

        <div className="mx-auto mt-14 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-ink p-10 text-center">
            <h2 className="text-2xl text-ink-foreground sm:text-3xl">
              Can't Find What You're Looking For?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink-foreground/70">
              Tell Adarsh's team your budget and preferred location — we'll put together a
              shortlist for you within 48 hours.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={whatsappLink("Hello Vayoda Real Estate, I couldn't find the property I'm looking for. Please share a shortlist.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-7 py-3.5 text-sm font-bold text-forest-foreground transition-transform hover:scale-[1.03]"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp Us
              </a>
              <a
                href={COMPANY.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-ink transition-transform hover:scale-[1.03]"
              >
                <Phone className="h-4 w-4" /> Call {COMPANY.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
