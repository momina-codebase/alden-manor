import express from "express";
import { submitContact, getContactMessages, markContactAsRead } from "../controllers/contactController.js";

const router = express.Router();

router.route("/").post(submitContact).get(getContactMessages);
router.route("/:id/read").put(markContactAsRead);

export default router;
