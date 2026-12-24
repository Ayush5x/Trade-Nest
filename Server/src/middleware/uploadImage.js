import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import multer from "multer";
import { uploadsDir } from "../config/uploads.js";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
}).single("image");

// Look at the file's first bytes; its name and content type can be faked
function imageExtension(buffer) {
  if (buffer.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return "jpg";
  if (buffer.subarray(0, 8).equals(Buffer.from("89504e470d0a1a0a", "hex"))) return "png";
  if (buffer.toString("latin1", 0, 4) === "RIFF" && buffer.toString("latin1", 8, 12) === "WEBP") {
    return "webp";
  }
  return null;
}

export function uploadImage(req, res, next) {
  upload(req, res, (err) => {
    if (err) {
      const message =
        err.code === "LIMIT_FILE_SIZE"
          ? "Image must be 5 MB or smaller"
          : 'Invalid upload: send one image in the "image" field';
      return res.status(400).json({ message });
    }
    if (req.file) {
      req.imageExtension = imageExtension(req.file.buffer);
      if (!req.imageExtension) {
        return res.status(400).json({ message: "Image must be JPG, PNG or WebP" });
      }
    }
    next();
  });
}

export async function saveImage(req) {
  const fileName = `${crypto.randomUUID()}.${req.imageExtension}`;
  await fs.writeFile(path.join(uploadsDir, fileName), req.file.buffer);
  return fileName;
}

export async function removeImage(fileName) {
  await fs.rm(path.join(uploadsDir, fileName), { force: true }).catch(console.error);
}
