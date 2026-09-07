import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";

import villa from "@/assets/villa.jpg";

interface Props {
  title?: string;
  subtitle?: string;
}

export function CTASection({
  title = "Looking for Your Dream Property?",
  subtitle = "Talk to Adarsh and his team — no obligation, just honest advice.",
}: Props) {
  return (
    <section className="relative overflow-hidden py-24">
      <img
        src={villa}
        alt="Luxury villa at twilight"
        loading="lazy"
        width={1200}
        height={800}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-ink/85" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto w-full max-w-3xl px-4 text-center sm:px-6"
      >
        <span className="eyebrow">Let's Get Started</span>
        <h2 className="mt-4 text-3xl text-ink-foreground sm:text-4xl lg:text-5xl">{title}</h2>
        <p className="mt-5 text-base leading-relaxed text-ink-foreground/75 sm:text-lg">
          {subtitle}
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/properties"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-ink shadow-[var(--shadow-gold)] transition-transform hover:scale-[1.03]"
          >
            Explore Properties <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-foreground/30 px-7 py-3.5 text-sm font-bold text-ink-foreground transition-colors hover:border-gold hover:text-gold"
          >
            <Phone className="h-4 w-4" /> Contact Our Team
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
