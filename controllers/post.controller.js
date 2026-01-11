import sharp from "sharp";
import {CLOUDINARY_FOLDERS} from "../paths/cloudinary.js"
import {uploadBase64Image, uploadVideo} from "../utils/uploadHandler.js"
import Post from "../models/post.model.js"

export const createPost = async(req, res) => {
    try {
          const { caption } = req.body;
        const files = req.files;

        if (!files || files.length === 0) {
            return res.status(400).json({ message: "Media is required" });
        }

        const media = [];
        for (const file of files) {
            const isVideo = file.mimetype.startsWith("video");

            if (isVideo) {
                const cloudResponse = await uploadVideo(
                    file.buffer,
                    CLOUDINARY_FOLDERS.POST_VIDEOS
                );

                media.push({
                    url: cloudResponse.secure_url,
                    publicId: cloudResponse.public_id,
                    type: "video",
                });
                continue;
            }

            const optimizedBuffer = await sharp(file.buffer)
                .resize({ width: 800, height: 800, fit: "inside" })
                .jpeg({ quality: 80 })
                .toBuffer();

            
            const base64Image = `data:image/jpeg;base64,${optimizedBuffer.toString(
                "base64"
            )}`;

        
            const cloudResponse = await uploadBase64Image(
                base64Image,
                CLOUDINARY_FOLDERS.POST_IMAGES
            );

            media.push({
                url: cloudResponse.secure_url,
                publicId: cloudResponse.public_id,
                type: "image",
            });
        }

        const post = new Post({
            caption,
           
            media,
        });
        await post.save();

        return res
            .status(200)
            .json({ success: true, message: "Post created success", post });
    } catch (error) {
        console.log("Error in createPost:", error.message);

        return res.status(500).json({
            success: false,
            message: "Error in createPost",
        });
    }
}

export const getAllPosts = async (req, res) => {
    try {
        const posts = await Post.find().sort({createdAt: -1});
        if (!posts) return res.status(400).json({
            success: false,
            message: "No posts found",
        });

        return res.status(200).json({
            success: true,
            posts
        });
    } catch (error) {
        console.log("Error in getAllPosts:", error.message);

        return res.status(500).json({
            success: false,
            message: "Error in getAllPosts",
        });
    }
}

export const updatePost = async (req, res) => {
    try {
        const {id} = req.params;
        const {caption} = req.body;
        if(!caption) return res.status(400).json({success: false, message: "Caption is required"});
        const post = await Post.findByIdAndUpdate(id, {
            caption
        }, {
            new: true
        });

        if (!post) return res.status(400).json({ success: false, message: "Post  not found" });
        return res.status(200).json({ success: true, message: "Post  updated", post });
        



    } catch (error) {
        console.log("Error in updatePost:", error.message);

        return res.status(500).json({
            success: false,
            message: "Error in updatePost",
        });
    }
}

export const deletePost = async (req, res) => {
    try {
        const {id} = req.params;
       
       const post = await Post.findByIdAndDelete(id);
        if (!post) return res.status(400).json({ success: false, message: "Post not found" })
        return res.status(200).json({success: true, message: "Post deleted successfully"})
    } catch (error) {
        console.log("Error in deletePost:", error.message);

        return res.status(500).json({
            success: false,
            message: "Error in deletePost",
        });
    }
}