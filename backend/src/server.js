import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import thumbnailRoutes from "./routes/thumbnail.routes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json({ limit: "20mb" }));

connectDB();

app.get("/", (req, res) => {
  res.send("AI Thumbnail Maker API is running");
});

app.use("/api/thumbnails", thumbnailRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.get("/api/test", (req, res) => {
  res.json({ message: "Backend working" });
});
