import { motion } from "framer-motion";
import { ArrowRight, Building2, FileCheck2, LandPlot, Phone, Ruler, ShieldCheck, Trees } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";

import residentialLand from "@/assets/residential-land.jpg";
import { PageHeader } from "@/components/PageHeader";
import { PropertyCard } from "@/components/PropertyCard";
import { applyFilters, defaultFilters, SearchFilter, type Filters } from "@/components/SearchFilter";
import { SectionHeading } from "@/components/SectionHeading";
import { properties } from "@/data/properties";

const landItems = properties.filter((p) => p.type === "Land" || p.type === "Plot");
const landLocations = Array.from(new Set(landItems.map((p) => p.location))).sort();

const categoryBreakdown = [
  {
    Icon: Trees,
    title: "Residential Land",
    text: "For building your own home, standalone or gated.",
  },
  {
    Icon: Building2,
    title: "Commercial Land",
    text: "Highway-facing and high-footfall locations.",
  },
  {
    Icon: LandPlot,
    title: "Residential Plots",
    text: "Smaller, ready-to-register plots.",
  },
];

const checks = [
  {
    Icon: ShieldCheck,
    title: "Title Verification",
    text: "Clear ownership, no disputes.",
  },
  {
    Icon: Ruler,
    title: "Measurement Accuracy",
    text: "On-ground survey matches the paperwork.",
  },
  {
    Icon: FileCheck2,
    title: "Approvals",
    text: "Layout and land-use approvals confirmed.",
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
        title="Built for Long-Term Value, Not Just a Sale"
        subtitle="Land and plots selected for connectivity, growth corridors and clean paperwork — the two things that actually decide whether an investment appreciates."
        image={residentialLand}
      />

      {/* Category Breakdown */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Categories"
            title="Land & Plot Categories"
            subtitle="Three simple categories — everything verified before listing."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {categoryBreakdown.map((h, i) => (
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
        </div>
      </section>

      {/* Featured Land & Plots */}
      <section className="bg-muted/50 py-14 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Featured Land & Plots"
            title="Verified Land & Plots Across Bihar"
            subtitle="Filter by location, type or area to find the right parcel."
          />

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

      {/* What We Check */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Due Diligence"
            title="What We Check Before Listing"
            subtitle="Every parcel passes all three checks before it reaches you."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {checks.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="surface-card p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-soft text-ink">
                  <c.Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg text-foreground">{c.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="pb-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-ink p-10 text-center sm:p-14">
            <h2 className="text-2xl text-ink-foreground sm:text-3xl">
              Ready to Invest in Land That Holds Its Value?
            </h2>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/properties"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-ink transition-transform hover:scale-[1.03]"
              >
                Browse All Land <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-foreground/30 px-7 py-3.5 text-sm font-bold text-ink-foreground transition-colors hover:border-gold hover:text-gold"
              >
                <Phone className="h-4 w-4" /> Talk to Adarsh's Team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
