"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Volume2, VolumeX, ArrowRight, Mail, Sparkles, Download } from "lucide-react";
import { BrandIcons } from "@/components/ui/BrandIcons";
import { sound } from "@/lib/sound";
import { PROFILE, RESUME_FILE_NAME, RESUME_PDF_PATH } from "@/data/profile";
import { CinematicGateBackground } from "./CinematicGateBackground";
import { CinematicLogo } from "@/components/ui/CinematicLogo";

interface WelcomeGateProps {
  onEnter: (soundEnabled: boolean) => void;
  onSkipToRecruiter: () => void;
}

const ROLES = [
  "Software Engineer | AI/ML Engineer",
  "Final-year CSE Student (2027)",
  "Project Intern @ ABB (Sep–Dec 2026)"
];

export function WelcomeGate({ onEnter, onSkipToRecruiter }: WelcomeGateProps) {
  const [greeting, setGreeting] = useState<string>("Welcome,");
  const [roleIndex, setRoleIndex] = useState(0);
  const [soundActive, setSoundActive] = useState(true);
  const [assetsLoaded, setAssetsLoaded] = useState(false);
  const [progress, setProgress] = useState(15);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-300, 300], [6, -6]);
  const rotateY = useTransform(mouseX, [-300, 300], [-6, 6]);

  const enterBtnRef = useRef<HTMLButtonElement | null>(null);

  const handleEnter = useCallback(() => {
    localStorage.setItem("pkm_visited_before", "true");
    sound.setEnabled(soundActive);
    sound.playTudumChord(true);
    onEnter(soundActive);
  }, [soundActive, onEnter]);

  useEffect(() => {
    const visited = localStorage.getItem("pkm_visited_before");
    if (visited === "true") {
      setGreeting("Welcome back,");
    } else {
      const hour = new Date().getHours();
      if (hour >= 4 && hour < 12) {
        setGreeting("Good morning,");
      } else if (hour >= 12 && hour < 17) {
        setGreeting("Good afternoon,");
      } else {
        setGreeting("Good evening,");
      }
    }

    const roleTimer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2800);

    let progressVal = 15;
    const progressInterval = setInterval(() => {
      progressVal = Math.min(progressVal + Math.floor(Math.random() * 25 + 15), 95);
      setProgress(progressVal);
    }, 200);

    const assetUrls = [
      "/assets/webp/prajwal_cutout.webp",
      "/assets/webp/prajwal_hero.webp",
      "/assets/webp/avatar_recruiter.webp",
      "/assets/webp/avatar_browse.webp",
      "/assets/webp/avatar_sessions.webp",
      "/assets/webp/avatar_networker.webp"
    ];

    let loadedCount = 0;
    const finishLoading = () => {
      clearInterval(progressInterval);
      setProgress(100);
      setAssetsLoaded(true);
    };

    const preloadImage = (src: string) => {
      const img = new window.Image();
      img.src = src;
      img.onload = () => {
        loadedCount++;
        if (loadedCount >= assetUrls.length) finishLoading();
      };
      img.onerror = () => {
        loadedCount++;
        if (loadedCount >= assetUrls.length) finishLoading();
      };
    };

    assetUrls.forEach(preloadImage);
    const maxTimeout = setTimeout(finishLoading, 2500);

    return () => {
      clearInterval(roleTimer);
      clearInterval(progressInterval);
      clearTimeout(maxTimeout);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.key === "Enter" || e.key === " ") && assetsLoaded) {
        if (e.key === " ") e.preventDefault();
        handleEnter();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [assetsLoaded, handleEnter]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - (rect.left + rect.width / 2));
    mouseY.set(e.clientY - (rect.top + rect.height / 2));
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const toggleSound = () => {
    const next = !soundActive;
    setSoundActive(next);
    sound.setEnabled(next);
    if (next) sound.playTudumChord(true);
  };

  const trackOutbound = (platform: string) => {
    if (typeof window !== "undefined" && (window as unknown as { plausible?: (event: string, opts?: object) => void }).plausible) {
      (window as unknown as { plausible: (event: string, opts?: object) => void }).plausible("Outbound Social Click", { props: { platform } });
    }
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen w-full bg-[#0a0a0a] text-white flex flex-col justify-between items-center px-4 py-6 sm:py-8 overflow-hidden select-none"
    >
      <CinematicGateBackground />

      <div className="fixed top-0 inset-x-0 h-1 bg-zinc-900 z-50">
        <motion.div
          className="h-full bg-gradient-to-r from-[#B20710] via-[#E50914] to-rose-400"
          style={{ width: `${progress}%` }}
          transition={{ ease: "easeOut", duration: 0.3 }}
        />
      </div>

      <header className="relative z-20 w-full max-w-6xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <CinematicLogo size="sm" clickable={false} />
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-semibold tracking-wide">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
            Graduating 2027
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleSound}
            aria-label={soundActive ? "Mute interactive audio" : "Enable interactive audio"}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-zinc-300 hover:text-white backdrop-blur-md transition-all"
          >
            {soundActive ? (
              <>
                <Volume2 className="w-4 h-4 text-[#E50914]" />
                <span className="hidden sm:inline">Sound ON</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-zinc-400" />
                <span className="hidden sm:inline">Sound OFF</span>
              </>
            )}
          </button>

          <button
            onClick={onSkipToRecruiter}
            className="text-xs font-medium text-zinc-400 hover:text-white tracking-wide transition-colors py-1.5 px-2 underline-offset-4 hover:underline"
          >
            Skip to Recruiter
          </button>
        </div>
      </header>

      <main className="relative z-20 flex flex-col items-center justify-center text-center my-auto max-w-3xl w-full py-2 sm:py-4">
        <motion.div
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="relative mb-4 sm:mb-6 cursor-pointer"
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.3 }}
        >
          <div className="absolute inset-0 -inset-x-8 rounded-full bg-[#E50914]/25 blur-3xl pointer-events-none animate-pulse" />
          <div className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 rounded-full p-1 bg-gradient-to-b from-[#E50914] via-[#831010] to-zinc-900 shadow-[0_0_50px_rgba(229,9,20,0.4)]">
            <div className="w-full h-full rounded-full overflow-hidden relative bg-zinc-950">
              <Image
                src="/assets/webp/gate_portrait.webp"
                alt="Prajwalkumar Madiwal - Software Engineer | AI/ML Engineer"
                fill
                priority
                sizes="(max-width: 640px) 128px, (max-width: 768px) 160px, 176px"
                className="object-cover object-center"
              />
            </div>
            <div className="absolute bottom-1 right-1 p-1.5 rounded-full bg-black/80 border border-white/20 shadow-lg">
              <Sparkles className="w-3.5 h-3.5 text-[#FF6A00]" />
            </div>
          </div>
        </motion.div>

        <div className="text-zinc-400 text-xs sm:text-sm font-medium tracking-widest uppercase mb-1 flex items-center justify-center gap-2">
          <span>{greeting}</span>
          <span className="text-zinc-600">•</span>
          <span>Welcome to the Experience</span>
        </div>

        <h1 className="font-bebas text-5xl sm:text-7xl md:text-8xl tracking-wider text-zinc-100 leading-none mb-2 drop-shadow-lg">
          PRAJWALKUMAR MADIWAL
        </h1>

        <p className="text-sm sm:text-lg md:text-xl font-medium tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-zinc-200 via-rose-200 to-zinc-400 h-7 sm:h-8 flex items-center justify-center mb-4">
          <motion.span
            key={roleIndex}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            {ROLES[roleIndex]}
          </motion.span>
        </p>

        <p className="text-xs sm:text-sm text-zinc-300 max-w-2xl mx-auto mb-6 leading-relaxed font-normal">
          {PROFILE.summary}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
          <button
            ref={enterBtnRef}
            disabled={!assetsLoaded}
            onClick={handleEnter}
            tabIndex={0}
            className={`group relative flex items-center justify-center gap-3 w-full sm:w-56 px-8 py-3.5 rounded-md font-bebas text-2xl tracking-widest uppercase transition-all duration-300 shadow-2xl focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#0a0a0a] ${
              assetsLoaded
                ? "bg-[#E50914] hover:bg-[#b20710] text-white shadow-[0_0_35px_rgba(229,9,20,0.65)] hover:shadow-[0_0_50px_rgba(229,9,20,0.9)] hover:scale-105 active:scale-95 cursor-pointer"
                : "bg-zinc-800 text-zinc-500 cursor-wait border border-zinc-700"
            }`}
          >
            {assetsLoaded ? (
              <>
                <span>ENTER</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
              </>
            ) : (
              <span className="text-base tracking-wider font-inter font-medium text-zinc-400">
                Loading Assets... {progress}%
              </span>
            )}
          </button>

          <a
            href={RESUME_PDF_PATH}
            download={RESUME_FILE_NAME}
            onClick={() => sound.playSelect()}
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-3.5 rounded-md bg-white/10 hover:bg-white/20 border border-white/15 text-sm font-semibold text-white transition-colors"
          >
            <Download className="w-4 h-4 text-[#E50914]" />
            <span>Resume (PDF)</span>
          </a>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs text-zinc-300">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackOutbound("GitHub")}
            className="hover:text-white underline underline-offset-4 transition-colors"
          >
            GitHub
          </a>
          <span className="text-zinc-600">•</span>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackOutbound("LinkedIn")}
            className="hover:text-white underline underline-offset-4 transition-colors"
          >
            LinkedIn
          </a>
          <span className="text-zinc-600 hidden sm:inline">•</span>
          <span className="text-[11px] text-zinc-400 hidden sm:inline">
            Press <kbd className="px-1.5 py-0.5 rounded bg-zinc-800 border border-zinc-700 font-mono text-zinc-300">Enter</kbd> or <kbd className="px-1.5 py-0.5 rounded bg-zinc-800 border border-zinc-700 font-mono text-zinc-300">Space</kbd> to launch
          </span>
        </div>
      </main>

      <footer className="relative z-20 w-full max-w-6xl pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/5 text-xs text-zinc-500">
        <div className="flex items-center gap-1.5">
          <span>&copy; 2026 Prajwalkumar Madiwal.</span>
          <span className="hidden md:inline">• Bengaluru, India</span>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackOutbound("LinkedIn")}
            aria-label="LinkedIn Profile (10,000+ Followers)"
            className="p-2 rounded-full bg-white/5 hover:bg-[#0077b5]/20 hover:text-[#0077b5] border border-white/5 hover:border-[#0077b5]/40 text-zinc-400 transition-all hover:scale-110"
          >
            <BrandIcons.Linkedin className="w-4 h-4" />
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackOutbound("GitHub")}
            aria-label="GitHub Profile"
            className="p-2 rounded-full bg-white/5 hover:bg-white/20 hover:text-white border border-white/5 hover:border-white/30 text-zinc-400 transition-all hover:scale-110"
          >
            <BrandIcons.Github className="w-4 h-4" />
          </a>
          <a
            href={PROFILE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackOutbound("Instagram")}
            aria-label="Instagram Profile (@foreverprajwalkumar)"
            className="p-2 rounded-full bg-white/5 hover:bg-pink-500/20 hover:text-pink-400 border border-white/5 hover:border-pink-500/40 text-zinc-400 transition-all hover:scale-110"
          >
            <BrandIcons.Instagram className="w-4 h-4" />
          </a>
          <a
            href={PROFILE.twitter}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackOutbound("X Twitter")}
            aria-label="X Twitter Profile (@prajwalkumar_19)"
            className="p-2 rounded-full bg-white/5 hover:bg-zinc-200/20 hover:text-zinc-200 border border-white/5 hover:border-zinc-400/40 text-zinc-400 transition-all hover:scale-110"
          >
            <BrandIcons.XIcon className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            onClick={() => trackOutbound("Email")}
            aria-label="Send direct email to Prajwalkumar"
            className="p-2 rounded-full bg-white/5 hover:bg-[#E50914]/20 hover:text-[#E50914] border border-white/5 hover:border-[#E50914]/40 text-zinc-400 transition-all hover:scale-110"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </footer>
    </div>
  );
}
