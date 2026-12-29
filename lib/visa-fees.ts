// Visa handling fees, as sent by the agency on 16 December 2026.
// The "Fees as of" date on the page always shows the current month.

/** The month the page was built, used until the browser fills in today's. */
export const buildMonth = new Date().toLocaleDateString("en-GB", {
  month: "long",
  year: "numeric",
  timeZone: "Asia/Colombo",
});

/** Visit & tourist visa handling fees, in Sri Lankan rupees. */
export const visaFees: { country: string; fee: number }[] = [
  { country: "United Kingdom", fee: 25_000 },
  { country: "United States", fee: 25_000 },
  { country: "Schengen area", fee: 25_000 },
  { country: "Canada", fee: 35_000 },
  { country: "Australia", fee: 25_000 },
  { country: "New Zealand", fee: 35_000 },
];

/** 25000 -> "25,000" */
export const formatLkr = (n: number) => n.toLocaleString("en-LK");
