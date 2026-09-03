import { Link, createFileRoute, notFound } from "@tanstack/react-router";

import { getPropertyById } from "@/data/properties";
import { PropertyDetailsPage } from "@/pages/PropertyDetails";

export const Route = createFileRoute("/properties/$id")({
  loader: ({ params }) => {
    const property = getPropertyById(params.id);
    if (!property) throw notFound();
    return { property };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Property not found — Vayoda Real Estate" }, { name: "robots", content: "noindex" }],
      };
    }
    const title = `${loaderData.property.title} — Vayoda Real Estate`;
    const description = loaderData.property.description.slice(0, 155);
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: PropertyNotFound,
  component: PropertyRoute,
});

function PropertyRoute() {
  const { property } = Route.useLoaderData();
  return <PropertyDetailsPage property={property} />;
}

function PropertyNotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <h1 className="text-3xl text-foreground">Property not available</h1>
      <p className="mt-3 text-muted-foreground">
        This listing may have been sold or removed from our portfolio.
      </p>
      <Link
        to="/properties"
        className="mt-6 rounded-full bg-gold px-6 py-3 text-sm font-bold text-ink"
      >
        Browse all properties
      </Link>
    </div>
  );
}
