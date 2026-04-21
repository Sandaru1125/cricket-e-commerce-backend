import multer from "multer";
import path from "path";
import sharp from "sharp";
import fs from "fs";

// Memory storage to process image with sharp
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (extname && mimetype) {
    return cb(null, true);
  } else {
    cb(new Error("Only images (jpeg, jpg, png) are allowed"));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
});

// Middleware to optimize image
export const optimizeImage = async (req, res, next) => {
  if (!req.file) return next();

  const filename = `${Date.now()}-${req.file.originalname.replace(/\s+/g, "-")}`;
  const uploadPath = path.join("uploads", filename);

  // Ensure uploads directory exists
  if (!fs.existsSync("uploads")) {
    fs.mkdirSync("uploads");
  }

  try {
    await sharp(req.file.buffer)
      .resize(800, 800, {
        fit: "inside",
        withoutEnlargement: true,
      })
      .toFormat("jpeg")
      .jpeg({ quality: 80 })
      .toFile(uploadPath);

    // Attach processed image path to req
    req.body.image = `/uploads/${filename}`;
    next();
  } catch (error) {
    res.status(500).json({ message: "Error processing image" });
  }
};

export default upload;
