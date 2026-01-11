import express, { urlencoded } from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import postRoutes from "./routes/post.route.js"
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "10mb" }));
app.use(urlencoded({ extended: true }))

app.use("/api/posts", postRoutes);

app.listen(PORT, () => {
    connectDB();
    console.log(`app listening on port ${PORT}`);
});