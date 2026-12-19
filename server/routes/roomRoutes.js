import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  getRooms,
  getRoomById,
  createRoom,
  updateRoom,
  deleteRoom,
} from "../controllers/roomController.js";

const router = express.Router();

router.route("/").get(getRooms).post(protect, createRoom);
router.route("/:id").get(getRoomById).put(protect, updateRoom).delete(protect, deleteRoom);

export default router;
