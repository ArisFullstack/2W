import { writeFile, mkdir } from "fs/promises";
import { NextRequest, NextResponse } from "next/server";
import { join } from "path";
import { existsSync } from "fs";
import { BadRequestException } from "@/common/res/error.response";
import sharp from "sharp";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const files = formData.getAll("files") as File[];
    const type = formData.get("type") as string;
    const folder = (formData.get("folder") as string) || "uploads";

    // Lấy format từ formData hoặc sử dụng webp làm mặc định
    const format = (formData.get("format") as string) || "webp";
    const width = parseInt(formData.get("width") as string) || null;

    if (!type) {
      throw new BadRequestException("Type is required.");
    }

    if (!files || files.length === 0) {
      return NextResponse.json({ error: "No files uploaded." }, { status: 400 });
    }

    const uploadResults = [];
    const uploadDir = join(process.cwd(), `../uploads/${type}`, folder);

    if (!existsSync(uploadDir)) {
      await mkdir(uploadDir, { recursive: true });
    }

    for (const file of files) {
      if (!file.type.startsWith("image/")) {
        uploadResults.push({
          name: file.name,
          status: "error",
          message: "File is not an image.",
        });
        continue;
      }

      try {
        const buffer = Buffer.from(await file.arrayBuffer());
        const originalSizeMB = buffer.length / (1024 * 1024);

        // Nếu file là GIF, lưu trực tiếp mà không nén
        if (file.type === "image/gif") {
          const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
          const fileName = `${uniqueSuffix}.gif`;
          const filePath = join(uploadDir, fileName);

          await writeFile(filePath, buffer);

          uploadResults.push({
            name: file.name,
            src: `/api/uploads/${type}/${folder}/${fileName}`,
            format: "gif",
            originalSize: formatBytes(buffer.length),
            compressedSize: formatBytes(buffer.length),
            compressionRatio: "0%", // Không nén nên tỷ lệ là 0%
          });

          continue;
        }

        // Nếu không phải GIF, thực hiện nén
        let quality = 100;
        if (originalSizeMB >= 1 && originalSizeMB <= 2) {
          quality = 85;
        } else if (originalSizeMB > 2) {
          quality = 75;
        }

        let sharpImage = sharp(buffer);
        const metadata = await sharpImage.metadata();

        if (width && metadata.width && metadata.width > width) {
          sharpImage = sharpImage.resize({ width, withoutEnlargement: true });
        }

        switch (format) {
          case "jpeg":
          case "jpg":
            sharpImage = sharpImage.jpeg({ quality });
            break;
          case "png":
            sharpImage = sharpImage.png({ quality: quality / 1.2 });
            break;
          case "webp":
            sharpImage = sharpImage.webp({ quality });
            break;
          case "avif":
            sharpImage = sharpImage.avif({ quality });
            break;
          default:
            sharpImage = sharpImage.webp({ quality });
        }

        const compressedBuffer = await sharpImage.toBuffer();
        const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
        const fileName = `${uniqueSuffix}.${format}`;
        const filePath = join(uploadDir, fileName);

        await writeFile(filePath, compressedBuffer);

        const originalSize = buffer.length;
        const compressedSize = compressedBuffer.length;
        const compressionRatio = (((originalSize - compressedSize) / originalSize) * 100).toFixed(2);

        uploadResults.push({
          name: file.name,
          src: `/api/uploads/${type}/${folder}/${fileName}`,
          originalSize: formatBytes(originalSize),
          compressedSize: formatBytes(compressedSize),
          compressionRatio: `${compressionRatio}%`,
          format,
          appliedQuality: quality,
        });
      } catch (error) {
        console.error(`Error processing image ${file.name}:`, error);
        uploadResults.push({
          name: file.name,
          status: "error",
          message: "Error processing image.",
        });
      }
    }

    return NextResponse.json({
      message: "Upload successful",
      files: uploadResults,
    });
  } catch (error) {
    console.error("Error uploading files:", error);
    return NextResponse.json({ error: "Error uploading files." }, { status: 500 });
  }
}

function formatBytes(bytes: number, decimals = 2) {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
}

export const config = {
  api: {
    bodyParser: false,
    responseLimit: "10mb",
  },
};
