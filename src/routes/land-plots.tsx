import { createFileRoute } from "@tanstack/react-router";

import { LandPlotsPage } from "@/pages/LandPlots";

const title = "Land & Plots for Sale in Bihar — Vayoda Real Estate";
const description =
  "Verified residential and commercial land, gated plots and highway-facing parcels in Patna, Bakhtiyarpur, Fatuha, Khushrupur and Barh.";

export const Route = createFileRoute("/land-plots")({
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
  component: LandPlotsPage,
});
