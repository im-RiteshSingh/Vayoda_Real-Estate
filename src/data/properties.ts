import type { Property } from "@/types/property";

import residentialLand from "@/assets/residential-land.jpg";
import commercialLand from "@/assets/commercial-land.jpg";
import plot from "@/assets/plot.jpg";
import commercialProperty from "@/assets/commercial-property.jpg";

export const images = {
  residentialLand,
  commercialLand,
  plot,
  commercialProperty,
};

const landAmenities = [
  "Road Access",
  "Water Supply",
  "Electricity",
  "Security",
  "Nearby Schools",
  "Market Access",
];

const commercialAmenities = [
  "Highway / Main Road Frontage",
  "Electricity",
  "Water Supply",
  "Security",
  "Market Access",
];

export const properties: Property[] = [
  {
    id: "premium-residential-plot-danapur",
    title: "Premium Residential Plot – Danapur",
    category: "Residential Plot",
    type: "Plot",
    landUse: "Residential",
    purpose: "Sale",
    location: "Danapur",
    city: "Patna, Bihar",
    price: 4500000,
    area: 2400,
    status: "Ready to Register",
    featured: true,
    images: [plot, residentialLand, commercialLand],
    description:
      "A well-demarcated corner plot inside a fast-developing gated layout at Danapur. The plot enjoys 30 ft internal road frontage, clear title with mutation completed, and easy access to Danapur Railway Station and the Patna Ring Road. Ideal for building your own home or holding as a high-appreciation investment.",
    amenities: landAmenities,
  },
  {
    id: "commercial-land-bailey-road",
    title: "Commercial Land – Bailey Road",
    category: "Commercial Land",
    type: "Land",
    landUse: "Commercial",
    purpose: "Sale",
    location: "Bailey Road",
    city: "Patna, Bihar",
    price: 32000000,
    area: 9000,
    status: "Immediate Possession",
    featured: true,
    images: [commercialLand, commercialProperty, plot],
    description:
      "Prime commercial land on the main Bailey Road corridor with 60 ft highway frontage. Suitable for a showroom, hotel, hospital or office development. Surrounded by established retail brands, banks and residential towers with excellent daily footfall.",
    amenities: commercialAmenities,
  },
  {
    id: "residential-plot-bihta",
    title: "Residential Plot – Bihta",
    category: "Residential Plot",
    type: "Plot",
    landUse: "Residential",
    purpose: "Sale",
    location: "Bihta",
    city: "Patna, Bihar",
    price: 1850000,
    area: 1800,
    status: "Clear Title",
    featured: true,
    images: [residentialLand, plot, commercialLand],
    description:
      "Affordable residential plot close to IIT Patna and the Bihta–Danapur Elevated Road. A high-growth investment pocket with rapid infrastructure development, ideal for first-time buyers and long-term investors.",
    amenities: landAmenities,
  },
  {
    id: "residential-land-fatuha",
    title: "Residential Land – Fatuha",
    category: "Residential Land",
    type: "Land",
    landUse: "Residential",
    purpose: "Sale",
    location: "Fatuha",
    city: "Patna, Bihar",
    price: 3200000,
    area: 5400,
    status: "Clear Title",
    featured: true,
    images: [residentialLand, plot, commercialLand],
    description:
      "Large residential land parcel near the Fatuha–Patna main road, suitable for a farmhouse or a multi-plot development. Boundary wall completed, electricity available at site and borewell water supply.",
    amenities: landAmenities,
  },
  {
    id: "commercial-plot-hajipur-road",
    title: "Commercial Plot – NH-19, Hajipur Road",
    category: "Commercial Land",
    type: "Plot",
    landUse: "Commercial",
    purpose: "Sale",
    location: "Hajipur Road",
    city: "Vaishali, Bihar",
    price: 9800000,
    area: 4800,
    status: "Clear Title",
    featured: true,
    images: [commercialLand, commercialProperty, plot],
    description:
      "Highway-facing commercial plot on NH-19 with excellent connectivity to Patna via the Mahatma Gandhi Setu. Ideal for a warehouse, fuel station, dhaba or logistics yard.",
    amenities: commercialAmenities,
  },
  {
    id: "residential-plot-khagaul",
    title: "Gated Residential Plot – Khagaul",
    category: "Residential Plot",
    type: "Plot",
    landUse: "Residential",
    purpose: "Sale",
    location: "Khagaul",
    city: "Patna, Bihar",
    price: 2650000,
    area: 1500,
    status: "Ready to Register",
    featured: true,
    images: [plot, residentialLand, commercialLand],
    description:
      "Plot inside a secured township layout at Khagaul with paved internal roads, street lighting, drainage and a community park. Registry and mutation support provided by our legal team.",
    amenities: landAmenities,
  },
  {
    id: "commercial-land-anisabad",
    title: "Commercial Land – Anisabad",
    category: "Commercial Land",
    type: "Land",
    landUse: "Commercial",
    purpose: "Sale",
    location: "Anisabad",
    city: "Patna, Bihar",
    price: 14500000,
    area: 6000,
    status: "Clear Title",
    images: [commercialLand, plot, commercialProperty],
    description:
      "Corner commercial land parcel near Anisabad More with wide dual-road frontage. Surrounded by dense residential catchments, making it ideal for a retail complex, clinic or coaching hub. Clear title with up-to-date mutation.",
    amenities: commercialAmenities,
  },
  {
    id: "residential-land-naubatpur",
    title: "Residential Land – Naubatpur",
    category: "Residential Land",
    type: "Land",
    landUse: "Residential",
    purpose: "Sale",
    location: "Naubatpur",
    city: "Patna, Bihar",
    price: 2100000,
    area: 3600,
    status: "Ready to Register",
    images: [residentialLand, commercialLand, plot],
    description:
      "Budget-friendly residential land in the fast-growing Naubatpur belt, minutes from the Patna–Aurangabad highway. Level, well-drained parcel with electricity nearby — perfect for a future home site or land banking.",
    amenities: landAmenities,
  },
];

