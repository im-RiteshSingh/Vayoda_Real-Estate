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
    id: "premium-residential-plot-patna",
    title: "Premium Residential Plot – Patna",
    category: "Residential Plot",
    type: "Plot",
    landUse: "Residential",
    purpose: "Sale",
    location: "Patna",
    city: "Patna, Bihar",
    area: 2400,
    status: "Ready to Register",
    featured: true,
    images: [plot, residentialLand, commercialLand],
    description:
      "A well-demarcated corner plot inside a fast-developing gated layout in Patna. The plot enjoys 30 ft internal road frontage, clear title with mutation completed, and easy access to the city centre and the Patna Ring Road. Ideal for building your own home or holding as a high-appreciation investment.",
    amenities: landAmenities,
  },
  {
    id: "commercial-land-patna",
    title: "Commercial Land – Patna",
    category: "Commercial Land",
    type: "Land",
    landUse: "Commercial",
    purpose: "Sale",
    location: "Patna",
    city: "Patna, Bihar",
    area: 9000,
    status: "Immediate Possession",
    featured: true,
    images: [commercialLand, commercialProperty, plot],
    description:
      "Prime commercial land on a main Patna corridor with 60 ft road frontage. Suitable for a showroom, hotel, hospital or office development. Surrounded by established retail brands, banks and residential towers with excellent daily footfall.",
    amenities: commercialAmenities,
  },
  {
    id: "residential-plot-bakhtiyarpur",
    title: "Residential Plot – Bakhtiyarpur",
    category: "Residential Plot",
    type: "Plot",
    landUse: "Residential",
    purpose: "Sale",
    location: "Bakhtiyarpur",
    city: "Patna, Bihar",
    area: 1800,
    status: "Clear Title",
    featured: true,
    images: [residentialLand, plot, commercialLand],
    description:
      "Affordable residential plot in Bakhtiyarpur, close to the railway station and the Patna–Bakhtiyarpur four-lane road. A high-growth investment pocket with rapid infrastructure development, ideal for first-time buyers and long-term investors.",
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
    area: 5400,
    status: "Clear Title",
    featured: true,
    images: [residentialLand, plot, commercialLand],
    description:
      "Large residential land parcel near the Fatuha–Patna main road, suitable for a farmhouse or a multi-plot development. Boundary wall completed, electricity available at site and borewell water supply.",
    amenities: landAmenities,
  },
  {
    id: "commercial-plot-barh",
    title: "Commercial Plot – NH, Barh",
    category: "Commercial Land",
    type: "Plot",
    landUse: "Commercial",
    purpose: "Sale",
    location: "Barh",
    city: "Patna, Bihar",
    area: 4800,
    status: "Clear Title",
    featured: true,
    images: [commercialLand, commercialProperty, plot],
    description:
      "Highway-facing commercial plot at Barh with excellent connectivity to Patna and Bakhtiyarpur. Ideal for a warehouse, fuel station, dhaba or logistics yard, with growing traffic from the nearby industrial belt.",
    amenities: commercialAmenities,
  },
  {
    id: "residential-plot-khushrupur",
    title: "Gated Residential Plot – Khushrupur",
    category: "Residential Plot",
    type: "Plot",
    landUse: "Residential",
    purpose: "Sale",
    location: "Khushrupur",
    city: "Patna, Bihar",
    area: 1500,
    status: "Ready to Register",
    featured: true,
    images: [plot, residentialLand, commercialLand],
    description:
      "Plot inside a secured township layout at Khushrupur with paved internal roads, street lighting, drainage and a community park. Registry and mutation support provided by our legal team.",
    amenities: landAmenities,
  },
  {
    id: "commercial-land-bakhtiyarpur",
    title: "Commercial Land – Bakhtiyarpur",
    category: "Commercial Land",
    type: "Land",
    landUse: "Commercial",
    purpose: "Sale",
    location: "Bakhtiyarpur",
    city: "Patna, Bihar",
    area: 6000,
    status: "Clear Title",
    images: [commercialLand, plot, commercialProperty],
    description:
      "Corner commercial land parcel near Bakhtiyarpur Chowk with wide dual-road frontage. Surrounded by dense residential catchments, making it ideal for a retail complex, clinic or coaching hub. Clear title with up-to-date mutation.",
    amenities: commercialAmenities,
  },
  {
    id: "residential-land-khushrupur",
    title: "Residential Land – Khushrupur",
    category: "Residential Land",
    type: "Land",
    landUse: "Residential",
    purpose: "Sale",
    location: "Khushrupur",
    city: "Patna, Bihar",
    area: 3600,
    status: "Ready to Register",
    images: [residentialLand, commercialLand, plot],
    description:
      "Budget-friendly residential land in the fast-growing Khushrupur belt, minutes from the Patna–Fatuha road. Level, well-drained parcel with electricity nearby — perfect for a future home site or land banking.",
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
  {
    name: "Residential Land",
    image: residentialLand,
    icon: "trees",
    count: 42,
    desc: "42 verified parcels available",
  },
  {
    name: "Commercial Land",
    image: commercialLand,
    icon: "building2",
    count: 28,
    desc: "28 highway and prime-location plots",
  },
  {
    name: "Residential Plots",
    image: plot,
    icon: "landplot",
    count: 65,
    desc: "65 ready-to-register plots",
  },
];

export const testimonials = [
  {
    name: "Rakesh Kumar Sinha",
    role: "Plot Buyer, Patna",
    rating: 5,
    initials: "RS",
    review:
      "Adarsh made my first land purchase completely stress-free. Every document was verified before I paid a rupee, and the registry was completed in ten days.",
  },
  {
    name: "Priya Raj",
    role: "Residential Land Buyer, Fatuha",
    rating: 5,
    initials: "PR",
    review:
      "Adarsh personally showed me six land parcels in two days and never pushed a single one. Honest pricing and genuinely helpful advice on title verification.",
  },
  {
    name: "Amit Verma",
    role: "Investor, Bakhtiyarpur",
    rating: 5,
    initials: "AV",
    review:
      "I invested in two plots near Bakhtiyarpur on Adarsh's recommendation. The value has appreciated well and his after-sale support has been excellent.",
  },
  {
    name: "Sunita Devi",
    role: "Commercial Land Buyer, Barh",
    rating: 5,
    initials: "SD",
    review:
      "Very professional and patient. Adarsh explained every legal detail in simple language, which gave our family a lot of confidence.",
  },
];
