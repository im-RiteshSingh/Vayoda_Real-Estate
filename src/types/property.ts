export type PropertyType =
  | "Land"
  | "Plot"
  | "Apartment"
  | "House"
  | "Villa"
  | "Commercial Property";

export type LandUse = "Residential" | "Commercial";

export interface Property {
  id: string;
  title: string;
  category: string;
  type: PropertyType;
  landUse?: LandUse;
  purpose: "Sale" | "Rent";
  location: string;
  city: string;
  price: number;
  area: number;
  bedrooms?: number;
  bathrooms?: number;
  parking?: string;
  furnishing?: string;
  status: string;
  featured?: boolean;
  images: string[];
  description: string;
  amenities: string[];
}

export function formatPrice(price: number): string {
  if (price >= 10000000) {
    return `₹${(price / 10000000).toFixed(2).replace(/\.00$/, "")} Cr`;
  }
  if (price >= 100000) {
    return `₹${(price / 100000).toFixed(2).replace(/\.00$/, "")} Lakh`;
  }
  return `₹${price.toLocaleString("en-IN")}`;
}

export function formatArea(area: number): string {
  return `${area.toLocaleString("en-IN")} Sq. Ft.`;
}
