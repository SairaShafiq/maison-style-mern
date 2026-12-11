import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    text: { type: String, required: true },
    image: { type: String, required: true },
    alt: { type: String, default: "" },
    category: { type: String, default: "Living Room" },
  },
  { timestamps: true }
);

export default mongoose.model("Project", projectSchema);