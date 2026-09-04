export const COMPANY = {
  name: "Vayoda Real Estate",
  phoneDisplay: "+91 92630 41497",
  phoneHref: "tel:+919263041497",
  phoneDisplay2: "+91 96619 94098",
  phoneHref2: "tel:+919661994098",
  whatsappNumber: "919263041497",
  email: "Adarsh.vayoda@gmail.com",
  address: "3rd Floor, Vayoda House, Boring Road, Patna, Bihar 800001",
  hours: "Mon – Sat: 9:30 AM – 7:30 PM",
};

export function whatsappLink(
  message = "Hello Vayoda Real Estate, I am interested in this property. Please provide more details.",
) {
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
