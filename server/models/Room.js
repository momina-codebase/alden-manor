import mongoose from "mongoose";

const roomSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, required: true, trim: true },
    roomType: { type: String, required: true, trim: true },
    pricePerNight: {
      type: Number,
      required: true,
      validate: {
        validator: (v) => v > 0,
        message: "Price per night must be a positive number",
      },
    },
    currency: { type: String, default: "PKR" },
    capacity: { type: Number, required: true, min: 1 },
    amenities: [{ type: String, trim: true }],
    images: [{ type: String, trim: true }],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Room = mongoose.model("Room", roomSchema);

export default Room;
