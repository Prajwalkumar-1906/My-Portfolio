"use client";

import Image from "next/image";
import { Download, Copy, Check, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { sound } from "@/lib/sound";
import { SERVICES } from "@/data/services";
import { RESUME_FILE_NAME, RESUME_PDF_PATH } from "@/data/profile";

export function MediaKitSection() {
  const [copiedBio, setCopiedBio] = useState<string | null>(null);

  const shortBio =
    "Prajwalkumar Madiwal is a final-year Computer Science Engineering student (2027) at Rajarajeswari College of Engineering, Bengaluru, with a Project Intern stint at ABB (Sep–Dec 2026). A technical content creator on LinkedIn (10,000+ followers), freelancer, speaker, and mentor, he speaks on software engineering, AI/ML, Generative AI, and building student tech communities.";

  const longBio =
    "Prajwalkumar Madiwal is a final-year Computer Science Engineering student (2027) at Rajarajeswari College of Engineering, Bengaluru (CGPA: 7.8) and former Project Intern at ABB (Sep 2026 – Dec 2026). He has built end-to-end applications using Python, TypeScript, React, FastAPI and PostgreSQL — including PlaceWise, Chukta, and PrepPilot — and co-authored a published research paper on explainable decision support (Dec 2026). Alongside engineering, he serves as Student Community Manager at Dream Den Club (CSE), RRCE (2 club events with 300+ participants) and Chief Advisor at Coding Club, RRCE. He is a member of One World One Family Mission (non-profit) and GDG Bengaluru, a volunteer at AIXchange Meetup Community, and shares technical content on LinkedIn with 10,000+ followers.";

  const handleCopy = (text: string, label: string) => {
    sound.playSelect();
    navigator.clipboard.writeText(text);
    setCopiedBio(label);
    setTimeout(() => setCopiedBio(null), 2500);
  };

  const talkFormats = [
    {
      format: "Keynote Talk",
      duration: "30 - 45 Mins",
      description:
        "Stage session sharing practical perspectives on AI/ML, software engineering, and community leadership."
    },
    {
      format: "Technical Workshop",
      duration: "2 - 3 Hours",
      description:
        "Hands-on lab covering LLM APIs, RAG, or full-stack workflows using Python, TypeScript, React, and FastAPI."
    },
    {
      format: "Panel / Fireside",
      duration: "45 - 60 Mins",
      description:
        "Discussion on building real projects, hackathons, research publishing, and campus communities."
    },
    {
      format: "Mock Interview Clinic",
      duration: "1.5 - 2 Hours",
      description:
        "Interactive practice covering project walkthroughs, communication clarity, and feedback."
    }
  ];

  return (
    <section className="px-4 sm:px-6 lg:px-12 py-12 max-w-7xl mx-auto">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-mono font-bold text-[#FF6A00] uppercase tracking-widest">
            Event Organizers
          </span>
          <h2 className="font-bebas text-3xl sm:text-4xl text-white tracking-wide mt-1">
            SPEAKER BIOS &amp; MEDIA ASSETS
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Copy verified speaker bios, download portraits, or grab the latest Dec 2026 resume.
          </p>
        </div>

        <a
          href={RESUME_PDF_PATH}
          download={RESUME_FILE_NAME}
          onClick={() => sound.playSelect()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FF6A00] hover:bg-[#e05e00] text-black font-bebas text-lg tracking-wider uppercase transition-colors shadow-lg"
        >
          <Download className="w-4 h-4" />
          <span>Download Resume (PDF)</span>
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          <div className="p-6 rounded-2xl bg-[#181818] border border-white/10">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold text-[#FF6A00] uppercase tracking-wider">
                Short Bio
              </span>
              <button
                onClick={() => handleCopy(shortBio, "short")}
                className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors"
              >
                {copiedBio === "short" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedBio === "short" ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{shortBio}</p>
          </div>

          <div className="p-6 rounded-2xl bg-[#181818] border border-white/10">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold text-[#FF6A00] uppercase tracking-wider">
                Full Bio
              </span>
              <button
                onClick={() => handleCopy(longBio, "long")}
                className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors"
              >
                {copiedBio === "long" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedBio === "long" ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{longBio}</p>
          </div>

          <div className="p-6 rounded-2xl bg-[#181818] border border-white/10">
            <h3 className="font-bebas text-2xl text-white tracking-wide mb-4">
              Available Talk Formats
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {talkFormats.map((tf) => (
                <div key={tf.format} className="p-3.5 rounded-xl bg-white/5 border border-white/5">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-xs text-white">{tf.format}</span>
                    <span className="text-[10px] font-mono text-[#FF6A00]">{tf.duration}</span>
                  </div>
                  <p className="text-[11px] text-zinc-400 mt-1 leading-snug">{tf.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-2xl bg-[#181818] border border-white/10">
            <h3 className="font-bebas text-2xl text-white tracking-wide mb-3">
              Speaker Headshots
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="relative h-44 rounded-xl overflow-hidden border border-white/10 group">
                <Image
                  src="/assets/webp/prajwal_hero.webp"
                  alt="Prajwalkumar Madiwal Stage Headshot"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform"
                />
                <a
                  href="/assets/webp/prajwal_hero.webp"
                  target="_blank"
                  download="Prajwal_Stage_Headshot.webp"
                  className="absolute bottom-2 right-2 p-1.5 rounded-md bg-black/70 text-white text-[10px] font-semibold flex items-center gap-1 hover:bg-[#FF6A00] transition-colors"
                >
                  <Download className="w-3 h-3" />
                  <span>Stage</span>
                </a>
              </div>

              <div className="relative h-44 rounded-xl overflow-hidden border border-white/10 group">
                <Image
                  src="/assets/webp/avatar_recruiter.webp"
                  alt="Prajwalkumar Madiwal Portrait Headshot"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform"
                />
                <a
                  href="/assets/webp/avatar_recruiter.webp"
                  target="_blank"
                  download="Prajwal_Portrait_Headshot.webp"
                  className="absolute bottom-2 right-2 p-1.5 rounded-md bg-black/70 text-white text-[10px] font-semibold flex items-center gap-1 hover:bg-[#FF6A00] transition-colors"
                >
                  <Download className="w-3 h-3" />
                  <span>Portrait</span>
                </a>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#181818] border border-white/10">
            <h3 className="font-bebas text-2xl text-white tracking-wide mb-3">
              Catalog Topics
            </h3>
            <div className="space-y-2">
              {SERVICES.map((serv) => (
                <div key={serv.id} className="flex items-start gap-2 text-xs text-zinc-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#FF6A00] mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-semibold text-white">{serv.title}</span>
                    <span className="text-zinc-500 font-mono text-[10px] ml-1.5">({serv.duration})</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
