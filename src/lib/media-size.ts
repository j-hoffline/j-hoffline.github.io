import fs from "node:fs";
import path from "node:path";

/**
 * Reads the width and height of an image in public/ at build time, from the file header.
 * Handles JPEG, PNG and WebP. A video uses its poster (same name, .jpg).
 * Returns null when the file is missing or the format isn't recognised.
 */
export function mediaSize(src: string): { width: number; height: number } | null {
  if (!src.startsWith("/")) return null;
  const file = path.join(process.cwd(), "public", decodeURIComponent(src.replace(/\.mp4$/i, ".jpg")));
  let b: Buffer;
  try {
    b = fs.readFileSync(file);
  } catch {
    return null;
  }

  // PNG: IHDR holds width and height
  if (b.readUInt32BE(0) === 0x89504e47) return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };

  // WebP: RIFF....WEBP, then a VP8 / VP8L / VP8X chunk
  if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") {
    const chunk = b.toString("ascii", 12, 16);
    if (chunk === "VP8X") return { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) };
    if (chunk === "VP8L") {
      const bits = b.readUInt32LE(21);
      return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
    }
    if (chunk === "VP8 ") return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
    return null;
  }

  // JPEG: walk the segments to the frame header (SOF0–SOF15, except DHT/JPG/DAC)
  if (b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    while (i + 9 < b.length) {
      if (b[i] !== 0xff) return null;
      const marker = b[i + 1];
      const len = b.readUInt16BE(i + 2);
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return { width: b.readUInt16BE(i + 7), height: b.readUInt16BE(i + 5) };
      }
      i += 2 + len;
    }
  }
  return null;
}
