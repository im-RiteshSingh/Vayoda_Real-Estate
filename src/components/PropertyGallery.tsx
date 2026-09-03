import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

export function PropertyGallery({ images, title }: { images: string[]; title: string }) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  const go = (dir: number) => setActive((i) => (i + dir + images.length) % images.length);

  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-border bg-muted shadow-[var(--shadow-soft)]">
        <AnimatePresence mode="wait">
          <motion.img
            key={active}
            src={images[active]}
            alt={`${title} — image ${active + 1}`}
            width={1200}
            height={800}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="h-full w-full object-cover"
          />
        </AnimatePresence>

        <button
          type="button"
          aria-label="Previous image"
          onClick={() => go(-1)}
          className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 text-foreground backdrop-blur transition-colors hover:text-gold"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Next image"
          onClick={() => go(1)}
          className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 text-foreground backdrop-blur transition-colors hover:text-gold"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Open full screen"
          onClick={() => setLightbox(true)}
          className="absolute right-3 bottom-3 flex items-center gap-2 rounded-full bg-ink/85 px-4 py-2 text-xs font-bold text-ink-foreground uppercase backdrop-blur transition-colors hover:text-gold"
        >
          <Expand className="h-4 w-4" /> Full Screen
        </button>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
        {images.map((img, i) => (
          <button
            key={img + i}
            type="button"
            onClick={() => setActive(i)}
            className={cn(
              "aspect-[4/3] overflow-hidden rounded-xl border-2 transition-all",
              i === active ? "border-gold" : "border-transparent opacity-70 hover:opacity-100",
            )}
          >
            <img
              src={img}
              alt={`${title} thumbnail ${i + 1}`}
              loading="lazy"
              width={400}
              height={300}
              className="h-full w-full object-cover"
            />
          </button>
        ))}
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/95 p-4"
            onClick={() => setLightbox(false)}
          >
            <button
              type="button"
              aria-label="Close"
              className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center rounded-full border border-ink-foreground/30 text-ink-foreground"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.img
              key={active}
              src={images[active]}
              alt={`${title} full view`}
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              className="max-h-[85vh] w-auto max-w-full rounded-2xl object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
