import express from "express";
import Conversation from "../models/Conversation.js";
import { askAI } from "../services/openai.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const { widgetKey, message, conversationId } = req.body;

  let convo = await Conversation.findOne({ _id: conversationId });

  if (!convo) {
    convo = await Conversation.create({
      widgetKey,
      messages: [],
    });
  }

  convo.messages.push({
    role: "user",
    content: message,
    createdAt: new Date(),
  });

  const aiResponse = await askAI(convo.messages);

  convo.messages.push({
    role: "assistant",
    content: aiResponse,
    createdAt: new Date(),
  });

  await convo.save();

  res.json({
    response: aiResponse,
    conversationId: convo._id,
  });
});

export default router;