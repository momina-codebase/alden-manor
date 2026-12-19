import dotenv from "dotenv";
import mongoose from "mongoose";
import Room from "../models/Room.js";

dotenv.config();

const rooms = [
  {
    slug: "deluxe-king",
    name: "Deluxe King Room",
    roomType: "Deluxe",
    pricePerNight: 18500,
    currency: "PKR",
    description:
      "An elegant king room with a wide window opening onto the garden. Morning light, a reading chair and the quiet of the wood beyond the fence make this a restful retreat.",
    capacity: 2,
    amenities: ["Garden view", "En-suite shower room", "Dresser and mirror", "Linen curtains", "Fast Wi-Fi"],
    images: ["/media/rooms/garden-room.webp"],
    isActive: true,
  },
  {
    slug: "deluxe-twin",
    name: "Deluxe Twin Room",
    roomType: "Deluxe",
    pricePerNight: 20500,
    currency: "PKR",
    description:
      "Two single beds under two windows, ideal for friends exploring Islamabad or a parent travelling with a child. The desk faces the orchard at the back of the manor.",
    capacity: 2,
    amenities: ["Orchard view", "En-suite shower room", "Writing desk", "Space for a travel cot", "Fast Wi-Fi"],
    images: ["/media/rooms/linen-room.webp"],
    isActive: true,
  },
  {
    slug: "executive",
    name: "Executive Room",
    roomType: "Executive",
    pricePerNight: 23500,
    currency: "PKR",
    description:
      "The largest room in the manor: a king-size bed, a sofa by the window and its own bathroom with a freestanding bath. The terrace is a few steps away.",
    capacity: 2,
    amenities: ["Bathroom with a freestanding bath", "Sofa and work desk", "Terrace access", "Late check-out included", "Fast Wi-Fi"],
    images: ["/media/rooms/courtyard-suite.webp"],
    isActive: true,
  },
  {
    slug: "family",
    name: "Family Room",
    roomType: "Family",
    pricePerNight: 26500,
    currency: "PKR",
    description:
      "A spacious room designed for families travelling together, with flexible bedding and ample space to relax after a day in Islamabad.",
    capacity: 4,
    amenities: ["City view", "En-suite bathroom", "Extra bedding on request", "Fast Wi-Fi"],
    images: ["/media/rooms/exterior.webp"],
    isActive: true,
  },
  {
    slug: "signature",
    name: "Signature Suite",
    roomType: "Signature",
    pricePerNight: 32500,
    currency: "PKR",
    description:
      "Alden Manor's premier suite: a separate sitting area, a king bed and a marble bathroom. Reserved for guests seeking the most refined stay experience.",
    capacity: 2,
    amenities: ["City view", "Separate sitting area", "Marble bathroom", "Butler service on request", "Late check-out included", "Fast Wi-Fi"],
    images: ["/media/rooms/exterior.webp"],
    isActive: true,
  },
];

const seedRooms = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    await Room.deleteMany({});
    console.log("Cleared existing rooms.");

    const inserted = await Room.insertMany(rooms, { ordered: false });
    console.log(`Seeded ${inserted.length} rooms:`);
    inserted.forEach((room) => console.log(` - ${room.slug}: ${room.name} (Rs. ${room.pricePerNight}/night)`));
  } catch (error) {
    console.error("Room seeding failed:", error.message);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
};

seedRooms();
