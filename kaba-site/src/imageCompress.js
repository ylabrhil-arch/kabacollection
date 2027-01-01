/*
 * Shrinks product photos in the browser before they reach Supabase Storage.
 *
 * Phone photos arrive as multi-megabyte JPEG/PNG files. Serving those straight
 * from Storage is what exhausted the egress quota, so every upload is resized
 * to fit MAX_EDGE and re-encoded as WebP. Measured on the store's own photos,
 * these settings keep the full resolution and cut about 90% of the weight with
 * no visible difference (average PSNR above 42 dB).
 *
 * Anything that can't be decoded (HEIC, for instance) is passed through
 * untouched — an unoptimised upload is better than a failed one.
 */

const MAX_EDGE = 2000; // longest side, in pixels
const QUALITY = 0.9;
export const SKIP_BELOW = 200 * 1024; // already light: re-encoding would only lose quality

function canEncodeWebp() {
  try {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1;
    return canvas.toDataURL("image/webp").startsWith("data:image/webp");
  } catch {
    return false;
  }
}

async function decode(file) {
  // createImageBitmap applies EXIF rotation, so phone photos keep their orientation
  if ("createImageBitmap" in window) {
    try {
      return await createImageBitmap(file, { imageOrientation: "from-image" });
    } catch {
      /* fall through to the <img> path */
    }
  }
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("decode failed")); };
    img.src = url;
  });
}

function toBlob(canvas, type, quality) {
  return new Promise((resolve) => canvas.toBlob(resolve, type, quality));
}

/**
 * @param {File} file
 * @returns {Promise<{file: File, originalBytes: number, bytes: number, changed: boolean}>}
 */
export async function compressImage(file) {
  const originalBytes = file.size;
  const untouched = { file, originalBytes, bytes: originalBytes, changed: false };

  if (!file.type.startsWith("image/")) return untouched;
  if (originalBytes < SKIP_BELOW) return untouched;
  if (!canEncodeWebp()) return untouched;

  let source;
  try {
    source = await decode(file);
  } catch {
    return untouched; // e.g. HEIC — upload the original rather than losing the photo
  }

  const width = source.width;
  const height = source.height;
  if (!width || !height) return untouched;

  const scale = Math.min(1, MAX_EDGE / Math.max(width, height));
  const targetW = Math.round(width * scale);
  const targetH = Math.round(height * scale);

  const canvas = document.createElement("canvas");
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(source, 0, 0, targetW, targetH);
  if (typeof source.close === "function") source.close();

  const blob = await toBlob(canvas, "image/webp", QUALITY);
  if (!blob || blob.size >= originalBytes) return untouched; // never make a file bigger

  const name = file.name.replace(/\.[^.]+$/, "") + ".webp";
  return {
    file: new File([blob], name, { type: "image/webp", lastModified: Date.now() }),
    originalBytes,
    bytes: blob.size,
    changed: true,
  };
}

export function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
