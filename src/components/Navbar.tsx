import { Link, useRouterState } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Search } from "lucide-react";
import { useEffect, useState } from "react";

import { COMPANY } from "@/lib/company";
import { cn } from "@/lib/utils";

const links = [
  { label: "Home", to: "/" },
  { label: "Properties", to: "/properties" },
  { label: "Land & Plots", to: "/land-plots" },
  { label: "About Us", to: "/about" },
  { label: "Contact Us", to: "/contact" },
] as const;

export function Navbar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const overHero = pathname === "/" && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        overHero
          ? "bg-transparent py-4"
          : "border-b border-border/70 bg-background/95 py-2 shadow-[var(--shadow-soft)] backdrop-blur-xl",
      )}
    >
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold font-display text-xl font-bold text-ink">
            V
          </span>
          <span className="leading-none">
            <span
              className={cn(
                "block font-display text-xl font-bold tracking-tight transition-colors",
                overHero ? "text-ink-foreground" : "text-foreground",
              )}
            >
              VAYODA
            </span>
            <span
              className={cn(
                "block text-[0.62rem] font-semibold tracking-[0.34em] transition-colors",
                overHero ? "text-gold" : "text-muted-foreground",
              )}
            >
              REAL ESTATE
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              activeProps={{ "data-active": "true" }}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-semibold transition-colors data-[active=true]:text-gold",
                overHero
                  ? "text-ink-foreground/85 hover:text-gold"
                  : "text-foreground/80 hover:text-gold",
              )}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/properties"
            aria-label="Search properties"
            className={cn(
              "hidden h-10 w-10 items-center justify-center rounded-full border transition-colors sm:inline-flex",
              overHero
                ? "border-ink-foreground/30 text-ink-foreground hover:border-gold hover:text-gold"
                : "border-border text-foreground hover:border-gold hover:text-gold",
            )}
          >
            <Search className="h-4 w-4" />
          </Link>
          <a
            href={COMPANY.phoneHref}
            className={cn(
              "hidden items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors md:inline-flex",
              overHero
                ? "border-ink-foreground/30 text-ink-foreground hover:border-gold hover:text-gold"
                : "border-border text-foreground hover:border-gold hover:text-gold",
            )}
          >
            <Phone className="h-4 w-4" />
            {COMPANY.phoneDisplay}
          </a>
          <Link
            to="/properties"
            className="hidden rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-ink shadow-[var(--shadow-gold)] transition-transform hover:scale-[1.03] sm:inline-flex"
          >
            Explore Properties
          </Link>
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center rounded-xl border lg:hidden",
              overHero
                ? "border-ink-foreground/30 text-ink-foreground"
                : "border-border text-foreground",
            )}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-border bg-background lg:hidden"
          >
            <div className="mx-auto flex w-full max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  activeOptions={{ exact: l.to === "/" }}
                  activeProps={{ "data-active": "true" }}
                  className="rounded-xl px-3 py-3 text-base font-semibold text-foreground transition-colors hover:bg-muted data-[active=true]:text-gold"
                >
                  {l.label}
                </Link>
              ))}
              <div className="mt-2 flex flex-col gap-2">
                <Link
                  to="/properties"
                  className="rounded-xl bg-gold px-4 py-3 text-center text-sm font-bold text-ink"
                >
                  Explore Properties
                </Link>
                <a
                  href={COMPANY.phoneHref}
                  className="flex items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-semibold"
                >
                  <Phone className="h-4 w-4" /> {COMPANY.phoneDisplay}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
