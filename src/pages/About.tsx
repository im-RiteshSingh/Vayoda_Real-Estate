import { motion } from "framer-motion";
import { Award, Building2, Compass, Eye, ShieldCheck, Target, Users } from "lucide-react";

import houseImg from "@/assets/house.jpg";
import interiorLiving from "@/assets/interior-living.jpg";
import { CTASection } from "@/components/CTASection";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { useCountUp } from "@/hooks/useCountUp";

const reasons = [
  { Icon: ShieldCheck, title: "Verified Listings", text: "Legal and physical checks on every property before it goes live." },
  { Icon: Compass, title: "Local Expertise", text: "Deep knowledge of Patna, Bakhtiyarpur, Fatuha, Khushrupur and Barh micro-markets." },
  { Icon: Award, title: "Transparent Deals", text: "Honest pricing, documented agreements and no hidden brokerage." },
];

const team = [
  { name: "Anand Vayoda", role: "Founder & Managing Director", initials: "AV" },
  { name: "Neha Kumari", role: "Head of Land Advisory", initials: "NK" },
  { name: "Saurabh Mishra", role: "Senior Property Consultant", initials: "SM" },
  { name: "Ritu Anand", role: "Legal & Documentation Lead", initials: "RA" },
];

const stats = [
  { value: 500, suffix: "+", label: "Properties Listed", Icon: Building2 },
  { value: 300, suffix: "+", label: "Happy Clients", Icon: Users },
  { value: 10, suffix: "+", label: "Years of Experience", Icon: Award },
];

function Stat({ value, suffix }: { value: number; suffix: string }) {
  const { value: current, ref } = useCountUp(value);
  return (
    <span ref={ref} className="font-display text-4xl font-bold text-gold sm:text-5xl">
      {current}
      {suffix}
    </span>
  );
}

export function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="A property partner built on trust"
        subtitle="Vayoda Real Estate is committed to helping customers discover the right property, land, and investment opportunities with transparency, trust, and professional guidance."
        image={houseImg}
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="eyebrow">Our Story</span>
            <h2 className="mt-3 text-3xl text-foreground sm:text-4xl">
              Ten years of honest real estate in Bihar
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              What began as a small land advisory desk in Patna has grown into a full-service real
              estate company serving families, NRIs and investors across Bihar. We specialise in
              residential and commercial land, gated plots, apartments, houses and villas.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Every property we list is verified for title, measurement and approvals — because a
              property decision should never rest on a promise alone.
            </p>
          </motion.div>
          <motion.img
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            src={interiorLiving}
            alt="Modern living space"
            loading="lazy"
            width={1200}
            height={800}
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-[var(--shadow-lift)]"
          />
        </div>
      </section>

      <section className="bg-muted/50 py-16 sm:py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          {[
            {
              Icon: Target,
              title: "Our Mission",
              text: "To make property buying simple, transparent and secure for every customer — from a first plot to a landmark commercial investment.",
            },
            {
              Icon: Eye,
              title: "Our Vision",
              text: "To be Bihar's most trusted real estate brand, known for verified land, fair pricing and lifelong client relationships.",
            },
          ].map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="surface-card p-8"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink text-gold">
                <b.Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-2xl text-foreground">{b.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{b.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Vayoda"
            title="Why Choose Vayoda Real Estate"
            subtitle="Three commitments that shape every deal we close."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {reasons.map((r, i) => (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="surface-card p-6"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-soft text-ink">
                  <r.Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg text-foreground">{r.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{r.text}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-14 grid gap-6 rounded-3xl bg-ink p-10 sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <s.Icon className="mx-auto h-6 w-6 text-gold" />
                <div className="mt-3">
                  <Stat value={s.value} suffix={s.suffix} />
                </div>
                <p className="mt-2 text-sm text-ink-foreground/70">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted/50 py-16 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Team"
            title="Our Real Estate Experts"
            subtitle="Advisors who know every road, layout and land record in the region."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m, i) => (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="surface-card p-8 text-center"
              >
                <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-ink font-display text-2xl font-bold text-gold">
                  {m.initials}
                </span>
                <h3 className="mt-5 text-lg text-foreground">{m.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{m.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
