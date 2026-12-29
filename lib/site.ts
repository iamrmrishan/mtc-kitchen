/** Contact details used by the top bar, the "find us" panel and the footer. */
export const site = {
  name: "Skyrim Travels",
  legalName: "Skyrim Travels Private Limited",
  about:
    "A trusted and dynamic travel agency based in Sri Lanka, committed to making your travel experiences exceptional.",
  phones: ["+94772670638", "+94768506008"],
  whatsapp: "94768506008",
  email: "info@skyrimtravels.lk",
  address: ["No 133/8, Batakettara,", "Madapatha, Sri Lanka 10306"],
  // Licensed travel agent with the Civil Aviation Authority of Sri Lanka.
  civilAviationLicense: "A-1916",
  facebook: "https://www.facebook.com/SkyrimTravelsLK",
  mapsLink: "https://maps.app.goo.gl/jjnfJnM1PrczJjsR7",
  // Formbold endpoint that emails quote requests to the agency.
  quoteEndpoint: "https://formbold.com/s/9mNpP",
} as const;

export const nav = [
  { href: "#quote", label: "Flights" },
  { href: "#services", label: "Services" },
  { href: "#visa-fees", label: "Visa fees" },
  { href: "#findus", label: "Find us" },
  { href: "#reviews", label: "Reviews" },
] as const;

/** "+94768506008" -> "076 850 6008", the way it is written locally. */
export function localPhone(phone: string) {
  return phone.replace(/^\+94(\d{2})(\d{3})(\d{4})$/, "0$1 $2 $3");
}

/** "+94768506008" -> "+94 76 850 6008" */
export function formatPhone(phone: string) {
  return phone.replace(/^\+94(\d{2})(\d{3})(\d{4})$/, "+94 $1 $2 $3");
}
