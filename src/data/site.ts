// Site configuration for Alden Manor, a premium boutique hotel in Islamabad, Pakistan.
// Replace placeholder contact details with real values before launch.

export const site = {
  name: "Alden Manor",
  tagline: "A premium boutique hotel in the heart of Islamabad",
  description:
    "Alden Manor is a boutique hotel in Islamabad offering elegant rooms and suites, personalised service and a refined stay experience. Explore the property in 3D, room by room.",
  city: "Islamabad",
  country: "Pakistan",

  // Placeholder contact details. Replace with real values before launch.
  email: "stay@aldenmanor.example",
  phone: "+92 51 000 0000",

  // Where every "Book" button goes. Point it at your booking engine or the backend /api/bookings endpoint.
  bookingUrl: "https://booking.example.com/alden-manor",

  // Shown in the "Getting here" section. Replace mapsUrl with a real Google Maps / Apple Maps share link.
  address: ["Alden Manor", "Islamabad", "Pakistan"],
  mapsUrl: "https://maps.example.com/?q=Alden+Manor+Islamabad",

  travel: [
    {
      mode: "car",
      title: "By car",
      time: "20 min",
      detail: "From Islamabad International Airport. Complimentary parking is available for every guest.",
    },
    {
      mode: "train",
      title: "By train",
      time: "10 min",
      detail: "From Islamabad Railway Station. We can arrange a pickup on request.",
    },
    {
      mode: "walk",
      title: "On foot",
      time: "5 min",
      detail: "From F-6 Markaz and nearby dining and shopping options.",
    },
  ],

  checkIn: "3 pm to 10 pm",
  checkOut: "by 12 pm",
  breakfast: "7:00 to 10:30, served in the dining room",
  currency: "PKR",
} as const;

export function bookingLink(room?: { slug: string; bookingUrl?: string }) {
  if (!room) return "/booking";
  return `/booking?room=${encodeURIComponent(room.slug)}`;
}

export function formatPrice(amount: number) {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: site.currency,
    maximumFractionDigits: 0,
  }).format(amount);
}
