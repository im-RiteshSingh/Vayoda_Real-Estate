import { motion } from "framer-motion";

interface Props {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image: string;
}

export function PageHeader({ eyebrow, title, subtitle, image }: Props) {
  return (
    <section className="relative flex min-h-[46vh] items-end overflow-hidden pt-28">
      <img
        src={image}
        alt=""
        aria-hidden="true"
        width={1200}
        height={800}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/80 to-ink/70" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto w-full max-w-7xl px-4 pb-14 sm:px-6 lg:px-8"
      >
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1 className="mt-3 max-w-3xl text-3xl leading-tight text-ink-foreground sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-foreground/75">
            {subtitle}
          </p>
        )}
      </motion.div>
    </section>
  );
}
