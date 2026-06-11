import mongoose from "mongoose";

const ConversationSchema = new mongoose.Schema({
  conversationId: String,
  widgetKey: String,

  messages: [
    {
      role: String,
      content: String,
      createdAt: Date,
    },
  ],

  lead: {
    name: String,
    email: String,
    phone: String,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Conversation", ConversationSchema);