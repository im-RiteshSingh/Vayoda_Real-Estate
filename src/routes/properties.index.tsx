import { createFileRoute } from "@tanstack/react-router";

import { PropertiesPage } from "@/pages/Properties";
import type { Filters } from "@/components/SearchFilter";

interface PropertySearch {
  location?: string | undefined;
  type?: string | undefined;
  purpose?: string | undefined;
}

const str = (value: unknown) => (typeof value === "string" && value ? value : undefined);

const title = "Explore Properties — Vayoda Real Estate";
const description =
  "Browse verified residential plots, residential land and commercial land with advanced filters for location and area.";

export const Route = createFileRoute("/properties/")({
  validateSearch: (search: Record<string, unknown>): PropertySearch => ({
    location: str(search["location"]),
    type: str(search["type"]),
    purpose: str(search["purpose"]),
  }),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PropertiesRoute,
});

function PropertiesRoute() {
  const search = Route.useSearch();
  const initial: Partial<Filters> = {};
  if (search.location && search.location !== "All") initial.location = search.location;
  if (search.type && search.type !== "All") initial.type = search.type;
  if (search.purpose && search.purpose !== "All") initial.purpose = search.purpose;

  return <PropertiesPage initial={initial} />;
}
