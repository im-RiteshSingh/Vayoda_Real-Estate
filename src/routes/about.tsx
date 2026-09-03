import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "@/pages/About";

const title = "About Vayoda Real Estate — Trusted Property Advisors in Patna";
const description =
  "Ten years of transparent land and property advisory in Bihar. Meet the team, mission and values behind Vayoda Real Estate.";

export const Route = createFileRoute("/about")({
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
  component: AboutPage,
});
