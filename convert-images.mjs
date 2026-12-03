
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const source = path.join("public", "images", "events");
const output = path.join("public", "images", "website-ready", "events");

const supported = [".jpg", ".jpeg", ".png", ".heic", ".heif"];

async function convertFolder(folder) {
  const entries = await fs.readdir(folder, { withFileTypes: true });

  for (const entry of entries) {
    const inputPath = path.join(folder, entry.name);

    if (entry.isDirectory()) {
      await convertFolder(inputPath);
      continue;
    }

    if (!supported.includes(path.extname(entry.name).toLowerCase())) {
      continue;
    }

    const relative = path.relative(source, inputPath);
    const outputPath = path.join(
      output,
      relative.replace(/\.[^.]+$/, ".webp")
    );

    await fs.mkdir(path.dirname(outputPath), { recursive: true });

    try {
      await sharp(inputPath)
        .rotate()
        .resize({
          width: 2000,
          height: 2000,
          fit: "inside",
          withoutEnlargement: true
        })
        .webp({ quality: 82, effort: 5 })
        .toFile(outputPath);

      console.log(`Converted: ${relative}`);
    } catch (error) {
      console.log(`Skipped: ${relative} — ${error.message}`);
    }
  }
}

try {
  await convertFolder(source);
  console.log("\nImage conversion finished!");
  console.log(`Optimized images saved in: ${output}`);
} catch (error) {
  console.error("Conversion failed:", error.message);
}
