export const COMPANY = {
  name: "Vayoda Real Estate",
  phoneDisplay: "+91 92630 41497",
  phoneHref: "tel:+919263041497",
  phoneDisplay2: "+91 96619 94098",
  phoneHref2: "tel:+919661994098",
  whatsappNumber: "919263041497",
  email: "Adarsh.vayoda@gmail.com",
  address:
    "Vayoda Pvt. Ltd., House no. 43, GD Mishra Path, New Patliputra Colony, Patliputra Colony, Patna, Bihar 800013",
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=Vayoda+Pvt.Ltd,+House+no.+43,+GD+Mishra+Path,+New+Patliputra+Colony,+Patliputra+Colony,+Patna,+Bihar+800013",
  hours: "Mon – Sun: 10:30 AM – 7:30 PM",
  socials: {
    facebook: "https://www.facebook.com/vayodaofficial",
    instagram: "https://www.instagram.com/vayoda_official/",
    x: "https://x.com/vayoda_official",
    youtube: "https://www.youtube.com/@vayodaofficial",
    linkedin: "https://www.linkedin.com/company/vayoda/?viewAsMember=true",
  },
};

export function whatsappLink(
  message = "Hello Vayoda Real Estate, I am interested in this property. Please provide more details.",
) {
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
