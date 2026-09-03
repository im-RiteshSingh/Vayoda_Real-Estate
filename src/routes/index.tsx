import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/pages/Home";

const title = "Vayoda Real Estate — Premium Land, Plots & Homes in Patna";
const description =
  "Buy verified residential land, commercial plots, apartments, houses and villas in Patna and across Bihar with Vayoda Real Estate.";

export const Route = createFileRoute("/")({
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
  component: HomePage,
});
