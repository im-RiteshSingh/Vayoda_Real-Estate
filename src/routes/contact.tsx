import { createFileRoute } from "@tanstack/react-router";

import { ContactPage } from "@/pages/Contact";

const title = "Contact Vayoda Real Estate — Patna Property Enquiries";
const description =
  "Call, WhatsApp or send an enquiry to Vayoda Real Estate for verified land, plots and homes in Patna and across Bihar.";

export const Route = createFileRoute("/contact")({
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
  component: ContactPage,
});
