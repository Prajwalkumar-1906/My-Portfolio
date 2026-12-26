"use client";

import Image from "next/image";
import { Download, CheckCircle2, ExternalLink } from "lucide-react";
import { sound } from "@/lib/sound";
import {
  PROFILE,
  RESUME_FILE_NAME,
  RESUME_LAST_UPDATED,
  RESUME_PDF_PATH,
  SITE_URL
} from "@/data/profile";

export function DualResumeSection() {
  const resumeAbsoluteUrl = `${SITE_URL}${RESUME_PDF_PATH}`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(
    resumeAbsoluteUrl
  )}&color=E50914&bgcolor=181818&margin=1`;

  const highlights = [
    "Project Intern, ABB Bengaluru (Sep 2026 – Dec 2026)",
    "PlaceWise, Chukta, and PrepPilot (full-stack, ML & GenAI)",
    "Published peer-reviewed paper (Dec 2026) with DOI",
    "Python, TypeScript, React, Next.js, FastAPI, PostgreSQL, Docker"
  ];

  return (
    <section className="px-4 sm:px-6 lg:px-12 py-10 max-w-7xl mx-auto">
      <div className="mb-6">
        <span className="text-xs font-mono font-bold text-[#E50914] uppercase tracking-widest">
          Latest Resume
        </span>
        <h2 className="font-bebas text-3xl sm:text-4xl text-white tracking-wide mt-1">
          RESUME &amp; QR ACCESS
        </h2>
        <p className="text-xs sm:text-sm text-zinc-400">
          One up-to-date resume covering software engineering, AI/ML, research publication, and leadership.
        </p>
      </div>

      <div className="p-6 sm:p-8 rounded-2xl bg-[#181818] border border-white/10 hover:border-white/20 transition-all shadow-2xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="flex-1 min-w-0">
            <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-white/10 text-zinc-300">
              {PROFILE.title}
            </span>
            <h3 className="font-bebas text-3xl sm:text-4xl text-white tracking-wide mt-2">
              {PROFILE.fullName} — Resume (PDF)
            </h3>
            <div className="text-xs text-zinc-400 mt-1 flex flex-wrap items-center gap-2">
              <span>
                Last Updated:{" "}
                <strong className="text-zinc-200">{RESUME_LAST_UPDATED}</strong>
              </span>
              <span>•</span>
              <span className="text-zinc-300">1-Page PDF</span>
              <span>•</span>
              <span className="text-zinc-400 font-mono text-[11px]">{RESUME_FILE_NAME}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-5 pt-4 border-t border-white/5">
              {highlights.map((h) => (
                <div key={h} className="flex items-start gap-2 text-xs text-zinc-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#E50914] mt-0.5 flex-shrink-0" />
                  <span>{h}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={RESUME_PDF_PATH}
                download={RESUME_FILE_NAME}
                onClick={() => sound.playSelect()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#E50914] hover:bg-[#b20710] text-white font-bebas text-lg tracking-wider uppercase transition-colors shadow-lg"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume (PDF)</span>
              </a>

              <a
                href={RESUME_PDF_PATH}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playSelect()}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-semibold text-zinc-200 hover:text-white transition-colors"
                title="Preview Resume PDF in New Tab"
              >
                <span>Open PDF</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* QR Code Container */}
          <div className="flex-shrink-0 self-start md:self-center p-2.5 rounded-xl bg-[#141414] border border-white/15 text-center">
            <Image
              src={qrUrl}
              alt="QR Code to download Prajwalkumar Madiwal's Resume PDF"
              width={112}
              height={112}
              unoptimized
              className="w-28 h-28 rounded block"
            />
            <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-tight mt-1.5 block">
              Scan for Resume PDF
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
