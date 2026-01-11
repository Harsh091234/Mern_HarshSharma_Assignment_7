import cloudinary from "../config/cloudinary.js";

export const uploadBase64Image = async (base64String, folder) => {
    try {
        const result = await cloudinary.uploader.upload(base64String, {
            folder,
            resource_type: "image",
        });
        return result;
    } catch (err) {
        throw err;
    }
};



export const uploadVideo = (buffer, folder) => {
    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
            {
                folder: folder,
                resource_type: "video",
            },
            (error, result) => {
                if (error) return reject(error);
                resolve(result);
            }
        );

        uploadStream.end(buffer);
    });
};
