import express from "express";
import {
  createThumbnail,
  getThumbnails,
} from "../controllers/thumbnail.controller.js";

const router = express.Router();

router.post("/generate", createThumbnail);
router.get("/", getThumbnails);

export default router;
