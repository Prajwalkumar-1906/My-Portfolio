"use client";

import { Play, Sparkles } from "lucide-react";
import { sound } from "@/lib/sound";

interface ContinueWatchingProps {
  onMoreInfo?: () => void;
}

export function ContinueWatchingRow({ onMoreInfo }: ContinueWatchingProps) {
  return (
    <div className="py-6 sm:py-8 px-4 sm:px-6 lg:px-12 select-none">
      <div className="mb-4">
        <h2 className="font-bebas text-2xl sm:text-3xl lg:text-4xl tracking-wide text-white flex items-center gap-2">
          <span>Spotlight Build</span>
          <span className="text-xs font-mono font-normal text-red-500 uppercase px-2 py-0.5 rounded bg-red-950/50 border border-red-800/40">
            Featured
          </span>
        </h2>
        <p className="text-xs text-zinc-400">
          Combining speech transcription and rubric-based LLM evaluation.
        </p>
      </div>

      <div
        onClick={() => {
          sound.playSelect();
          onMoreInfo?.();
        }}
        onMouseEnter={() => sound.playHover()}
        className="relative max-w-xl rounded-2xl overflow-hidden bg-[#181818] border border-white/10 hover:border-red-600/70 p-5 sm:p-6 group cursor-pointer transition-all duration-300 hover:shadow-[0_15px_30px_rgba(229,9,20,0.25)] hover:scale-[1.02]"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#E50914]/15 rounded-full blur-2xl pointer-events-none" />

        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-[#E50914] text-white text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                PrepPilot
              </span>
              <span className="text-xs text-zinc-400 font-mono">
                54-Question Bank &bull; 4 Dimensions
              </span>
            </div>

            <h3 className="font-bebas text-2xl sm:text-3xl text-white tracking-wide mt-2 group-hover:text-red-400 transition-colors">
              PrepPilot: AI Interview Coach with Speech Feedback
            </h3>

            <p className="text-xs sm:text-sm text-zinc-300 mt-1.5 leading-relaxed">
              Mock interview platform with rubric-based LLM evaluation across four dimensions, faster-whisper transcription reporting speaking pace and filler-word usage, and adaptive analytics dashboards.
            </p>
          </div>

          <div className="flex-none p-3.5 rounded-full bg-white/10 group-hover:bg-[#E50914] text-white transition-colors self-center shadow-lg">
            <Play className="w-5 h-5 fill-current" />
          </div>
        </div>
      </div>
    </div>
  );
}
