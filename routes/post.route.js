import express from "express";
import { createPost, deletePost, getAllPosts, updatePost } from "../controllers/post.controller.js";
import {upload} from "../config/multer.js"

const router = express.Router();

router.post("/",upload.array("media", 5), createPost);
router.get("/", getAllPosts);
router.patch("/:id", updatePost);
router.delete("/:id", deletePost);

export default router;