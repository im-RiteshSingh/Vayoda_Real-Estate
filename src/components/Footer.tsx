import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Youtube, X, MapPin, Phone, Mail } from "lucide-react";

import logoAsset from "@/assets/vayoda-logo.png.asset.json";
import { COMPANY } from "@/lib/company";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "Properties", to: "/properties" },
  { label: "Land & Plots", to: "/land-plots" },
  { label: "About Us", to: "/about" },
  { label: "Contact Us", to: "/contact" },
] as const;

const categories = ["Residential Land", "Commercial Land", "Residential Plots"];

const socials = [
  { Icon: Facebook, label: "Facebook", href: COMPANY.socials.facebook },
  { Icon: Instagram, label: "Instagram", href: COMPANY.socials.instagram },
  { Icon: X, label: "X", href: COMPANY.socials.x },
  { Icon: Youtube, label: "YouTube", href: COMPANY.socials.youtube },
  { Icon: Linkedin, label: "LinkedIn", href: COMPANY.socials.linkedin },
];

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={logoAsset.url}
                alt="Vayoda Real Estate logo"
                className="h-14 w-auto object-contain"
              />
            </div>
            <p className="mt-5 text-sm leading-relaxed text-ink-foreground/70">
              Vayoda Real Estate helps families and investors across Bihar discover verified land,
              plots and homes — with transparent pricing, legal clarity and guidance at every step.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {socials.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-foreground/20 text-ink-foreground/80 transition-colors hover:border-gold hover:text-gold"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-base font-semibold">Quick Links</h3>
            <span className="gold-rule mt-3" />
            <ul className="mt-5 space-y-3 text-sm text-ink-foreground/70">
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="transition-colors hover:text-gold">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-base font-semibold">Property Categories</h3>
            <span className="gold-rule mt-3" />
            <ul className="mt-5 space-y-3 text-sm text-ink-foreground/70">
              {categories.map((c) => (
                <li key={c}>
                  <Link to="/properties" className="transition-colors hover:text-gold">
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-base font-semibold">Contact</h3>
            <span className="gold-rule mt-3" />
            <ul className="mt-5 space-y-4 text-sm text-ink-foreground/70">
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span className="flex flex-col gap-1">
                  <a href={COMPANY.phoneHref} className="hover:text-gold">
                    {COMPANY.phoneDisplay}
                  </a>
                  <a href={COMPANY.phoneHref2} className="hover:text-gold">
                    {COMPANY.phoneDisplay2}
                  </a>
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <a href={`mailto:${COMPANY.email}`} className="hover:text-gold">
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{COMPANY.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-ink-foreground/10 pt-6 text-xs text-ink-foreground/60 sm:flex-row">
          <p>© 2026 Vayoda Real Estate. All Rights Reserved.</p>
          <p>Patna, Bihar · RERA compliant listings</p>
        </div>
      </div>
    </footer>
  );
}
