"use client";

import { useCallback, useEffect, useState } from "react";
import DropZone from "./components/DropZone";
import ResizePanel, { ResizeConfig } from "./components/ResizePanel";
import ExifPanel from "./components/ExifPanel";
import { readExif, stripExif, isJpeg, ExifData } from "@/lib/exif";
import { resizeImage, fileToDataUrl, formatBytes } from "@/lib/resize";

interface ImageState {
  file: File;
  dataUrl: string;
  width: number;
  height: number;
  exif: ExifData;
  jpegFlag: boolean;
}

const DEFAULT_RESIZE: ResizeConfig = {
  mode: "none",
  value: 0,
  quality: 0.85,
  outputFormat: "image/jpeg",
};

export default function Home() {
  const [img, setImg] = useState<ImageState | null>(null);
  const [resize, setResize] = useState<ResizeConfig>(DEFAULT_RESIZE);
  const [stripFlag, setStripFlag] = useState(true);
  const [preview, setPreview] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [savings, setSavings] = useState<{ original: number; result: number } | null>(null);

  const handleFile = useCallback(async (file: File) => {
    const dataUrl = await fileToDataUrl(file);
    const exif = readExif(dataUrl);
    const jpeg = isJpeg(dataUrl);

    const el = new window.Image();
    el.src = dataUrl;
    await new Promise((r) => (el.onload = r));

    setImg({ file, dataUrl, width: el.naturalWidth, height: el.naturalHeight, exif, jpegFlag: jpeg });
    setResize({ ...DEFAULT_RESIZE, outputFormat: jpeg ? "image/jpeg" : "image/png" });
    setStripFlag(true);
    setPreview(dataUrl);
    setSavings(null);
  }, []);

  useEffect(() => {
    if (!img) return;
    const run = async () => {
      setProcessing(true);
      try {
        let workingFile = img.file;
        if (resize.mode !== "none" && resize.value > 0) {
          const result = await resizeImage(workingFile, {
            maxWidthOrHeight: resize.value,
            quality: resize.quality,
            outputFormat: resize.outputFormat,
          });
          workingFile = result.file;
          setSavings({ original: result.originalSize, result: result.newSize });
        } else {
          setSavings(null);
        }
        let dataUrl = await fileToDataUrl(workingFile);
        if (stripFlag && img.jpegFlag && resize.outputFormat === "image/jpeg") {
          dataUrl = stripExif(dataUrl);
        }
        setPreview(dataUrl);
      } finally {
        setProcessing(false);
      }
    };
    run();
  }, [img, resize, stripFlag]);

  const handleDownload = () => {
    if (!preview) return;
    const ext = resize.outputFormat.split("/")[1];
    const name = img?.file.name.replace(/\.[^.]+$/, "") ?? "image";
    const a = document.createElement("a");
    a.href = preview;
    a.download = `${name}_pixelstrip.${ext}`;
    a.click();
  };

  return (
    <main className="min-h-screen p-6 md:p-10 max-w-6xl mx-auto flex flex-col">

      <header className="text-center mb-10">
        <h1 className="text-4xl font-bold tracking-tight">
          Exif<span className="text-violet-500">Strip</span>
        </h1>
        <p className="text-zinc-400 text-sm mt-2">
          Resize &amp; strip EXIF metadata — 100% in your browser, nothing uploaded.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 flex-1">

        <div className="flex flex-col gap-4">
          {!img ? (
            <DropZone onFile={handleFile} />
          ) : (
            <>
              <div className="relative bg-zinc-100 rounded-xl overflow-hidden flex items-center justify-center min-h-64 border-2 border-dashed border-zinc-300">
                {processing && (
                  <div className="absolute inset-0 bg-white/60 flex items-center justify-center z-10">
                    <span className="text-zinc-500 text-sm animate-pulse">Processing…</span>
                  </div>
                )}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={preview ?? img.dataUrl}
                  alt="preview"
                  className="max-w-full max-h-[60vh] object-contain rounded-lg"
                />
              </div>

              {savings && (
                <div className="flex items-center gap-3 bg-zinc-100 border border-zinc-200 rounded-xl px-5 py-3 text-sm">
                  <span className="text-zinc-500">{formatBytes(savings.original)}</span>
                  <span className="text-zinc-300">→</span>
                  <span className={`font-semibold ${savings.result < savings.original ? "text-emerald-400" : "text-zinc-300"}`}>
                    {formatBytes(savings.result)}
                  </span>
                  {savings.result < savings.original && (
                    <span className="text-xs text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                      −{Math.round((1 - savings.result / savings.original) * 100)}%
                    </span>
                  )}
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={handleDownload}
                  disabled={processing}
                  className="flex-1 bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-colors"
                >
                  ↓ Download
                </button>
                <button
                  onClick={() => { setImg(null); setPreview(null); setSavings(null); }}
                  className="px-5 py-3 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 rounded-xl transition-colors border border-zinc-200"
                >
                  New image
                </button>
              </div>
            </>
          )}
        </div>

        <div className={`flex flex-col gap-4 transition-opacity duration-300 ${!img ? "opacity-40 pointer-events-none" : "opacity-100"}`}>
          <ResizePanel
            originalWidth={img?.width ?? 0}
            originalHeight={img?.height ?? 0}
            config={resize}
            onChange={setResize}
          />
          <ExifPanel
            exif={img?.exif ?? {}}
            strip={stripFlag}
            onToggle={setStripFlag}
            isJpeg={img?.jpegFlag ?? false}
          />
        </div>

      </div>
    </main>
  );
}