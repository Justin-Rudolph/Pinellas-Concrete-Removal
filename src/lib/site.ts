// Everything the client might ask to change lives here.
export const site = {
  name: "Pinellas Concrete Removal",
  phone: "727-200-1486",
  email: "Ricegarryp@gmail.com",
  // Contact form delivery. Get a free key at web3forms.com using the email above; the key is public by design.
  web3formsKey: "75f33aaf-48d5-4019-bc0e-83d93fc0e26d",
  facebook: "https://www.facebook.com/pinellasconcreteremoval",
  contacts: [
    { name: "Garry", email: "Ricegarryp@gmail.com" },
  ],
  cities: [
    "Clearwater",
    "Dunedin",
    "Indian Rocks Beach",
    "Largo",
    "Palm Harbor",
    "Pinellas Park",
    "Safety Harbor",
    "Seminole",
    "St. Petersburg",
    "Tampa Bay area",
  ],
};

export const tel = (phone: string) => `tel:+1${phone.replace(/\D/g, "")}`;

export const services = [
  {
    name: "Driveway removal",
    text: "Concrete and asphalt driveways broken out, loaded and hauled off, leaving the base ready for whatever goes in next.",
  },
  {
    name: "Patios and slabs",
    text: "Back patios, pads, walkways and old slabs, taken out cleanly without tearing up the rest of the yard.",
  },
  {
    name: "Pool removal",
    text: "In-ground pools demolished and filled so the space can be used again.",
  },
  {
    name: "Structure demolition",
    text: "Structures that need to come down, demolished and cleared from the property.",
  },
  {
    name: "Excavation and site prep",
    text: "Digging, grading and clearing to get a site ready for new work.",
  },
  {
    name: "Technical and specialty digs",
    text: "Careful excavation around existing structures and utilities, where precision and the right equipment matter.",
  },
];
