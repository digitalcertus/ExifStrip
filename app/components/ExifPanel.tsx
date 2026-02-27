"use client";

import { ExifData } from "@/lib/exif";

interface Props {
  exif: ExifData;
  strip: boolean;
  onToggle: (v: boolean) => void;
  isJpeg: boolean;
}

const SENSITIVE_TAGS = ["GPSLatitude", "GPSLongitude", "GPSAltitude", "Make", "Model", "Software", "DateTime", "DateTimeOriginal"];

export default function ExifPanel({ exif, strip, onToggle, isJpeg }: Props) {
  const tagCount = Object.keys(exif).length;
  const hasSensitive = SENSITIVE_TAGS.some((t) => exif[t]);

  if (!isJpeg) {
    return (
      <section className="bg-zinc-900 rounded-xl p-5">
        <h2 className="text-sm font-semibold text-zinc-400 uppercase tracking-widest mb-2">EXIF Metadata</h2>
        <p className="text-zinc-500 text-sm">EXIF removal is only available for JPEG images.</p>
      </section>
    );
  }

  return (
    <section className="bg-zinc-100 border border-zinc-200 rounded-xl p-5 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-zinc-400 uppercase tracking-widest">EXIF Metadata</h2>
        {tagCount > 0 && (
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${hasSensitive ? "bg-red-500/20 text-red-400" : "bg-zinc-700 text-zinc-400"}`}>
            {tagCount} tag{tagCount !== 1 ? "s" : ""}{hasSensitive ? " ⚠️ sensitive" : ""}
          </span>
        )}
      </div>

      {tagCount === 0 ? (
        <p className="text-zinc-500 text-sm">No EXIF metadata found.</p>
      ) : (
        <>
          <label className="flex items-center gap-3 cursor-pointer">
            <div
              onClick={() => onToggle(!strip)}
              className={`relative w-10 h-6 rounded-full transition-colors ${strip ? "bg-violet-600" : "bg-zinc-700"}`}
            >
              <span className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${strip ? "translate-x-4" : ""}`} />
            </div>
            <span className="text-zinc-300 text-sm">Strip all EXIF on export</span>
          </label>

          <div className="max-h-48 overflow-y-auto rounded-lg border border-zinc-200 divide-y divide-zinc-200">
            {Object.entries(exif).map(([k, v]) => (
              <div key={k} className={`flex gap-2 px-3 py-2 text-xs ${SENSITIVE_TAGS.includes(k) ? "bg-red-50" : "bg-white"}`}>
                <span className={`font-mono w-40 shrink-0 ${SENSITIVE_TAGS.includes(k) ? "text-red-500" : "text-zinc-400"}`}>{k}</span>
                <span className="text-zinc-600 break-all">{String(v)}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}