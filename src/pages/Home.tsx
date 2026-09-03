import { Link, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Building,
  Building2,
  Castle,
  ClipboardCheck,
  Handshake,
  Home as HomeIcon,
  IndianRupee,
  LandPlot,
  MapPin,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Trees,
  Users,
} from "lucide-react";
import { useState } from "react";

import heroImage from "@/assets/hero.jpg";
import { CTASection } from "@/components/CTASection";
import { PropertyCard } from "@/components/PropertyCard";
import { SectionHeading } from "@/components/SectionHeading";
import { Testimonials } from "@/components/Testimonials";
import { categories, locations, properties, propertyTypes } from "@/data/properties";
import { useCountUp } from "@/hooks/useCountUp";
import { formatArea, formatPrice } from "@/types/property";

const categoryIcons: Record<string, typeof Trees> = {
  trees: Trees,
  building2: Building2,
  landplot: LandPlot,
  building: Building,
  home: HomeIcon,
  castle: Castle,
};

const features = [
  {
    Icon: ShieldCheck,
    title: "Verified Properties",
    text: "Every listing passes a legal and physical verification before it reaches you.",
  },
  {
    Icon: Handshake,
    title: "Trusted Real Estate Experts",
    text: "A local team with a decade of on-ground experience across Bihar.",
  },
  {
    Icon: MapPin,
    title: "Prime Locations",
    text: "Hand-picked land and homes in high-growth, well-connected corridors.",
  },
  {
    Icon: IndianRupee,
    title: "Transparent Pricing",
    text: "Clear rates, no hidden charges and honest guidance on market value.",
  },
  {
    Icon: Sparkles,
    title: "Personalised Consultation",
    text: "Property shortlists built around your budget, timeline and goals.",
  },
  {
    Icon: Award,
    title: "Complete Customer Support",
    text: "Registry, mutation, loan and possession support after your purchase.",
  },
];

const steps = [
  { Icon: Search, title: "Search Property", text: "Browse verified land, plots and homes." },
  { Icon: ClipboardCheck, title: "Explore Details", text: "Check price, area, papers and photos." },
  { Icon: Phone, title: "Contact Our Expert", text: "Talk to a dedicated Vayoda advisor." },
  { Icon: Handshake, title: "Visit & Finalize", text: "Site visit, negotiation and registry." },
];

const stats = [
  { value: 500, suffix: "+", label: "Properties Listed", Icon: Building2 },
  { value: 300, suffix: "+", label: "Happy Clients", Icon: Users },
  { value: 10, suffix: "+", label: "Years of Experience", Icon: Award },
];

function StatCounter({ value, suffix }: { value: number; suffix: string }) {
  const { value: current, ref } = useCountUp(value);
  return (
    <span ref={ref} className="font-display text-4xl font-bold text-gold sm:text-5xl">
      {current}
      {suffix}
    </span>
  );
}

function HeroSearch() {
  const navigate = useNavigate();
  const [location, setLocation] = useState("All");
  const [type, setType] = useState("All");
  const [purpose, setPurpose] = useState("All");
  const [budget, setBudget] = useState("All");

  const field =
    "w-full rounded-xl border border-ink-foreground/15 bg-ink/40 px-4 py-3 text-sm text-ink-foreground outline-none transition-colors focus:border-gold";

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    void navigate({
      to: "/properties",
      search: { location, type, purpose, budget },
    });
  };

  return (
    <motion.form
      onSubmit={submit}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.35 }}
      className="mt-10 w-full rounded-3xl border border-ink-foreground/15 bg-ink/55 p-4 backdrop-blur-xl sm:p-5"
    >
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-5">
        <select
          aria-label="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className={field}
        >
          <option value="All">Location</option>
          {locations.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
        </select>
        <select
          aria-label="Property type"
          value={type}
          onChange={(e) => setType(e.target.value)}
          className={field}
        >
          <option value="All">Property Type</option>
          {propertyTypes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <select
          aria-label="Buy or rent"
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
          className={field}
        >
          <option value="All">Buy / Rent</option>
          <option value="Sale">Buy</option>
          <option value="Rent">Rent</option>
        </select>
        <select
          aria-label="Budget range"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          className={field}
        >
          <option value="All">Budget Range</option>
          <option value="2500000">Up to ₹25 Lakh</option>
          <option value="5000000">Up to ₹50 Lakh</option>
          <option value="10000000">Up to ₹1 Cr</option>
          <option value="40000000">Up to ₹4 Cr</option>
        </select>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-6 py-3 text-sm font-bold text-ink transition-transform hover:scale-[1.02]"
        >
          <Search className="h-4 w-4" /> Search
        </button>
      </div>
    </motion.form>
  );
}

