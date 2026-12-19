import ContactMessage from "../models/ContactMessage.js";

export const submitContact = async (req, res) => {
  const message = await ContactMessage.create(req.body);
  res.status(201).json(message);
};

export const getContactMessages = async (_req, res) => {
  const messages = await ContactMessage.find().sort({ createdAt: -1 });
  res.status(200).json(messages);
};

export const markContactAsRead = async (req, res) => {
  const message = await ContactMessage.findByIdAndUpdate(
    req.params.id,
    { status: "read" },
    { new: true }
  );
  if (!message) {
    res.status(404);
    throw new Error("Message not found");
  }
  res.status(200).json(message);
};
