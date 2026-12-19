import Room from "../models/Room.js";

export const getRooms = async (_req, res) => {
  const rooms = await Room.find({ isActive: true }).sort({ createdAt: -1 });
  res.status(200).json(rooms);
};

export const getRoomById = async (req, res) => {
  const room = await Room.findById(req.params.id);
  if (!room) {
    res.status(404);
    throw new Error("Room not found");
  }
  res.status(200).json(room);
};

export const createRoom = async (req, res) => {
  const room = await Room.create(req.body);
  res.status(201).json(room);
};

export const updateRoom = async (req, res) => {
  const room = await Room.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!room) {
    res.status(404);
    throw new Error("Room not found");
  }
  res.status(200).json(room);
};

export const deleteRoom = async (req, res) => {
  const room = await Room.findById(req.params.id);
  if (!room) {
    res.status(404);
    throw new Error("Room not found");
  }
  await room.deleteOne();
  res.status(200).json({ message: "Room removed" });
};
