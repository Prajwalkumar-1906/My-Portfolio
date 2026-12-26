"use client";

import { useState } from "react";
import Image from "next/image";
import { BookOpen, ExternalLink, Code2 } from "lucide-react";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { Billboard } from "@/components/billboard/Billboard";
import { NetflixRow, RowCardItem } from "@/components/rows/NetflixRow";
import { Top10Row, Top10Item } from "@/components/rows/Top10Row";
import { ContinueWatchingRow } from "@/components/rows/ContinueWatchingRow";
import { SkillGlobe } from "@/components/3d/SkillGlobe";
import { DetailModal, ModalDetails } from "@/components/modals/DetailModal";
import { ValuesAndServiceBanner } from "@/components/browse/ValuesAndServiceBanner";
import { ContentAndSocialRow } from "@/components/browse/ContentAndSocialRow";
import { ImpactMetricsGrid } from "@/components/browse/ImpactMetricsGrid";

import { PROFILE } from "@/data/profile";
import { FEATURED_PROJECTS, OTHER_PROJECTS } from "@/data/projects";
import { PUBLICATIONS } from "@/data/education";
import { BLOG_POSTS } from "@/data/posts";
import { Github } from "@/components/ui/BrandIcons";
import { sound } from "@/lib/sound";

export default function BrowsePage() {
  const [selectedModalItem, setSelectedModalItem] = useState<ModalDetails | null>(null);

  const featuredProjectCards: RowCardItem[] = FEATURED_PROJECTS.map((p, idx) => ({
    id: p.id,
    title: p.title,
    subtitle: p.subtitle,
    category: p.category.toUpperCase(),
    badge: `Featured #${idx + 1}`,
    tags: p.technologies,
    githubUrl: p.githubUrl,
    onSelect: () => {
      setSelectedModalItem({
        id: p.id,
        title: p.title,
        subtitle: p.subtitle,
        category: p.category.toUpperCase(),
        description: p.description,
        problem: p.problem,
        approach: p.approach,
        results: p.results,
        whatILearned: p.whatILearned,
        technologies: p.technologies,
        keyFeatures: p.keyFeatures,
        metrics: p.metrics,
        githubUrl: p.githubUrl,
        architectureDiagram: p.architectureDiagram
      });
    }
  }));

  const topHighlights: Top10Item[] = [
    {
      rank: 1,
      title: "Project Intern @ ABB",
      category: "Internship",
      description:
        "Built a full-stack predictive maintenance dashboard (React, FastAPI, PostgreSQL) and Scikit-learn anomaly detection model integrated with the IntegrateP team (Sep–Dec 2026).",
      badge: "Sep–Dec 2026",
      image: "/assets/webp/ABB_Office.webp"
    },
    {
      rank: 2,
      title: "PlaceWise",
      category: "ML & Fairness",
      description:
        "XGBoost trained on 5,000 synthetic student records (0.87 ROC-AUC on 750-record held-out test set); 62% lower college-tier parity gap with Fairlearn (80.8% → 85.5% test accuracy).",
      badge: "Featured #1"
    },
    {
      rank: 3,
      title: "Chukta",
      category: "Full-Stack",
      description:
        "Debt-simplification engine (bitmask DP, greedy heap fallback) reducing transfers by 74–93% in simulated groups of 4–16 with integer-paise math and Socket.IO sync.",
      badge: "Featured #2"
    },
    {
      rank: 4,
      title: "PrepPilot",
      category: "Generative AI",
      description:
        "Mock interview platform with 4-dimension rubric LLM evaluation, 54-question bank, faster-whisper speech feedback, and adaptive analytics dashboards.",
      badge: "Featured #3"
    },
    {
      rank: 5,
      title: "Published Research Paper",
      category: "Publication",
      description:
        "Corresponding author on an explainable crop selection DSS paper published in IJSRET 3(12), 720–726, Dec 2026.",
      badge: "DOI Published"
    },
    {
      rank: 6,
      title: "10,000+ LinkedIn Followers",
      category: "Community",
      description: "Technical content marketing on LinkedIn; freelancer, speaker and mentor.",
      badge: "10,000+"
    },
    {
      rank: 7,
      title: "70+ LeetCode & Hackathon Top 5",
      category: "Problem Solving",
      description: "Top 5 finish in one of 2 hackathons attended; solved 70+ LeetCode problems.",
      badge: "70+ Solved"
    },
    {
      rank: 8,
      title: "Dream Den Club (CSE), RRCE",
      category: "Leadership",
      description:
        "Student Community Manager (May 2026 – Present): led planning and execution of 2 club events with 300+ participants.",
      badge: "300+ Participants",
      image: "/assets/webp/RRCE.webp"
    },
    {
      rank: 9,
      title: "Coding Club, RRCE",
      category: "Leadership",
      description:
        "Chief Advisor (Nov 2026 – Present): mentor core team members and advise on technical initiatives.",
      badge: "Chief Advisor"
    },
    {
      rank: 10,
      title: "GDG Bengaluru, AIXchange & OWOF",
      category: "Community",
      description:
        "Member of One World One Family Mission (non-profit) and GDG Bengaluru; volunteer at AIXchange Meetup Community.",
      badge: "Bengaluru"
    }
  ];

  const communityCards: RowCardItem[] = [
    {
      id: "dream-den-club",
      title: "Dream Den Club (CSE), RRCE",
      subtitle: "Student Community Manager • May 2026 – Present",
      category: "LEADERSHIP",
      image: "/assets/webp/RRCE.webp",
      badge: "300+ Participants",
      tags: ["2 Club Events", "Logistics", "Team Coordination"],
      onSelect: () => {
        setSelectedModalItem({
          id: "dream-den-club",
          title: "Dream Den Club (CSE), RRCE",
          subtitle: "Student Community Manager | May 2026 – Present",
          category: "LEADERSHIP",
          image: "/assets/webp/RRCE.webp",
          description:
            "Spearheaded planning and end-to-end execution of 2 club events with 300+ participants, covering logistics, team responsibilities and engagement."
        });
      }
    },
    {
      id: "coding-club",
      title: "Coding Club, RRCE",
      subtitle: "Chief Advisor • Nov 2026 – Present",
      category: "LEADERSHIP",
      image: "/assets/webp/RRCE.webp",
      badge: "Chief Advisor",
      tags: ["Mentorship", "Technical Initiatives"],
      onSelect: () => {
        setSelectedModalItem({
          id: "coding-club",
          title: "Coding Club, RRCE",
          subtitle: "Chief Advisor | Nov 2026 – Present",
          category: "LEADERSHIP",
          image: "/assets/webp/RRCE.webp",
          description:
            "Mentor core team members and advise on planning and execution of technical initiatives to build an active campus coding community."
        });
      }
    },
    {
      id: "owof-gdg",
      title: "One World One Family, GDG & AIXchange",
      subtitle: "Community Member & Volunteer",
      category: "COMMUNITY",
      image: "/assets/webp/Sathya_sai_grama.webp",
      badge: "Bengaluru",
      tags: ["One World One Family", "GDG Bengaluru", "AIXchange Meetup"],
      onSelect: () => {
        setSelectedModalItem({
          id: "owof-gdg",
          title: "Community & Volunteering",
          subtitle: "Bengaluru Tech & Non-profit Communities",
          category: "COMMUNITY",
          image: "/assets/webp/Sathya_sai_grama.webp",
          description:
            "Member of One World One Family Mission (non-profit) and GDG Bengaluru; volunteer at AIXchange Meetup Community; regular at tech conferences and workshops."
        });
      }
    }
  ];

  const blogCards: RowCardItem[] = BLOG_POSTS.map((post) => ({
    id: post.id,
    title: post.title,
    subtitle: `${post.date} &bull; ${post.readTime}`,
    category: post.category,
    badge: "Notes",
    onSelect: () => {
      setSelectedModalItem({
        id: post.id,
        title: post.title,
        subtitle: `${post.date} | ${post.readTime} | ${post.category}`,
        category: "ENGINEERING NOTES",
        description: post.content,
        keyFeatures: [post.snippet]
      });
    }
  }));

  return (
    <div className="min-h-screen bg-[#141414] text-white">
      <Navbar />

      <Billboard
        title="Explore The Show"
        subtitle={PROFILE.title}
        description={PROFILE.summary}
        badges={[
          "Graduating 2027",
          "Project Intern @ ABB (Sep–Dec 2026)",
          "CGPA: 7.8",
          "Published Researcher"
        ]}
        playText="Watch Journey"
        onPlayClick={() => {
          document.getElementById("journey-timeline")?.scrollIntoView({ behavior: "smooth" });
        }}
        onMoreInfoClick={() => {
          setSelectedModalItem({
            id: "browse-about",
            title: PROFILE.fullName,
            subtitle: PROFILE.title,
            category: "PROFILE",
            image: "/assets/webp/prajwal_hero.webp",
            description: PROFILE.summary,
            keyFeatures: [
              "Project Intern at ABB, Bengaluru (Sep 2026 – Dec 2026)",
              "Featured projects: PlaceWise, Chukta, and PrepPilot",
              "Co-authored peer-reviewed paper (Dec 2026) with DOI",
              "10,000+ LinkedIn followers; 70+ LeetCode problems solved"
            ]
          });
        }}
      />

      <ContinueWatchingRow
        onMoreInfo={() => {
          const preppilot = FEATURED_PROJECTS[2];
          setSelectedModalItem({
            id: preppilot.id,
            title: preppilot.title,
            subtitle: preppilot.subtitle,
            category: "FEATURED PROJECT",
            description: preppilot.description,
            problem: preppilot.problem,
            approach: preppilot.approach,
            results: preppilot.results,
            whatILearned: preppilot.whatILearned,
            technologies: preppilot.technologies,
            keyFeatures: preppilot.keyFeatures,
            metrics: preppilot.metrics,
            architectureDiagram: preppilot.architectureDiagram
          });
        }}
      />

      <NetflixRow
        title="Featured Projects"
        subtitle="PlaceWise, Chukta, and PrepPilot"
        items={featuredProjectCards}
        aspectRatio="backdrop"
      />

      {/* Smaller Other Projects List */}
      <section className="px-4 sm:px-6 lg:px-12 pb-8 max-w-7xl mx-auto">
        <h3 className="font-bebas text-2xl text-zinc-200 tracking-wide mb-3 flex items-center gap-2">
          <Code2 className="w-5 h-5 text-zinc-400" />
          <span>Other Projects</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {OTHER_PROJECTS.map((p) => (
            <div
              key={p.id}
              className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between gap-2"
            >
              <button
                onClick={() => {
                  sound.playSelect();
                  setSelectedModalItem({
                    id: p.id,
                    title: p.title,
                    subtitle: p.subtitle,
                    category: p.category.toUpperCase(),
                    description: p.description,
                    technologies: p.technologies,
                    keyFeatures: p.keyFeatures,
                    githubUrl: p.githubUrl
                  });
                }}
                className="text-left min-w-0 flex-1"
              >
                <div className="text-xs font-semibold text-white truncate">{p.title}</div>
                <div className="text-[11px] text-zinc-400 truncate">{p.subtitle}</div>
              </button>
              {p.githubUrl && (
                <a
                  href={p.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-400 hover:text-white flex-shrink-0"
                  aria-label={`${p.title} GitHub`}
                >
                  <Github className="w-4 h-4" />
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Publication */}
      <section className="px-4 sm:px-6 lg:px-12 py-8 max-w-7xl mx-auto">
        <h2 className="font-bebas text-3xl sm:text-4xl text-white tracking-wide mb-4">
          Publication
        </h2>
        {PUBLICATIONS.map((pub) => (
          <article key={pub.id} className="p-6 rounded-2xl bg-[#181818] border border-white/10 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-[#E50914] font-mono">
                <BookOpen className="w-4 h-4" />
                <span>{pub.journal}, {pub.volumeIssuePages}, {pub.date}</span>
              </div>
              <a
                href={pub.doiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E50914] hover:text-white transition-colors"
              >
                <span>{pub.doiUrl}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <h3 className="text-base sm:text-xl font-semibold text-white">{pub.title}</h3>
            <p className="text-xs text-zinc-400">{pub.authors}</p>
          </article>
        ))}
      </section>

      <Top10Row
        title="Top 10 Highlights"
        subtitle="Key milestones from the Dec 2026 resume"
        items={topHighlights}
      />

      <ImpactMetricsGrid />

      {/* Journey Timeline */}
      <section id="journey-timeline" className="px-4 sm:px-6 lg:px-12 py-16 max-w-7xl mx-auto">
        <div className="mb-8">
          <span className="text-xs font-mono font-bold text-[#E50914] uppercase tracking-widest">
            Education &amp; Experience
          </span>
          <h2 className="font-bebas text-4xl sm:text-5xl text-white tracking-wide mt-1">
            My Journey
          </h2>
        </div>

        <div className="relative border-l-2 border-[#E50914]/40 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-12">
          <div className="relative group">
            <span className="absolute -left-[35px] sm:-left-[51px] top-1.5 w-5 h-5 rounded-full bg-[#E50914] border-4 border-[#141414]" />
            <div className="p-6 rounded-2xl bg-[#181818] border border-white/10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-8">
                <span className="text-xs font-mono text-red-500 font-bold uppercase">
                  2021 &bull; Class 10, CBSE &bull; 81%
                </span>
                <h3 className="font-bebas text-2xl sm:text-3xl text-white tracking-wide mt-1">
                  Sri Sathya Sai Loka Seva Vidya Kendra
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300 mt-2">
                  Completed Class 10 (CBSE) with 81%.
                </p>
              </div>
              <div className="md:col-span-4 relative h-40 rounded-xl overflow-hidden border border-white/10">
                <Image
                  src="/assets/webp/Sathya_sai_grama.webp"
                  alt="Sri Sathya Sai Loka Seva Vidya Kendra"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="relative group">
            <span className="absolute -left-[35px] sm:-left-[51px] top-1.5 w-5 h-5 rounded-full bg-[#E50914] border-4 border-[#141414]" />
            <div className="p-6 rounded-2xl bg-[#181818] border border-white/10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-8">
                <span className="text-xs font-mono text-red-500 font-bold uppercase">
                  2021 – 2023 &bull; PUC, Karnataka State Board &bull; 82%
                </span>
                <h3 className="font-bebas text-2xl sm:text-3xl text-white tracking-wide mt-1">
                  Tungal PU Science College
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300 mt-2">
                  Completed Pre-University Course (PUC), Karnataka State Board with 82%.
                </p>
              </div>
              <div className="md:col-span-4 relative h-40 rounded-xl overflow-hidden border border-white/10">
                <Image
                  src="/assets/webp/Tungal.webp"
                  alt="Tungal PU Science College"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="relative group">
            <span className="absolute -left-[35px] sm:-left-[51px] top-1.5 w-5 h-5 rounded-full bg-[#E50914] border-4 border-[#141414]" />
            <div className="p-6 rounded-2xl bg-[#181818] border border-white/10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-8">
                <span className="text-xs font-mono text-red-500 font-bold uppercase">
                  2023 – 2027 &bull; CGPA: 7.8
                </span>
                <h3 className="font-bebas text-2xl sm:text-3xl text-white tracking-wide mt-1">
                  Rajarajeswari College of Engineering, Bengaluru
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300 mt-2">
                  B.E. in Computer Science &amp; Engineering (CGPA: 7.8). Student Community Manager at Dream Den Club (CSE) and Chief Advisor at Coding Club, RRCE.
                </p>
              </div>
              <div className="md:col-span-4 relative h-40 rounded-xl overflow-hidden border border-white/10">
                <Image
                  src="/assets/webp/RRCE.webp"
                  alt="Rajarajeswari College of Engineering, Bengaluru"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="relative group">
            <span className="absolute -left-[35px] sm:-left-[51px] top-1.5 w-5 h-5 rounded-full bg-[#E50914] border-4 border-[#141414]" />
            <div className="p-6 rounded-2xl bg-gradient-to-br from-[#1c1c1c] via-[#141414] to-[#201010] border border-[#E50914]/40 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-8">
                <span className="text-xs font-mono text-emerald-400 font-bold uppercase">
                  Sep 2026 – Dec 2026
                </span>
                <h3 className="font-bebas text-2xl sm:text-3xl text-white tracking-wide mt-1">
                  Project Intern @ ABB, Bengaluru
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300 mt-2">
                  Developed a full-stack predictive maintenance dashboard (React, FastAPI, PostgreSQL), built a Python/Scikit-learn anomaly detection model, and collaborated with the IntegrateP team through REST APIs using Git and Agile sprints.
                </p>
              </div>
              <div className="md:col-span-4 relative h-40 rounded-xl overflow-hidden border border-white/10">
                <Image
                  src="/assets/webp/ABB_Office.webp"
                  alt="ABB Bengaluru Office"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-12 py-12 max-w-7xl mx-auto">
        <h2 className="font-bebas text-3xl sm:text-4xl text-white tracking-wide mb-2">
          Skills Universe (3D Orbit)
        </h2>
        <p className="text-xs sm:text-sm text-zinc-400 mb-6">
          Drag and spin to explore core languages, frameworks, AI/ML, and tooling.
        </p>
        <SkillGlobe />
      </section>

      <ValuesAndServiceBanner />

      <NetflixRow
        title="Leadership & Community"
        subtitle="Dream Den Club (CSE), Coding Club RRCE, One World One Family Mission, GDG Bengaluru & AIXchange"
        items={communityCards}
        aspectRatio="backdrop"
      />

      <ContentAndSocialRow />

      <NetflixRow
        title="Engineering Notes"
        subtitle="Notes from PlaceWise, Chukta, and PrepPilot"
        items={blogCards}
        aspectRatio="backdrop"
      />

      <Footer />

      <DetailModal
        item={selectedModalItem}
        onClose={() => setSelectedModalItem(null)}
      />
    </div>
  );
}
