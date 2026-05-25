import mongoose from "mongoose";

// project schema for thumbnail
const thumbnailSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },
    category: {
      type: String,
      required: true
    },
    style: {
      type: String,
      required: true
    },
    prompt: {
      type: String,
      required: true
    },
    imageBase64: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);

export default mongoose.model("Thumbnail", thumbnailSchema);