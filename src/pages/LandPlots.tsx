import { motion } from "framer-motion";
import { Compass, FileCheck2, TrendingUp } from "lucide-react";
import { useMemo, useState } from "react";

import residentialLand from "@/assets/residential-land.jpg";
import { CTASection } from "@/components/CTASection";
import { PageHeader } from "@/components/PageHeader";
import { PropertyCard } from "@/components/PropertyCard";
import { applyFilters, defaultFilters, SearchFilter, type Filters } from "@/components/SearchFilter";
import { properties } from "@/data/properties";

const landItems = properties.filter((p) => p.type === "Land" || p.type === "Plot");
const landLocations = Array.from(new Set(landItems.map((p) => p.location))).sort();

const highlights = [
  {
    Icon: FileCheck2,
    title: "Clear-Title Land Only",
    text: "Mutation, rasid and encumbrance checked by our legal desk before listing.",
  },
  {
    Icon: TrendingUp,
    title: "Growth Corridors",
    text: "Parcels across Patna, Bakhtiyarpur, Fatuha, Khushrupur and Barh with strong appreciation.",
  },
  {
    Icon: Compass,
    title: "Site Visit Support",
    text: "Free guided site visits with boundary demarcation and measurement.",
  },
];

export function LandPlotsPage() {
  const [filters, setFilters] = useState<Filters>({ ...defaultFilters, purpose: "All" });

  const results = useMemo(
    () => applyFilters(landItems, filters, "landUse"),
    [filters],
  );

  return (
    <>
      <PageHeader
        eyebrow="Land & Plots"
        title="Find the Perfect Land for Your Future"
        subtitle="Residential and commercial land parcels, gated plots and highway-facing investment land across Bihar."
        image={residentialLand}
      />

      <section className="py-14 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-3">
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="surface-card p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest text-forest-foreground">
                  <h.Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg text-foreground">{h.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{h.text}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-12">
            <SearchFilter
              filters={filters}
              onChange={setFilters}
              locations={landLocations}
              types={["Residential", "Commercial"]}
              typeLabel="Residential / Commercial"
              showPurpose={false}
              onReset={() => setFilters({ ...defaultFilters, purpose: "All" })}
            />
          </div>

          <p className="mt-8 text-sm text-muted-foreground">
            Showing <span className="font-bold text-foreground">{results.length}</span> of{" "}
            {landItems.length} land listings
          </p>

          {results.length === 0 ? (
            <div className="mt-8 rounded-3xl border border-dashed border-border p-14 text-center">
              <h3 className="text-xl text-foreground">No land matches your filters</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Adjust the location or area range to see more parcels.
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

      <CTASection />
    </>
  );
}
