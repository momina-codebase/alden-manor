// The tour, in order. Each stop is one scroll section and one camera position.
// Coordinates are in metres, in the same system as house.json and the Blender
// script: x runs along the front of the house, y from the front to the back,
// z up. The camera sits at `camera` and looks at `target`.
//
// Room pricing now lives in src/data/rooms.ts (the single source of truth,
// ready to be replaced by MongoDB API data). Prices here are looked up from
// that catalogue so they are never duplicated.

import { getRoom } from "./rooms";

type Point = [x: number, y: number, z: number];

export type Stop = {
  slug: string;
  kind: "intro" | "common" | "room" | "outro";
  camera: Point;
  target: Point;
  eyebrow: string;
  title: string;
  text: string;
  photo?: string;
  facts?: string[];
  amenities?: string[];
  /** Price per night, from PKR (looked up from src/data/rooms.ts) */
  price?: number;
  bookingUrl?: string;
};

export const stops: Stop[] = [
  {
    slug: "arrival",
    camera: [-1, -16, 3.2],
    target: [3, 4, 2.4],
    kind: "intro",
    eyebrow: "Islamabad",
    title: "A quiet manor at the edge of the city",
    text: "Elegant rooms and suites, personalised service and a refined stay in the heart of Islamabad. Scroll to walk through the manor, room by room.",
  },
  {
    slug: "overview",
    camera: [8, -6.5, 17],
    target: [8, 4.2, 0],
    kind: "intro",
    eyebrow: "The manor",
    title: "One floor, five rooms",
    text: "Everything is on the ground floor: two shared rooms at the front, three bedrooms around them, each with its own window onto the garden. Pick a room on the plan, or keep scrolling.",
  },
  {
    slug: "lounge",
    camera: [3, -2.2, 11.5],
    target: [3, 2.7, 0.3],
    kind: "common",
    eyebrow: "Shared",
    title: "The Lounge",
    text: "Where you arrive and where most evenings end: a wood fire, a deep leather sofa and two old armchairs. Keys and local maps wait on the shelves by the door.",
    photo: "/media/rooms/lounge.webp",
    amenities: ["Wood fire from October to April", "Honesty bar", "Board games and books", "Fast Wi-Fi"],
  },
  {
    slug: "breakfast-room",
    camera: [8.5, -2.2, 11.5],
    target: [8.5, 2.7, 0.3],
    kind: "common",
    eyebrow: "Shared",
    title: "The Breakfast Room",
    text: "One table for everyone. Bread is baked in the city every morning, eggs come from a nearby farm and the jam is made here in season.",
    photo: "/media/rooms/breakfast-room.webp",
    facts: ["Breakfast 7:00 to 10:30"],
    amenities: ["Included in every stay", "Vegetarian and gluten-free on request", "Tea and coffee all day"],
  },
  {
    slug: "garden-room",
    camera: [13.5, -2.2, 11.5],
    target: [13.5, 2.7, 0.3],
    kind: "room",
    eyebrow: "Deluxe King",
    title: "Deluxe King Room",
    text: "An elegant king room with a wide window opening onto the garden. Morning light, a reading chair and the quiet beyond the fence make this a restful retreat.",
    photo: "/media/rooms/garden-room.webp",
    facts: ["Sleeps 2", "24 m²", "King-size bed"],
    amenities: ["Garden view", "En-suite shower room", "Dresser and mirror", "Linen curtains"],
    price: getRoom("deluxe-king")?.price,
  },
  {
    slug: "linen-room",
    camera: [12.4, 2.8, 12.5],
    target: [12.4, 7.8, 0.3],
    kind: "room",
    eyebrow: "Deluxe Twin",
    title: "Deluxe Twin Room",
    text: "Two single beds under two windows, ideal for friends exploring Islamabad or a parent travelling with a child. The desk faces the orchard at the back.",
    photo: "/media/rooms/linen-room.webp",
    facts: ["Sleeps 2", "33 m²", "Twin beds"],
    amenities: ["Orchard view", "En-suite shower room", "Writing desk", "Space for a travel cot"],
    price: getRoom("deluxe-twin")?.price,
  },
  {
    slug: "courtyard-suite",
    camera: [6.6, 2.6, 13],
    target: [6.7, 7.8, 0.3],
    kind: "room",
    eyebrow: "Executive",
    title: "Executive Room",
    text: "The largest room in the manor: a king-size bed, a sofa by the window and its own bathroom with a freestanding bath. The terrace at the back of the manor is a few steps away.",
    photo: "/media/rooms/courtyard-suite.webp",
    facts: ["Sleeps 2", "42 m²", "King-size bed"],
    amenities: ["Bathroom with a freestanding bath", "Sofa and work desk", "Terrace access", "Late check-out included"],
    price: getRoom("executive")?.price,
  },
  {
    slug: "departure",
    camera: [22, -14, 5],
    target: [8, 4, 1.5],
    kind: "outro",
    eyebrow: "Plan your stay",
    title: "Come and stay",
    text: "Islamabad is a short drive from the airport and railway station. We can arrange a pickup on request.",
  },
];

export const roomStops = stops.filter((stop) => stop.kind === "room" || stop.kind === "common");

/** Which side of the screen a stop's text sits on: rooms alternate, starting on the right */
export function cardSide(stop: Stop): "left" | "right" {
  const index = roomStops.indexOf(stop);
  return index >= 0 && index % 2 === 0 ? "right" : "left";
}
