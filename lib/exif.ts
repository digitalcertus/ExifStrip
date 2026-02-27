import piexif from "piexifjs";

export interface ExifData {
  [tagName: string]: string | number;
}

/** Reads EXIF tags from a JPEG file and returns a flat key→value map */
export function readExif(dataUrl: string): ExifData {
  try {
    const exifObj = piexif.load(dataUrl);
    const result: ExifData = {};

    for (const ifd of ["0th", "Exif", "GPS", "1st"] as const) {
      const section = exifObj[ifd];
      if (!section) continue;
      for (const tag in section) {
        const tagName = piexif.TAGS[ifd]?.[tag]?.name ?? `Tag_${tag}`;
        const val = section[tag];
        result[tagName] = Array.isArray(val) ? val.join(", ") : String(val);
      }
    }

    return result;
  } catch {
    return {};
  }
}

/** Strips all EXIF data from a JPEG data URL. Returns the clean data URL. */
export function stripExif(dataUrl: string): string {
  try {
    return piexif.remove(dataUrl);
  } catch {
    return dataUrl;
  }
}

/** Returns true if the data URL is a JPEG (piexifjs only works on JPEG) */
export function isJpeg(dataUrl: string): boolean {
  return dataUrl.startsWith("data:image/jpeg") || dataUrl.startsWith("data:image/jpg");
}