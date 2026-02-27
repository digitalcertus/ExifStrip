"use client";

import { useCallback, useState } from "react";

interface Props {
  onFile: (file: File) => void;
}

const ACCEPTED = ["image/jpeg", "image/png", "image/webp"];

export default function DropZone({ onFile }: Props) {
  const [dragging, setDragging] = useState(false);

  const handleFile = useCallback(
    (file: File) => {
      if (!ACCEPTED.includes(file.type)) return alert("Only JPG, PNG or WebP images are supported.");
      onFile(file);
    },
    [onFile]
  );

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <label
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={onDrop}
      className={`
        flex flex-col items-center justify-center gap-4
        w-full max-w-xl mx-auto h-64 rounded-2xl border-2 border-dashed
        cursor-pointer transition-all duration-200
        ${dragging
          ? "border-violet-400 bg-violet-50 scale-[1.02]"
          : "border-zinc-300 bg-zinc-100 hover:border-zinc-400 hover:bg-zinc-200/60"
        }
      `}
    >
      <input type="file" accept={ACCEPTED.join(",")} className="hidden" onChange={onInputChange} />

      <div className="text-center">
        <p className="text-zinc-700 font-medium">Drop your image here</p>
        <p className="text-zinc-400 text-sm mt-1">or click to browse — JPG, PNG, WebP</p>
      </div>
      <p className="text-zinc-400 text-xs">Your image never leaves your browser</p>
    </label>
  );
}