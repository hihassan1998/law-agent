import mongoose from "mongoose";

const LawFirmSchema = new mongoose.Schema({
  name: String,
  email: String,
  widgetKey: String,
});

export default mongoose.model("LawFirm", LawFirmSchema);