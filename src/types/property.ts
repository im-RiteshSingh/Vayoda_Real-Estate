export type PropertyType = "Land" | "Plot";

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

export function formatArea(area: number): string {
  return `${area.toLocaleString("en-IN")} Sq. Ft.`;
}
