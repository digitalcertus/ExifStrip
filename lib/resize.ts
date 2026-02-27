import imageCompression from "browser-image-compression";

export interface ResizeOptions {
  maxWidthOrHeight?: number; // px — if set, this caps the longest side
  widthPx?: number;          // exact target width (aspect ratio preserved)
  quality?: number;          // 0–1, default 0.85
  outputFormat?: "image/jpeg" | "image/png" | "image/webp";
}

/** Resizes a File and returns a new File with the processed image */
export async function resizeImage(
  file: File,
  opts: ResizeOptions
): Promise<{ file: File; originalSize: number; newSize: number }> {
  const originalSize = file.size;

  const compressionOpts: Parameters<typeof imageCompression>[1] = {
    useWebWorker: true,
    fileType: opts.outputFormat ?? (file.type as "image/jpeg" | "image/png" | "image/webp"),
    initialQuality: opts.quality ?? 0.85,
  };

  if (opts.maxWidthOrHeight) {
    compressionOpts.maxWidthOrHeight = opts.maxWidthOrHeight;
  }

  if (opts.widthPx) {
    compressionOpts.maxWidthOrHeight = opts.widthPx;
  }

  const compressed = await imageCompression(file, compressionOpts);

  const outputFile = new File([compressed], file.name, {
    type: opts.outputFormat ?? file.type,
  });

  return { file: outputFile, originalSize, newSize: outputFile.size };
}

/** Returns a data URL preview from a File */
export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target?.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/** Formats bytes into human-readable string */
export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}