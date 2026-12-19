// Centralised room catalogue for Alden Manor.
//
// This is the single source of truth for room names, descriptions and pricing.
// Prices are per room, per night, in Pakistani Rupees (PKR).
//
// These are initial estimated project prices. Once the backend is implemented,
// room data and pricing should be fetched from MongoDB via /api/rooms instead
// of relying on this static file.
//
// Three of the five rooms exist in the 3D model (hasTour: true). The remaining
// two are catalogue entries ready to be served by the backend when the model is
// extended.

import type { Room } from "../types/rooms";

export const rooms: Room[] = [
  {
    slug: "deluxe-king",
    name: "Deluxe King Room",
    category: "Deluxe",
    price: 18500,
    currency: "PKR",
    description:
      "An elegant king room with a wide window opening onto the garden. Morning light, a reading chair and the quiet of the wood beyond the fence make this a restful retreat.",
    photo: "/media/rooms/garden-room.webp",
    facts: ["Sleeps 2", "24 m²", "King-size bed"],
    amenities: [
      "Garden view",
      "En-suite shower room",
      "Dresser and mirror",
      "Linen curtains",
      "Fast Wi-Fi",
    ],
    capacity: "2 guests",
    size: "24 m²",
    bedType: "King-size bed",
    view: "Garden view",
    hasTour: true,
  },
  {
    slug: "deluxe-twin",
    name: "Deluxe Twin Room",
    category: "Deluxe",
    price: 20500,
    currency: "PKR",
    description:
      "Two single beds under two windows, ideal for friends exploring Islamabad or a parent travelling with a child. The desk faces the orchard at the back of the manor.",
    photo: "/media/rooms/linen-room.webp",
    facts: ["Sleeps 2", "33 m²", "Twin beds"],
    amenities: [
      "Orchard view",
      "En-suite shower room",
      "Writing desk",
      "Space for a travel cot",
      "Fast Wi-Fi",
    ],
    capacity: "2 guests",
    size: "33 m²",
    bedType: "Twin beds",
    view: "Orchard view",
    hasTour: true,
  },
  {
    slug: "executive",
    name: "Executive Room",
    category: "Executive",
    price: 23500,
    currency: "PKR",
    description:
      "The largest room in the manor: a king-size bed, a sofa by the window and its own bathroom with a freestanding bath. The terrace is a few steps away.",
    photo: "/media/rooms/courtyard-suite.webp",
    facts: ["Sleeps 2", "42 m²", "King-size bed"],
    amenities: [
      "Bathroom with a freestanding bath",
      "Sofa and work desk",
      "Terrace access",
      "Late check-out included",
      "Fast Wi-Fi",
    ],
    capacity: "2 guests",
    size: "42 m²",
    bedType: "King-size bed",
    view: "Terrace view",
    hasTour: true,
  },
  {
    slug: "family",
    name: "Family Room",
    category: "Family",
    price: 26500,
    currency: "PKR",
    description:
      "A spacious room designed for families travelling together, with flexible bedding and ample space to relax after a day in Islamabad.",
    photo: "/media/rooms/exterior.webp",
    facts: ["Sleeps 4", "38 m²", "Flexible bedding"],
    amenities: [
      "City view",
      "En-suite bathroom",
      "Extra bedding on request",
      "Fast Wi-Fi",
    ],
    capacity: "4 guests",
    size: "38 m²",
    bedType: "Flexible bedding",
    view: "City view",
    hasTour: false,
    bookingUrl: undefined,
  },
  {
    slug: "signature",
    name: "Signature Suite",
    category: "Signature",
    price: 32500,
    currency: "PKR",
    description:
      "Alden Manor's premier suite: a separate sitting area, a king bed and a marble bathroom. Reserved for guests seeking the most refined stay experience.",
    photo: "/media/rooms/exterior.webp",
    facts: ["Sleeps 2", "55 m²", "King-size bed"],
    amenities: [
      "City view",
      "Separate sitting area",
      "Marble bathroom",
      "Butler service on request",
      "Late check-out included",
      "Fast Wi-Fi",
    ],
    capacity: "2 guests",
    size: "55 m²",
    bedType: "King-size bed",
    view: "City view",
    hasTour: false,
    bookingUrl: undefined,
  },
];

export function getRoom(slug: string) {
  return rooms.find((room) => room.slug === slug) ?? null;
}

export function getRoomsWithTours() {
  return rooms.filter((room) => room.hasTour);
}

export function getRoomsWithoutTours() {
  return rooms.filter((room) => !room.hasTour);
}

export function formatPrice(amount: number) {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(amount);
}
