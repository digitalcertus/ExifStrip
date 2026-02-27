"use client";

export interface ResizeConfig {
  mode: "none" | "maxSide" | "width";
  value: number;
  quality: number;
  outputFormat: "image/jpeg" | "image/png" | "image/webp";
}

interface Props {
  originalWidth: number;
  originalHeight: number;
  config: ResizeConfig;
  onChange: (c: ResizeConfig) => void;
}

export default function ResizePanel({ originalWidth, originalHeight, config, onChange }: Props) {
  const set = (partial: Partial<ResizeConfig>) => onChange({ ...config, ...partial });

  const presets = [
    { label: "Original", mode: "none" as const },
    { label: "1920px", mode: "maxSide" as const, value: 1920 },
    { label: "1280px", mode: "maxSide" as const, value: 1280 },
    { label: "800px",  mode: "maxSide" as const, value: 800  },
  ];

  return (
    <section className="bg-zinc-100 border border-zinc-200 rounded-xl p-5 flex flex-col gap-4">
      <h2 className="text-sm font-semibold text-zinc-400 uppercase tracking-widest">Resize</h2>

      <p className="text-zinc-400 text-xs">
        Original: {originalWidth} × {originalHeight} px
      </p>

      <div className="flex flex-wrap gap-2">
        {presets.map((p) => (
          <button
            key={p.label}
            onClick={() => set({ mode: p.mode, value: p.value ?? 0 })}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              config.mode === p.mode && (p.value === undefined || config.value === p.value)
                ? "bg-violet-600 text-white"
                : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <label className="text-zinc-500 text-sm w-24 shrink-0">Custom width</label>
        <input
          type="number"
          min={1}
          max={10000}
          placeholder="px"
          value={config.mode === "width" ? config.value : ""}
          onChange={(e) => set({ mode: "width", value: Number(e.target.value) })}
          className="bg-white border border-zinc-300 rounded-lg px-3 py-1.5 text-sm text-zinc-700 w-28 focus:outline-none focus:border-violet-500"
        />
        <span className="text-zinc-400 text-sm">px</span>
      </div>

      <div className="flex items-center gap-3">
        <label className="text-zinc-500 text-sm w-24 shrink-0">Quality</label>
        <input
          type="range"
          min={0.1}
          max={1}
          step={0.05}
          value={config.quality}
          onChange={(e) => set({ quality: Number(e.target.value) })}
          className="accent-violet-500 flex-1"
        />
        <span className="text-zinc-500 text-sm w-10 text-right">{Math.round(config.quality * 100)}%</span>
      </div>

      <div className="flex items-center gap-3">
        <label className="text-zinc-400 text-sm w-24 shrink-0">Format</label>
        <div className="flex gap-2">
          {(["image/jpeg", "image/png", "image/webp"] as const).map((fmt) => (
            <button
              key={fmt}
              onClick={() => set({ outputFormat: fmt })}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                config.outputFormat === fmt
                  ? "bg-violet-600 text-white"
                  : "bg-white text-zinc-600 border border-zinc-200 hover:bg-zinc-50"
              }`}
            >
              {fmt.split("/")[1].toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}