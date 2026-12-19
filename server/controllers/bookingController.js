import mongoose from "mongoose";
import Booking from "../models/Booking.js";
import Room from "../models/Room.js";

const generateBookingReference = () => {
  const prefix = "AM";
  const random = Math.floor(100000 + Math.random() * 900000);
  return `${prefix}${random}`;
};

export const checkAvailability = async (req, res) => {
  const { roomId, checkIn, checkOut } = req.query;

  if (!roomId || !checkIn || !checkOut) {
    res.status(400);
    throw new Error("roomId, checkIn and checkOut query parameters are required");
  }

  if (!mongoose.Types.ObjectId.isValid(roomId)) {
    res.status(400);
    throw new Error("Invalid room ID format");
  }

  const room = await Room.findById(roomId);
  if (!room) {
    res.status(404);
    throw new Error("Room not found");
  }

  if (!room.isActive) {
    res.status(200).json({
      roomId,
      checkIn,
      checkOut,
      available: false,
      reason: "Room is not active",
      room: {
        name: room.name,
        pricePerNight: room.pricePerNight,
      },
    });
    return;
  }

  const start = new Date(checkIn);
  const end = new Date(checkOut);

  if (isNaN(start.getTime()) || isNaN(end.getTime())) {
    res.status(400);
    throw new Error("Invalid checkIn or checkOut date");
  }

  if (end <= start) {
    res.status(400);
    throw new Error("checkOut must be after checkIn");
  }

  const overlapping = await Booking.findOne({
    room: roomId,
    status: { $ne: "cancelled" },
    checkIn: { $lt: end },
    checkOut: { $gt: start },
  });

  const available = !overlapping;

  res.status(200).json({
    roomId,
    checkIn: start,
    checkOut: end,
    available,
    room: {
      name: room.name,
      pricePerNight: room.pricePerNight,
    },
  });
};


export const createBooking = async (req, res) => {
  const {
    roomId,
    guestName,
    guestEmail,
    guestPhone,
    numberOfGuests,
    checkIn,
    checkOut,
  } = req.body;

  // Validate required fields
  if (
    !roomId ||
    !guestName ||
    !guestEmail ||
    !guestPhone ||
    !numberOfGuests ||
    !checkIn ||
    !checkOut
  ) {
    res.status(400);
    throw new Error("All required fields must be provided");
  }

  if (!mongoose.Types.ObjectId.isValid(roomId)) {
    res.status(400);
    throw new Error("Invalid room ID format");
  }

  // Validate email and phone
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(guestEmail)) {
    res.status(400);
    throw new Error("Invalid email address");
  }

  const phoneRegex = /^\+?[\d\s\-\(\)]{7,15}$/;
  if (!phoneRegex.test(guestPhone)) {
    res.status(400);
    throw new Error("Invalid phone number format");
  }

  const guestsInt = Number(numberOfGuests);

  if (!Number.isInteger(guestsInt) || guestsInt < 1) {
    res.status(400);
    throw new Error("Number of guests must be a valid positive integer");
  }

  // Validate dates
  const start = new Date(checkIn);
  const end = new Date(checkOut);

  if (isNaN(start.getTime()) || isNaN(end.getTime())) {
    res.status(400);
    throw new Error("Invalid check-in or check-out date");
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (start < today) {
    res.status(400);
    throw new Error("Check-in date cannot be in the past");
  }

  if (end <= start) {
    res.status(400);
    throw new Error("Check-out date must be after check-in date");
  }

  // Find room
  const room = await Room.findById(roomId);

  if (!room) {
    res.status(404);
    throw new Error("Room not found");
  }

  if (!room.isActive) {
    res.status(400);
    throw new Error("Room is not available for booking");
  }

  if (guestsInt > room.capacity) {
    res.status(400);
    throw new Error(
      `Number of guests exceeds room capacity of ${room.capacity}`
    );
  }

  // Check existing reservations
  const overlapping = await Booking.findOne({
    room: roomId,
    status: { $ne: "cancelled" },
    checkIn: { $lt: end },
    checkOut: { $gt: start },
  });

  if (overlapping) {
    res.status(409);
    throw new Error("Room is already booked for the selected dates");
  }

  // Calculate price using the database room price
  const numberOfNights = Math.ceil(
    (end - start) / (1000 * 60 * 60 * 24)
  );

  const pricePerNight = room.pricePerNight;
  const totalPrice = numberOfNights * pricePerNight;

  // Generate a unique booking reference
  let bookingReference;
  let exists = true;

  while (exists) {
    bookingReference = generateBookingReference();
    exists = await Booking.exists({ bookingReference });
  }

  // Save booking directly without a MongoDB transaction
  const booking = await Booking.create({
    bookingReference,
    room: roomId,
    guestName,
    guestEmail,
    guestPhone,
    numberOfGuests: guestsInt,
    checkIn: start,
    checkOut: end,
    numberOfNights,
    pricePerNight,
    totalPrice,
    status: "pending",
  });

  res.status(201).json(booking);
};

export const getBookings = async (_req, res) => {
  const bookings = await Booking.find()
    .populate("room")
    .sort({ createdAt: -1 });

  res.status(200).json(bookings);
};
export const getBookingById = async (req, res) => {
  const booking = await Booking.findById(req.params.id).populate("room");
  if (!booking) {
    res.status(404);
    throw new Error("Booking not found");
  }
  res.status(200).json(booking);
};

export const updateBookingStatus = async (req, res) => {
  const booking = await Booking.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true, runValidators: true }
  );
  if (!booking) {
    res.status(404);
    throw new Error("Booking not found");
  }
  res.status(200).json(booking);
};

export const deleteBooking = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    res.status(400);
    throw new Error("Invalid booking ID format");
  }

  const booking = await Booking.findByIdAndDelete(req.params.id);
  if (!booking) {
    res.status(404);
    throw new Error("Booking not found");
  }

  res.status(200).json({ message: "Booking deleted successfully" });
};
