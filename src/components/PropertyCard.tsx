import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Bath, BedDouble, Heart, MapPin, Maximize } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";
import { formatArea, formatPrice, type Property } from "@/types/property";

export function PropertyCard({ property, index = 0 }: { property: Property; index?: number }) {
  const [fav, setFav] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.07, 0.35) }}
      className="surface-card group flex flex-col overflow-hidden"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={property.images[0]}
          alt={property.title}
          loading="lazy"
          width={1200}
          height={800}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-70" />

        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <span className="rounded-full bg-ink/85 px-3 py-1 text-[0.68rem] font-bold tracking-wide text-ink-foreground uppercase backdrop-blur">
            For {property.purpose}
          </span>
          {property.featured && (
            <span className="rounded-full bg-gold px-3 py-1 text-[0.68rem] font-bold tracking-wide text-ink uppercase">
              Featured
            </span>
          )}
        </div>

        <button
          type="button"
          aria-label="Add to favourites"
          aria-pressed={fav}
          onClick={() => setFav((v) => !v)}
          className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-background/90 text-foreground backdrop-blur transition-colors hover:text-destructive"
        >
          <Heart className={cn("h-4 w-4", fav && "fill-destructive text-destructive")} />
        </button>

        <p className="absolute bottom-3 left-3 font-display text-xl font-bold text-ink-foreground">
          {formatPrice(property.price)}
          {property.purpose === "Rent" && (
            <span className="text-sm font-medium text-ink-foreground/80"> /month</span>
          )}
        </p>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <span className="text-[0.7rem] font-bold tracking-[0.16em] text-gold uppercase">
          {property.category}
        </span>
        <h3 className="mt-2 line-clamp-2 text-lg leading-snug text-foreground">{property.title}</h3>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 text-gold" />
          {property.location}, {property.city}
        </p>

        <div className="mt-4 flex flex-wrap gap-4 border-t border-border pt-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Maximize className="h-4 w-4 text-gold" /> {formatArea(property.area)}
          </span>
          {property.bedrooms ? (
            <span className="flex items-center gap-1.5">
              <BedDouble className="h-4 w-4 text-gold" /> {property.bedrooms} Beds
            </span>
          ) : null}
          {property.bathrooms ? (
            <span className="flex items-center gap-1.5">
              <Bath className="h-4 w-4 text-gold" /> {property.bathrooms} Baths
            </span>
          ) : null}
        </div>

        <Link
          to="/properties/$id"
          params={{ id: property.id }}
          className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-gold hover:text-ink"
        >
          View Details
        </Link>
      </div>
    </motion.article>
  );
}
