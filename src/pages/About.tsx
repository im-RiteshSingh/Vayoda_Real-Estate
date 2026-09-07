import { motion } from "framer-motion";
import {
  Award,
  Compass,
  Eye,
  FileCheck2,
  HandHeart,
  ShieldCheck,
  Target,
  Wallet,
} from "lucide-react";

import houseImg from "@/assets/house.jpg";
import interiorLiving from "@/assets/interior-living.jpg";
import { CTASection } from "@/components/CTASection";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";

const reasons = [
  {
    Icon: ShieldCheck,
    title: "Verified Listings",
    text: "Legal and physical checks on every property, every time.",
  },
  {
    Icon: Compass,
    title: "Local Expertise",
    text: "Deep knowledge of Patna, Bakhtiyarpur, Fatuha, Khushrupur and Barh.",
  },
  {
    Icon: Wallet,
    title: "Transparent Deals",
    text: "Honest pricing, documented agreements, no hidden brokerage.",
  },
  {
    Icon: HandHeart,
    title: "Personalised Guidance",
    text: "Shortlists built around your budget and timeline.",
  },
  {
    Icon: FileCheck2,
    title: "Post-Sale Support",
    text: "Help with registry, mutation and loan assistance.",
  },
  {
    Icon: Award,
    title: "A Decade of Trust",
    text: "Serving families and investors since 2016.",
  },
];

export function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="A Property Partner Built on Trust"
        subtitle="Vayoda Real Estate helps families, NRIs and investors find verified land, plots and homes across Bihar — with transparency, trust and professional guidance."
        image={houseImg}
      />

      {/* Our Story */}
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
              A Decade of Honest Real Estate in Bihar
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Vayoda Real Estate started as a small land advisory desk in Patna. Today, it
              helps families, NRIs and investors find residential and commercial land, gated
              plots, apartments and villas across Bihar.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Every property is verified for title, measurement and approvals — because a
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

      {/* Founder's Note */}
      <section className="bg-muted/50 py-16 sm:py-20">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="surface-card p-8 text-center sm:p-12"
          >
            <span className="eyebrow">Founder's Note</span>
            <p className="mt-5 text-xl leading-relaxed text-foreground sm:text-2xl">
              “Adarsh started Vayoda Real Estate with one goal: make property buying in Bihar
              simple, transparent and secure — whether it's someone's first plot or a large
              commercial investment.”
            </p>
            <span className="gold-rule mx-auto mt-6" />
            <p className="mt-4 text-sm font-bold text-foreground">Adarsh Singh</p>
            <p className="mt-1 text-xs text-muted-foreground">Founder &amp; Managing Director</p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          {[
            {
              Icon: Target,
              title: "Our Mission",
              text: "Make property buying simple, transparent and secure for every customer.",
            },
            {
              Icon: Eye,
              title: "Our Vision",
              text: "Become Bihar's most trusted real estate brand — known for verified land, fair pricing and long-term client relationships.",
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

      {/* Why Choose Vayoda */}
      <section className="bg-muted/50 py-16 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Vayoda"
            title="Why Choose Vayoda"
            subtitle="Six commitments that shape every deal we close."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r, i) => (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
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
        </div>
      </section>

      {/* Our Team */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Team"
            title="Meet the Founder"
            subtitle="One point of contact, from your first call to the final registry."
          />
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="surface-card mx-auto mt-12 max-w-md p-10 text-center"
          >
            <span className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-ink font-display text-3xl font-bold text-gold">
              AD
            </span>
            <h3 className="mt-6 text-xl text-foreground">Adarsh Singh</h3>
            <p className="mt-1 text-sm font-semibold text-gold">Founder &amp; Managing Director</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Every property inquiry, site visit and negotiation is personally overseen by
              Adarsh — so you're always dealing with one point of contact, not passed around
              a team.
            </p>
          </motion.div>
        </div>
      </section>

      <CTASection
        title="Looking for Your Dream Property?"
        subtitle="Talk to Adarsh and his team — no obligation, just honest advice."
      />
    </>
  );
}