export function getPropertyById(id: string) {
  return properties.find((p) => p.id === id);
}

export function getRelatedProperties(property: Property, count = 3) {
  return properties
    .filter((p) => p.id !== property.id && (p.type === property.type || p.location === property.location))
    .slice(0, count);
}

export const locations = Array.from(new Set(properties.map((p) => p.location))).sort();

export const propertyTypes = ["Land", "Plot"] as const;

export const categories = [
  { name: "Residential Land", image: residentialLand, icon: "trees", count: 42 },
  { name: "Commercial Land", image: commercialLand, icon: "building2", count: 28 },
  { name: "Residential Plots", image: plot, icon: "landplot", count: 65 },
];

export const testimonials = [
  {
    name: "Rakesh Kumar Sinha",
    role: "Plot Buyer, Danapur",
    rating: 5,
    initials: "RS",
    review:
      "Vayoda Real Estate made my first land purchase completely stress-free. Every document was verified before I paid a rupee, and the registry was completed in ten days.",
  },
  {
    name: "Priya Raj",
    role: "Residential Land Buyer, Fatuha",
    rating: 5,
    initials: "PR",
    review:
      "The team showed me six land parcels in two days and never pushed a single one. Honest pricing and genuinely helpful advice on title verification.",
  },
  {
    name: "Amit Verma",
    role: "Investor, Bihta",
    rating: 5,
    initials: "AV",
    review:
      "I invested in two plots near Bihta on their recommendation. The value has appreciated well and their after-sale support has been excellent.",
  },
  {
    name: "Sunita Devi",
    role: "Commercial Land Buyer, Bailey Road",
    rating: 4,
    initials: "SD",
    review:
      "Very professional and patient team. They explained every legal detail in simple language which gave our family a lot of confidence.",
  },
];
