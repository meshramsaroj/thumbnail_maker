import Thumbnail from "../models/Thumbnail.js";
import {
  generateThumbnailPrompt,
  generateThumbnailImage
} from "../services/openai.service.js";

export const createThumbnail = async (req, res) => {
  try {
    const { title, category, style } = req.body;

    if (!title || !category || !style) {
      return res.status(400).json({
        message: "Title, category and style are required"
      });
    }

    const prompt = await generateThumbnailPrompt({
      title,
      category,
      style
    });

    const imageBase64 = await generateThumbnailImage(prompt);

    const thumbnail = await Thumbnail.create({
      title,
      category,
      style,
      prompt,
      imageBase64
    });

    res.status(201).json({
      message: "Thumbnail generated successfully",
      data: thumbnail
    });
  } catch (error) {
    console.error("Thumbnail generation error:", error);

    res.status(500).json({
      message: "Thumbnail generation failed",
      error: error.message
    });
  }
};

export const getThumbnails = async (req, res) => {
  try {
    const thumbnails = await Thumbnail.find().sort({ createdAt: -1 });

    res.status(200).json({
      message: "Thumbnails fetched successfully",
      data: thumbnails
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch thumbnails",
      error: error.message
    });
  }
};