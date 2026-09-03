import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Bath,
  BedDouble,
  Building2,
  Car,
  CheckCircle2,
  Heart,
  MapPin,
  Maximize,
  MessageCircle,
  Phone,
  Send,
  Sofa,
  Tag,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { PropertyCard } from "@/components/PropertyCard";
import { PropertyGallery } from "@/components/PropertyGallery";
import { getRelatedProperties } from "@/data/properties";
import { COMPANY, whatsappLink } from "@/lib/company";
import { cn } from "@/lib/utils";
import { formatArea, formatPrice, type Property } from "@/types/property";

export function PropertyDetailsPage({ property }: { property: Property }) {
  const related = getRelatedProperties(property, 3);
  const [fav, setFav] = useState(false);

  const facts = [
    { Icon: Tag, label: "Property Type", value: property.type },
    { Icon: CheckCircle2, label: "Status", value: property.status },
    { Icon: Maximize, label: "Area", value: formatArea(property.area) },
    { Icon: Building2, label: "Category", value: property.category },
    ...(property.bedrooms
      ? [{ Icon: BedDouble, label: "Bedrooms", value: `${property.bedrooms}` }]
      : []),
    ...(property.bathrooms
      ? [{ Icon: Bath, label: "Bathrooms", value: `${property.bathrooms}` }]
      : []),
    ...(property.parking ? [{ Icon: Car, label: "Parking", value: property.parking }] : []),
    ...(property.furnishing
      ? [{ Icon: Sofa, label: "Furnishing", value: property.furnishing }]
      : []),
  ];

  return (
    <>
      <div className="bg-ink pt-28 pb-10">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/properties"
            className="inline-flex items-center gap-2 text-sm font-semibold text-ink-foreground/70 transition-colors hover:text-gold"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Properties
          </Link>
          <div className="mt-5 flex flex-wrap items-start justify-between gap-6">
            <div>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-gold px-3 py-1 text-[0.68rem] font-bold tracking-wide text-ink uppercase">
                  For {property.purpose}
                </span>
                <span className="rounded-full border border-ink-foreground/25 px-3 py-1 text-[0.68rem] font-bold tracking-wide text-ink-foreground uppercase">
                  {property.category}
                </span>
              </div>
              <h1 className="mt-4 max-w-2xl text-3xl leading-tight text-ink-foreground sm:text-4xl">
                {property.title}
              </h1>
              <p className="mt-3 flex items-center gap-2 text-sm text-ink-foreground/70">
                <MapPin className="h-4 w-4 text-gold" /> {property.location}, {property.city}
              </p>
            </div>
            <div className="text-left sm:text-right">
              <p className="font-display text-3xl font-bold text-gold sm:text-4xl">
                {formatPrice(property.price)}
                {property.purpose === "Rent" && (
                  <span className="text-base font-medium text-ink-foreground/70"> /month</span>
                )}
              </p>
              <button
                type="button"
                onClick={() => setFav((v) => !v)}
                className="mt-3 inline-flex items-center gap-2 rounded-full border border-ink-foreground/25 px-4 py-2 text-xs font-bold text-ink-foreground uppercase transition-colors hover:border-gold hover:text-gold"
              >
                <Heart className={cn("h-4 w-4", fav && "fill-destructive text-destructive")} />
                {fav ? "Saved" : "Save Property"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <section className="py-12 sm:py-16">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.7fr_1fr] lg:px-8">
          <div>
            <PropertyGallery images={property.images} title={property.title} />

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {facts.map((f) => (
                <div key={f.label} className="rounded-2xl border border-border bg-card p-4">
                  <f.Icon className="h-5 w-5 text-gold" />
                  <p className="mt-3 text-xs font-bold tracking-[0.12em] text-muted-foreground uppercase">
                    {f.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-foreground">{f.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <h2 className="text-2xl text-foreground">Property Description</h2>
              <span className="gold-rule mt-3" />
              <p className="mt-5 leading-relaxed text-muted-foreground">{property.description}</p>
            </div>

            <div className="mt-10">
              <h2 className="text-2xl text-foreground">Amenities</h2>
              <span className="gold-rule mt-3" />
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {property.amenities.map((a) => (
                  <div
                    key={a}
                    className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground"
                  >
                    <CheckCircle2 className="h-4 w-4 text-forest" /> {a}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10">
              <h2 className="text-2xl text-foreground">Location</h2>
              <span className="gold-rule mt-3" />
              <div className="mt-5 flex aspect-[16/8] w-full flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-muted text-center">
                <MapPin className="h-8 w-8 text-gold" />
                <p className="mt-3 font-semibold text-foreground">
                  {property.location}, {property.city}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Google Maps view available on request during your site visit.
                </p>
              </div>
            </div>
          </div>

          {/* Enquiry card */}
          <aside>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:sticky lg:top-28"
            >
              <div className="surface-card p-6">
                <h3 className="text-xl text-foreground">Interested in this property?</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Speak with a Vayoda advisor for pricing, papers and a free site visit.
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  <a
                    href={COMPANY.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-5 py-3.5 text-sm font-bold text-ink transition-transform hover:scale-[1.02]"
                  >
                    <Phone className="h-4 w-4" /> Call Now
                  </a>
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-forest px-5 py-3.5 text-sm font-bold text-forest-foreground transition-transform hover:scale-[1.02]"
                  >
                    <MessageCircle className="h-4 w-4" /> WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      toast.success("Enquiry sent", {
                        description:
                          "Thank you for contacting Vayoda Real Estate. Our team will get back to you shortly.",
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-5 py-3.5 text-sm font-bold text-foreground transition-colors hover:border-gold hover:text-gold"
                  >
                    <Send className="h-4 w-4" /> Send Enquiry
                  </button>
                </div>

                <div className="mt-6 space-y-2 border-t border-border pt-5 text-sm text-muted-foreground">
                  <p>{COMPANY.phoneDisplay}</p>
                  <p>{COMPANY.email}</p>
                  <p>{COMPANY.hours}</p>
                </div>
              </div>
            </motion.div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-muted/50 py-16 sm:py-20">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl text-foreground sm:text-3xl">Related Properties</h2>
            <span className="gold-rule mt-3" />
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p, i) => (
                <PropertyCard key={p.id} property={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
