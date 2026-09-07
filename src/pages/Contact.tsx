import { motion } from "framer-motion";
import { Clock, ExternalLink, Facebook, Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone, Send, Youtube, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import commercialProperty from "@/assets/commercial-property.jpg";
import { PageHeader } from "@/components/PageHeader";
import { COMPANY, whatsappLink } from "@/lib/company";

const field =
  "w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-gold";

const propertyOptions = ["Residential Land", "Commercial Land", "Residential Plot"];
const locationOptions = ["Patna", "Bakhtiyarpur", "Barh", "Fatuha", "Khushrupur"];

const emptyForm = { name: "", phone: "", property: "", location: "", message: "" };

function SocialButton({ Icon, label, href }: { Icon: typeof Facebook; label: string; href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center rounded-xl border border-border text-foreground transition-colors hover:border-gold hover:text-gold"
    >
      <Icon className="h-5 w-5" />
    </a>
  );
}

export function ContactPage() {
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setForm(emptyForm);
      toast.success("Enquiry received", {
        description:
          "Thank you for contacting Vayoda Real Estate. Our team will get back to you shortly.",
      });
    }, 900);
  };

  const info = [
    { Icon: Phone, label: "Phone", value: COMPANY.phoneDisplay, href: COMPANY.phoneHref },
    { Icon: Phone, label: "Alternate Phone", value: COMPANY.phoneDisplay2, href: COMPANY.phoneHref2 },
    { Icon: Mail, label: "Email", value: COMPANY.email, href: `mailto:${COMPANY.email}` },
    { Icon: MapPin, label: "Office Address", value: COMPANY.address },
    { Icon: Clock, label: "Business Hours", value: COMPANY.hours },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Contact Us"
        title="Talk to Adarsh's Team Directly"
        subtitle="No call centers, no runaround — every inquiry goes straight to an advisor who knows the property you're asking about."
        image={commercialProperty}
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.3fr] lg:px-8">
          <div className="space-y-5">
            {info.map((c, i) => (
              <motion.div
                key={c.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="surface-card flex gap-4 p-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-soft text-ink">
                  <c.Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold tracking-[0.14em] text-muted-foreground uppercase">
                    {c.label}
                  </p>
                  {c.href ? (
                    <a
                      href={c.href}
                      className="mt-1 block text-sm font-semibold text-foreground hover:text-gold"
                    >
                      {c.value}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm font-semibold text-foreground">{c.value}</p>
                  )}
                </div>
              </motion.div>
            ))}

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={COMPANY.phoneHref}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gold px-5 py-3.5 text-sm font-bold text-ink transition-transform hover:scale-[1.02]"
              >
                <Phone className="h-4 w-4" /> Call Now
              </a>
              <a
                href={whatsappLink("Hello Vayoda Real Estate, I would like to know more about your properties.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-forest px-5 py-3.5 text-sm font-bold text-forest-foreground transition-transform hover:scale-[1.02]"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>

            <div className="surface-card p-5">
              <p className="text-xs font-bold tracking-[0.14em] text-muted-foreground uppercase">
                Follow us
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <SocialButton Icon={Facebook} label="Facebook" href={COMPANY.socials.facebook} />
                <SocialButton Icon={Instagram} label="Instagram" href={COMPANY.socials.instagram} />
                <SocialButton Icon={X} label="X" href={COMPANY.socials.x} />
                <SocialButton Icon={Youtube} label="YouTube" href={COMPANY.socials.youtube} />
                <SocialButton Icon={Linkedin} label="LinkedIn" href={COMPANY.socials.linkedin} />
              </div>
            </div>
          </div>

          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="surface-card p-6 sm:p-8"
          >
            <h2 className="text-2xl text-foreground">Send an Enquiry</h2>
            <span className="gold-rule mt-3" />

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-xs font-bold tracking-[0.14em] text-muted-foreground uppercase">
                  Full Name
                </span>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={field}
                  placeholder="Your name"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs font-bold tracking-[0.14em] text-muted-foreground uppercase">
                  Phone Number
                </span>
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className={field}
                  placeholder="+91 98765 43210"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs font-bold tracking-[0.14em] text-muted-foreground uppercase">
                  Property Interested In
                </span>
                <select
                  required
                  value={form.property}
                  onChange={(e) => setForm({ ...form, property: e.target.value })}
                  className={field}
                >
                  <option value="">Select a category</option>
                  {propertyOptions.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-2 block text-xs font-bold tracking-[0.14em] text-muted-foreground uppercase">
                  Preferred Location
                </span>
                <select
                  required
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className={field}
                >
                  <option value="">Select a location</option>
                  {locationOptions.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="mt-4 block">
              <span className="mb-2 block text-xs font-bold tracking-[0.14em] text-muted-foreground uppercase">
                Message
              </span>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={field}
                placeholder="Tell us your budget, preferred location and timeline."
              />
            </label>

            <button
              type="submit"
              disabled={loading}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold px-6 py-3.5 text-sm font-bold text-ink transition-transform hover:scale-[1.01] disabled:opacity-70"
            >
              {loading ? (
                "Sending…"
              ) : (
                <>
                  <Send className="h-4 w-4" /> Send Enquiry
                </>
              )}
            </button>
          </motion.form>
        </div>

        <div className="mx-auto mt-14 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="surface-card overflow-hidden rounded-3xl">
            <div className="grid lg:grid-cols-[1fr_2fr]">
              <div className="flex flex-col justify-center gap-4 p-8 sm:p-10">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-soft text-ink">
                  <MapPin className="h-6 w-6" />
                </span>
                <h3 className="text-2xl text-foreground">Visit our office</h3>
                <p className="leading-relaxed text-muted-foreground">{COMPANY.address}</p>
                <a
                  href={COMPANY.mapLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-fit items-center gap-2 rounded-xl bg-gold px-5 py-3 text-sm font-bold text-ink transition-transform hover:scale-[1.02]"
                >
                  <ExternalLink className="h-4 w-4" /> Open in Google Maps
                </a>
              </div>
              <div className="relative aspect-[16/9] w-full bg-muted lg:aspect-auto">
                <iframe
                  title="Vayoda Real Estate office location"
                  src="https://maps.google.com/maps?q=Vayoda+Pvt.Ltd,+House+no.+43,+GD+Mishra+Path,+New+Patliputra+Colony,+Patliputra+Colony,+Patna,+Bihar+800013&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full border-0"
                />
                <a
                  href={COMPANY.mapLink}
                  target="_blank"
                  rel="noreferrer"
                  className="absolute inset-0 z-10"
                  aria-label="Open office location in Google Maps"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-border bg-muted/50 p-8 text-center">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Prefer to visit in person? Drop by the office during business hours ({COMPANY.hours})
              — Adarsh's team is happy to walk you through available listings and paperwork on the
              spot.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