export function HomePage() {
  const featured = properties.filter((p) => p.featured).slice(0, 6);
  const lands = properties.filter((p) => p.type === "Land" || p.type === "Plot").slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden">
        <img
          src={heroImage}
          alt="Premium modern villa at dusk"
          width={1920}
          height={1088}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/70 to-ink/90" />

        <div className="relative mx-auto w-full max-w-7xl px-4 pt-32 pb-20 sm:px-6 lg:px-8">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow"
          >
            Patna · Bihar · Since 2016
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-5 max-w-3xl text-4xl leading-[1.1] text-ink-foreground sm:text-5xl lg:text-6xl"
          >
            Find Your Perfect Property with{" "}
            <span className="text-gold">Vayoda Real Estate</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-ink-foreground/80 sm:text-lg"
          >
            Discover premium residential and commercial properties, land, and investment
            opportunities in prime locations.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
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
              Contact Us
            </Link>
          </motion.div>

          <HeroSearch />
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Browse by Category"
            title="Property categories we specialise in"
            subtitle="From farm-edge land parcels to city apartments — everything verified before listing."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c, i) => {
              const Icon = categoryIcons[c.icon] ?? HomeIcon;
              return (
                <motion.div
                  key={c.name}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                >
                  <Link
                    to="/properties"
                    className="group relative block aspect-[4/3] overflow-hidden rounded-3xl"
                  >
                    <img
                      src={c.image}
                      alt={c.name}
                      loading="lazy"
                      width={1200}
                      height={800}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/35 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold text-ink transition-transform duration-500 group-hover:-translate-y-1">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="mt-4 text-xl text-ink-foreground">{c.name}</h3>
                      <p className="mt-1 text-sm text-ink-foreground/70">
                        {c.count} properties available
                      </p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="bg-muted/50 py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Featured Properties"
            title="Featured Properties"
            subtitle="Explore our handpicked premium properties and investment opportunities."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p, i) => (
              <PropertyCard key={p.id} property={p} index={i} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              to="/properties"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-gold hover:text-ink"
            >
              View All Properties <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Vayoda"
            title="Why Choose Vayoda Real Estate"
            subtitle="A property partner that puts verification, clarity and long-term value first."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="surface-card p-6"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-soft text-ink">
                  <f.Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg text-foreground">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-14 grid gap-6 rounded-3xl bg-ink p-10 sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <s.Icon className="mx-auto h-6 w-6 text-gold" />
                <div className="mt-3">
                  <StatCounter value={s.value} suffix={s.suffix} />
                </div>
                <p className="mt-2 text-sm tracking-wide text-ink-foreground/70">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Land & plots */}
      <section className="bg-muted/50 py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Land & Plots"
            title="Find the Perfect Land for Your Future"
            subtitle="Residential and commercial land parcels in Bihar's fastest-growing corridors."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {lands.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="surface-card group overflow-hidden"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={p.images[0]}
                    alt={p.title}
                    loading="lazy"
                    width={1200}
                    height={800}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-forest px-3 py-1 text-[0.68rem] font-bold tracking-wide text-forest-foreground uppercase">
                    {p.landUse}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="line-clamp-2 text-base leading-snug text-foreground">{p.title}</h3>
                  <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 text-gold" /> {p.location}
                  </p>
                  <div className="mt-3 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{formatArea(p.area)}</span>
                    <span className="font-display text-lg font-bold text-foreground">
                      {formatPrice(p.price)}
                    </span>
                  </div>
                  <Link
                    to="/properties/$id"
                    params={{ id: p.id }}
                    className="mt-4 inline-flex w-full items-center justify-center rounded-xl border border-border px-4 py-2.5 text-sm font-bold transition-colors hover:border-gold hover:text-gold"
                  >
                    View Details
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              to="/land-plots"
              className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 text-sm font-bold transition-colors hover:border-gold hover:text-gold"
            >
              Browse All Land & Plots <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Process"
            title="How It Works"
            subtitle="Four simple steps from your first search to holding the keys."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative rounded-3xl border border-border bg-card p-7"
              >
                <span className="absolute top-5 right-6 font-display text-4xl font-bold text-gold-soft">
                  0{i + 1}
                </span>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink text-gold">
                  <s.Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
      <CTASection />
    </>
  );
}
