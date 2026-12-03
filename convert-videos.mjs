
import fs from "node:fs/promises";
import path from "node:path";
import { spawn } from "node:child_process";

const events = ["first-rep", "escape", "take-the-park"];

const inputRoot = path.join("public", "videos");
const outputRoot = path.join("public", "videos-optimized");

async function convertVideo(input, output) {
  return new Promise((resolve, reject) => {
    const args = [
      "-i", input,
      "-c:v", "libx264",
      "-crf", "26",
      "-preset", "medium",
      "-pix_fmt", "yuv420p",
      "-c:a", "aac",
      "-b:a", "128k",
      "-movflags", "+faststart",
      "-y", output
    ];

    const process = spawn("ffmpeg", args, {
      stdio: "inherit"
    });

    process.on("error", reject);

    process.on("close", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`FFmpeg exited with code ${code}`));
    });
  });
}

for (const event of events) {
  const inputFolder = path.join(inputRoot, event);
  const outputFolder = path.join(outputRoot, event);

  await fs.mkdir(outputFolder, { recursive: true });

  const files = await fs.readdir(inputFolder);

  for (const file of files) {
    if (!/\.(mov|mp4|m4v)$/i.test(file)) continue;

    const input = path.join(inputFolder, file);
    const output = path.join(
      outputFolder,
      `${path.parse(file).name}.mp4`
    );

    try {
      console.log(`\nConverting: ${event}/${file}`);
      await convertVideo(input, output);
      console.log(`Finished: ${output}`);
    } catch (error) {
      console.error(`Failed: ${file}`, error.message);
    }
  }
}

console.log("\nVideo conversion process finished!");
