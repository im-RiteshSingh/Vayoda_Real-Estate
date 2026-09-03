export const COMPANY = {
  name: "Vayoda Real Estate",
  phoneDisplay: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsappNumber: "919876543210",
  email: "info@vayodarealestate.com",
  address: "3rd Floor, Vayoda House, Boring Road, Patna, Bihar 800001",
  hours: "Mon – Sat: 9:30 AM – 7:30 PM",
};

export function whatsappLink(
  message = "Hello Vayoda Real Estate, I am interested in this property. Please provide more details.",
) {
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
