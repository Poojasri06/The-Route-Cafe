// ONE place to edit client details. Everything on the site reads from here.
// Items marked "PLACEHOLDER" must be confirmed with the client before going live.

export const cafe = {
  name: "The Route Cafe",
  tagline: "Brewing Connections On Every Route",
  intro: "Your highway stop at Marachipatti, near the toll plaza. Momos, sandwiches, mojitos and more, from kitchen to table in 5–7 minutes.",
  address:
    "Near Toll Plaza, Trichy Main Road, Marachipatti Rd, Elurpatty, Tamil Nadu 621215",
  whatsapp: "919715222266",
  phoneDisplay: "+91 97152 22266",
  instagram: "",
  // From the Google listing
  hours: [
    { days: "Monday – Sunday", time: "9:00 AM – 9:00 PM" },
  ],
  todaysSpecial: { name: "Biscoff Milkshake", note: "Thick and biscuity.", price: 199 },
};

export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  "The Route Cafe, " + cafe.address,
)}&output=embed`;

export const mapOpenUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "The Route Cafe, " + cafe.address,
)}`;
