import express from "express";
import Conversation from "../models/Conversation.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const { conversationId, lead } = req.body;

  const convo = await Conversation.findById(conversationId);

  convo.lead = lead;

  await convo.save();

  res.json({ success: true });
});

export default router;