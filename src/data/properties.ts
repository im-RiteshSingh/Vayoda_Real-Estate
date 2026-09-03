import type { Property } from "@/types/property";

import residentialLand from "@/assets/residential-land.jpg";
import commercialLand from "@/assets/commercial-land.jpg";
import apartment from "@/assets/apartment.jpg";
import house from "@/assets/house.jpg";
import villa from "@/assets/villa.jpg";
import plot from "@/assets/plot.jpg";
import commercialProperty from "@/assets/commercial-property.jpg";
import interiorLiving from "@/assets/interior-living.jpg";
import interiorKitchen from "@/assets/interior-kitchen.jpg";

export const images = {
  residentialLand,
  commercialLand,
  apartment,
  house,
  villa,
  plot,
  commercialProperty,
  interiorLiving,
  interiorKitchen,
};

const landAmenities = [
  "Road Access",
  "Water Supply",
  "Electricity",
  "Security",
  "Nearby Schools",
  "Market Access",
];

const homeAmenities = [
  "Parking",
  "Water Supply",
  "Electricity",
  "Security",
  "Nearby Schools",
  "Nearby Hospitals",
  "Market Access",
  "Road Access",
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
    images: [plot, residentialLand, house],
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
    amenities: ["Road Access", "Electricity", "Water Supply", "Security", "Market Access"],
  },
  {
    id: "luxury-3bhk-apartment-patna",
    title: "Luxury 3BHK Apartment – Rajendra Nagar",
    category: "Apartment",
    type: "Apartment",
    purpose: "Sale",
    location: "Rajendra Nagar",
    city: "Patna, Bihar",
    price: 8500000,
    area: 1650,
    bedrooms: 3,
    bathrooms: 3,
    parking: "Covered, 1 Car",
    furnishing: "Semi-Furnished",
    status: "Ready to Move",
    featured: true,
    images: [apartment, interiorLiving, interiorKitchen],
    description:
      "A spacious east-facing 3BHK apartment on the 7th floor of a premium gated tower. Modular kitchen, vitrified flooring, wide balconies with city views, power backup, lift and 24x7 security. Walking distance from schools, hospitals and the main market.",
    amenities: homeAmenities,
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
    id: "independent-house-kankarbagh",
    title: "Independent House – Kankarbagh",
    category: "Independent House",
    type: "House",
    purpose: "Sale",
    location: "Kankarbagh",
    city: "Patna, Bihar",
    price: 12500000,
    area: 2200,
    bedrooms: 4,
    bathrooms: 4,
    parking: "Open, 2 Cars",
    furnishing: "Unfurnished",
    status: "Ready to Move",
    featured: true,
    images: [house, interiorLiving, interiorKitchen],
    description:
      "A well-maintained double-storey independent house on a 2,200 sq. ft. plot in Kankarbagh. Four bedrooms, a large drawing hall, pooja room, terrace access and a gated compound with parking for two cars. Located on a 25 ft wide colony road.",
    amenities: homeAmenities,
  },
  {
    id: "commercial-property-boring-road",
    title: "Commercial Showroom – Boring Road",
    category: "Commercial Property",
    type: "Commercial Property",
    landUse: "Commercial",
    purpose: "Sale",
    location: "Boring Road",
    city: "Patna, Bihar",
    price: 21000000,
    area: 3200,
    parking: "Common, 6 Cars",
    furnishing: "Bare Shell",
    status: "Ready to Move",
    featured: true,
    images: [commercialProperty, commercialLand, apartment],
    description:
      "Ground-floor showroom space with a glass frontage on Boring Road, one of Patna's busiest retail stretches. High visibility, dedicated customer parking and strong rental yield potential from national retail tenants.",
    amenities: ["Parking", "Electricity", "Water Supply", "Security", "Road Access", "Market Access"],
  },
  {
    id: "luxury-villa-patliputra",
    title: "Luxury 4BHK Villa – Patliputra Colony",
    category: "Villa",
    type: "Villa",
    purpose: "Sale",
    location: "Patliputra Colony",
    city: "Patna, Bihar",
    price: 34500000,
    area: 4200,
    bedrooms: 4,
    bathrooms: 5,
    parking: "Covered, 3 Cars",
    furnishing: "Fully Furnished",
    status: "Ready to Move",
    images: [villa, interiorLiving, interiorKitchen],
    description:
      "An architect-designed villa in the prestigious Patliputra Colony with landscaped lawn, private pool deck, imported fittings, home automation and staff quarters. A rare luxury address for discerning buyers.",
    amenities: homeAmenities,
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
    images: [residentialLand, plot, house],
    description:
      "Large residential land parcel near the Fatuha–Patna main road, suitable for a farmhouse or a multi-plot development. Boundary wall completed, electricity available at site and borewell water supply.",
    amenities: landAmenities,
  },
  {
    id: "2bhk-apartment-kankarbagh",
    title: "Modern 2BHK Apartment – Kankarbagh",
    category: "Apartment",
    type: "Apartment",
    purpose: "Rent",
    location: "Kankarbagh",
    city: "Patna, Bihar",
    price: 22000,
    area: 1050,
    bedrooms: 2,
    bathrooms: 2,
    parking: "Covered, 1 Car",
    furnishing: "Semi-Furnished",
    status: "Available Now",
    images: [apartment, interiorKitchen, interiorLiving],
    description:
      "Bright 2BHK apartment available on rent in a family-friendly society with lift, power backup, water supply and gated security. Close to Kankarbagh main market, schools and hospitals.",
    amenities: homeAmenities,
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
    images: [commercialLand, commercialProperty, plot],
    description:
      "Highway-facing commercial plot on NH-19 with excellent connectivity to Patna via the Mahatma Gandhi Setu. Ideal for a warehouse, fuel station, dhaba or logistics yard.",
    amenities: ["Road Access", "Electricity", "Water Supply", "Market Access"],
  },
  {
    id: "independent-house-phulwari-sharif",
    title: "Independent House – Phulwari Sharif",
    category: "Independent House",
    type: "House",
    purpose: "Sale",
    location: "Phulwari Sharif",
    city: "Patna, Bihar",
    price: 7200000,
    area: 1600,
    bedrooms: 3,
    bathrooms: 3,
    parking: "Open, 1 Car",
    furnishing: "Unfurnished",
    status: "Ready to Move",
    images: [house, interiorKitchen, interiorLiving],
    description:
      "Newly constructed 3BHK independent house near AIIMS Patna. Modern elevation, granite kitchen platform, ample natural light and a small front yard. Excellent for families and medical professionals.",
    amenities: homeAmenities,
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
    images: [plot, residentialLand, villa],
    description:
      "Plot inside a secured township layout at Khagaul with paved internal roads, street lighting, drainage and a community park. Registry and mutation support provided by our legal team.",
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

export const propertyTypes = [
  "Land",
  "Plot",
  "Apartment",
  "House",
  "Villa",
  "Commercial Property",
] as const;

export const categories = [
  { name: "Residential Land", image: residentialLand, icon: "trees", count: 42 },
  { name: "Commercial Land", image: commercialLand, icon: "building2", count: 28 },
  { name: "Residential Plots", image: plot, icon: "landplot", count: 65 },
  { name: "Apartments", image: apartment, icon: "building", count: 120 },
  { name: "Independent Houses", image: house, icon: "home", count: 74 },
  { name: "Villas", image: villa, icon: "castle", count: 19 },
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
    role: "Apartment Owner, Rajendra Nagar",
    rating: 5,
    initials: "PR",
    review:
      "The team showed me six apartments in two days and never pushed a single one. Honest pricing and genuinely helpful advice on the loan process.",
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
    role: "House Buyer, Kankarbagh",
    rating: 4,
    initials: "SD",
    review:
      "Very professional and patient team. They explained every legal detail in simple language which gave our family a lot of confidence.",
  },
];
