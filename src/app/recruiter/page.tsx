"use client";

import { useState, Suspense } from "react";
import {
  Download,
  Award,
  Copy,
  Check,
  Calendar,
  BookOpen,
  ExternalLink,
  Code2,
  Users
} from "lucide-react";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { Billboard } from "@/components/billboard/Billboard";
import { NetflixRow, RowCardItem } from "@/components/rows/NetflixRow";
import { SkillGlobe } from "@/components/3d/SkillGlobe";
import { DetailModal, ModalDetails } from "@/components/modals/DetailModal";
import { SkimModeModal } from "@/components/modals/SkimModeModal";
import { ContactForm } from "@/components/forms/ContactForm";
import { JobFitAnalyzer } from "@/components/recruiter/JobFitAnalyzer";
import { DualResumeSection } from "@/components/recruiter/DualResumeSection";
import { BrandIcons, Github } from "@/components/ui/BrandIcons";

import {
  PROFILE,
  RESUME_FILE_NAME,
  RESUME_LAST_UPDATED,
  RESUME_PDF_PATH
} from "@/data/profile";
import { EXPERIENCES, LEADERSHIP } from "@/data/experience";
import { FEATURED_PROJECTS, OTHER_PROJECTS, ProjectItem } from "@/data/projects";
import { SKILL_CATEGORIES } from "@/data/skills";
import {
  EDUCATION,
  CERTIFICATIONS,
  ACHIEVEMENTS,
  PUBLICATIONS
} from "@/data/education";
import { sound } from "@/lib/sound";

function RecruiterContent() {
  const [selectedModalItem, setSelectedModalItem] = useState<ModalDetails | null>(null);
  const [isSkimModeOpen, setIsSkimModeOpen] = useState(false);
  const [selectedSkillFilter, setSelectedSkillFilter] = useState<string | null>(null);
  const [prefilledContactMessage, setPrefilledContactMessage] = useState("");
  const [copiedPitch, setCopiedPitch] = useState(false);

  const openProjectModal = (p: ProjectItem) => {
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
      liveUrl: p.liveUrl,
      architectureDiagram: p.architectureDiagram
    });
  };

  const filteredFeatured = selectedSkillFilter
    ? FEATURED_PROJECTS.filter((p) =>
        p.technologies.some((t) =>
          t.toLowerCase().includes(selectedSkillFilter.toLowerCase())
        )
      )
    : FEATURED_PROJECTS;

  const experienceRowCards: RowCardItem[] = EXPERIENCES.map((exp) => ({
    id: exp.id,
    title: `${exp.role} &bull; ${exp.company}`,
    subtitle: `${exp.period} &bull; ${exp.location}`,
    category: exp.type,
    image: exp.image,
    badge: exp.period,
    tags: exp.badges,
    externalUrl: exp.website,
    onSelect: () => {
      setSelectedModalItem({
        id: exp.id,
        title: `${exp.role} @ ${exp.company}`,
        subtitle: `${exp.period} | ${exp.location}`,
        category: "EXPERIENCE",
        image: exp.image,
        description: exp.description.join(" "),
        keyFeatures: exp.description,
        externalUrl: exp.website,
        metrics: exp.badges
      });
    }
  }));

  const educationRowCards: RowCardItem[] = EDUCATION.map((edu) => ({
    id: edu.id,
    title: edu.institution,
    subtitle: `${edu.degree} &bull; ${edu.period}`,
    category: edu.badge,
    image: edu.image,
    externalUrl: edu.website,
    tags: edu.coursework ? edu.coursework.slice(0, 3) : undefined,
    onSelect: () => {
      setSelectedModalItem({
        id: edu.id,
        title: edu.institution,
        subtitle: `${edu.degree} (${edu.period}) &bull; ${edu.grade}`,
        category: "EDUCATION",
        image: edu.image,
        description: edu.coursework
          ? `${edu.degree} in ${edu.field}. Relevant coursework: ${edu.coursework.join(", ")}.`
          : `${edu.degree} (${edu.grade}).`,
        keyFeatures: edu.coursework || [edu.grade, edu.period],
        externalUrl: edu.website
      });
    }
  }));

  const handleShortlistPrefill = () => {
    if (typeof window !== "undefined") {
      const list = JSON.parse(localStorage.getItem("pkm_my_list") || "[]");
      const listNames = list.join(", ");
      setPrefilledContactMessage(
        `Hi Prajwal, I'm reaching out from your Recruiter page regarding a Software Engineer / AI/ML Engineer opportunity.${
          listNames ? ` [Saved items: ${listNames}]` : ""
        }`
      );
      document.getElementById("recruiter-contact")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const copyPitch = () => {
    sound.playSelect();
    navigator.clipboard.writeText(PROFILE.elevatorPitch);
    setCopiedPitch(true);
    setTimeout(() => setCopiedPitch(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#141414] text-white">
      <Navbar />

      <Billboard
        title={PROFILE.fullName}
        subtitle={PROFILE.title}
        description={PROFILE.summary}
        badges={[
          "Graduating 2027",
          "Bengaluru, India",
          "Project Intern @ ABB (Sep–Dec 2026)",
          "Published Researcher"
        ]}
        playText="Explore Projects"
        onPlayClick={() => {
          document.getElementById("recruiter-projects")?.scrollIntoView({ behavior: "smooth" });
        }}
        onMoreInfoClick={() => setIsSkimModeOpen(true)}
        extraActions={
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={RESUME_PDF_PATH}
              download={RESUME_FILE_NAME}
              onClick={() => sound.playSelect()}
              className="flex items-center gap-2 px-5 py-3 rounded-lg bg-[#E50914] hover:bg-[#f40612] text-white font-bold text-sm shadow-xl transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume (PDF)</span>
            </a>

            <button
              onClick={() => setIsSkimModeOpen(true)}
              className="px-4 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium text-sm transition-colors"
            >
              Skim Mode (60s)
            </button>
          </div>
        }
      />

      {/* Recruiter Quick Card */}
      <section className="px-4 sm:px-6 lg:px-12 py-8 max-w-7xl mx-auto">
        <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#1a1a1a] via-[#121212] to-[#181818] border border-white/10 shadow-2xl grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800/50 text-[11px] font-bold tracking-wider uppercase">
                Final-year CSE Student &bull; Graduating 2027
              </span>
              <span className="text-xs text-zinc-400">
                Resume Updated: {RESUME_LAST_UPDATED}
              </span>
            </div>

            <h2 className="font-bebas text-3xl sm:text-4xl text-white tracking-wide">
              Target Roles
            </h2>

            <div className="flex flex-wrap gap-2">
              {PROFILE.preferredRoles.map((role) => (
                <span
                  key={role}
                  className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-white tracking-wide"
                >
                  {role}
                </span>
              ))}
            </div>

            <div className="text-xs text-zinc-300 leading-relaxed max-w-2xl">
              <span className="text-zinc-400">Languages Spoken:</span>{" "}
              {PROFILE.languages.join(", ")} &bull;{" "}
              <span className="text-zinc-400">Location:</span> {PROFILE.location}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <span className="text-xs font-semibold text-zinc-400">Connect:</span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 hover:bg-[#0077b5]/20 hover:text-[#0077b5] border border-white/10 text-xs text-zinc-300 transition-colors"
                title="LinkedIn (10,000+ Followers)"
              >
                <BrandIcons.Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn (10,000+)</span>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 hover:bg-white/20 hover:text-white border border-white/10 text-xs text-zinc-300 transition-colors"
                title="GitHub"
              >
                <BrandIcons.Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 hover:bg-zinc-200/20 hover:text-white border border-white/10 text-xs text-zinc-300 transition-colors"
                title="X / Twitter"
              >
                <BrandIcons.XIcon className="w-3.5 h-3.5" />
                <span>X</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col gap-3">
            <button
              onClick={copyPitch}
              className="w-full py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-xs font-semibold text-white flex items-center justify-center gap-2 transition-colors"
            >
              {copiedPitch ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-[#E50914]" />}
              <span>{copiedPitch ? "Summary Copied!" : "Copy Summary Pitch"}</span>
            </button>

            <button
              onClick={() => {
                sound.playSelect();
                document.getElementById("recruiter-contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="w-full py-3 px-4 rounded-xl bg-[#E50914] hover:bg-[#f40612] text-white font-bold text-xs uppercase tracking-wider shadow-lg transition-colors flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Contact / Schedule Interview</span>
            </button>
          </div>
        </div>
      </section>

      {/* Single Resume & QR Section */}
      <DualResumeSection />

      {/* Internship Experience */}
      <div id="recruiter-experience">
        <NetflixRow
          title="Internship Experience"
          subtitle="Project Intern | ABB, Bengaluru (Sep 2026 – Dec 2026)"
          items={experienceRowCards}
          aspectRatio="backdrop"
        />
      </div>

      {/* Featured Projects (PlaceWise, Chukta, PrepPilot) */}
      <section id="recruiter-projects" className="px-4 sm:px-6 lg:px-12 py-10 max-w-7xl mx-auto">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="text-xs font-mono font-bold text-[#E50914] uppercase tracking-widest">
              Featured Work
            </span>
            <h2 className="font-bebas text-3xl sm:text-4xl text-white tracking-wide mt-1">
              FEATURED PROJECTS
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400">
              PlaceWise, Chukta, and PrepPilot — click any project for problem, approach, architecture, and results.
            </p>
          </div>

          {selectedSkillFilter && (
            <button
              onClick={() => setSelectedSkillFilter(null)}
              className="text-xs px-3 py-1 rounded-full bg-[#E50914] text-white font-semibold self-start sm:self-auto"
            >
              Filter: {selectedSkillFilter} &times; Clear
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {(filteredFeatured.length > 0 ? filteredFeatured : FEATURED_PROJECTS).map((p) => (
            <article
              key={p.id}
              className="p-6 rounded-2xl bg-[#181818] border border-white/10 hover:border-[#E50914]/60 transition-all flex flex-col justify-between shadow-xl"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <span className="px-2 py-0.5 rounded bg-[#E50914]/15 border border-[#E50914]/30 text-[#E50914] text-[10px] font-bold uppercase tracking-wider">
                      Featured
                    </span>
                    <h3 className="font-bebas text-3xl text-white tracking-wide mt-2">
                      {p.title}
                    </h3>
                    <p className="text-xs text-zinc-300 font-medium">{p.subtitle}</p>
                  </div>
                  {p.githubUrl && (
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-colors"
                      aria-label={`${p.title} GitHub repository`}
                      title="View on GitHub"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                </div>

                <ul className="space-y-2 text-xs text-zinc-300 leading-relaxed mt-3">
                  {p.results.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E50914] mt-1.5 flex-shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 mt-4">
                  {p.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[11px] font-mono text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => {
                  sound.playSelect();
                  openProjectModal(p);
                }}
                className="mt-5 w-full py-2.5 rounded-lg bg-white/10 hover:bg-[#E50914] text-white text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                Inspect Case Study &amp; Architecture
              </button>
            </article>
          ))}
        </div>

        {/* Smaller Other Projects List */}
        <div className="mt-10 pt-8 border-t border-white/10">
          <h3 className="font-bebas text-2xl text-zinc-200 tracking-wide mb-3 flex items-center gap-2">
            <Code2 className="w-5 h-5 text-zinc-400" />
            <span>Other Projects</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {OTHER_PROJECTS.map((p) => (
              <div
                key={p.id}
                className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/25 transition-colors flex items-center justify-between gap-4"
              >
                <button
                  onClick={() => {
                    sound.playSelect();
                    openProjectModal(p);
                  }}
                  className="text-left min-w-0 flex-1"
                >
                  <div className="font-semibold text-sm text-white truncate">{p.title}</div>
                  <div className="text-xs text-zinc-400 truncate">{p.subtitle}</div>
                </button>
                {p.githubUrl && (
                  <a
                    href={p.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-black/40 hover:bg-white/15 text-zinc-300 hover:text-white flex-shrink-0 transition-colors"
                    aria-label={`${p.title} GitHub`}
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Publication Section */}
      <section id="publication" className="px-4 sm:px-6 lg:px-12 py-10 max-w-7xl mx-auto">
        <div className="mb-6">
          <span className="text-xs font-mono font-bold text-[#E50914] uppercase tracking-widest">
            Peer-Reviewed Research
          </span>
          <h2 className="font-bebas text-3xl sm:text-4xl text-white tracking-wide mt-1">
            PUBLICATION
          </h2>
        </div>

        {PUBLICATIONS.map((pub) => (
          <article
            key={pub.id}
            className="p-6 sm:p-8 rounded-2xl bg-[#181818] border border-white/10 shadow-xl space-y-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-4xl">
                <div className="flex items-center gap-2 text-xs text-[#E50914] font-mono font-semibold mb-2">
                  <BookOpen className="w-4 h-4" />
                  <span>{pub.journal}, {pub.volumeIssuePages}, {pub.date}</span>
                </div>
                <h3 className="text-lg sm:text-2xl font-semibold text-white leading-snug">
                  {pub.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300 mt-2">
                  {pub.authors}
                </p>
              </div>

              <a
                href={pub.doiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#E50914] hover:bg-[#b20710] text-white text-xs font-bold uppercase tracking-wider transition-colors flex-shrink-0"
              >
                <span>DOI: {pub.doi}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <ul className="space-y-2 text-xs sm:text-sm text-zinc-300 pt-2 border-t border-white/5">
              {pub.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E50914] mt-2 flex-shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      {/* Leadership Section */}
      <section id="leadership" className="px-4 sm:px-6 lg:px-12 py-10 max-w-7xl mx-auto">
        <div className="mb-6">
          <span className="text-xs font-mono font-bold text-[#E50914] uppercase tracking-widest">
            Campus Communities
          </span>
          <h2 className="font-bebas text-3xl sm:text-4xl text-white tracking-wide mt-1">
            LEADERSHIP
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {LEADERSHIP.map((item) => (
            <div
              key={item.id}
              className="p-6 rounded-2xl bg-[#181818] border border-white/10 shadow-xl space-y-3"
            >
              <div className="flex items-center justify-between gap-2 text-xs text-zinc-400 font-mono">
                <span className="flex items-center gap-1.5 text-[#E50914] font-semibold">
                  <Users className="w-4 h-4" />
                  {item.company}
                </span>
                <span>{item.period}</span>
              </div>
              <h3 className="font-bebas text-2xl sm:text-3xl text-white tracking-wide">
                {item.role}
              </h3>
              <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                {item.description.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Job Fit Analyzer */}
      <section className="px-4 sm:px-6 lg:px-12 py-6 max-w-7xl mx-auto">
        <JobFitAnalyzer />
      </section>

      {/* 3D Skills Universe & Technical Skills */}
      <section className="px-4 sm:px-6 lg:px-12 py-10 max-w-7xl mx-auto">
        <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-bebas text-3xl sm:text-4xl text-white tracking-wide">
              TECHNICAL SKILLS &amp; 3D UNIVERSE
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400">
              Click any skill to filter featured projects.
            </p>
          </div>
          {selectedSkillFilter && (
            <button
              onClick={() => setSelectedSkillFilter(null)}
              className="text-xs px-3 py-1 rounded-full bg-[#E50914] text-white font-semibold"
            >
              Filter: {selectedSkillFilter} &times; Clear
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <SkillGlobe
              selectedSkill={selectedSkillFilter}
              onSelectSkill={(skill) => setSelectedSkillFilter(skill)}
            />
          </div>

          <div className="lg:col-span-6 space-y-4 max-h-[460px] overflow-y-auto pr-2">
            {SKILL_CATEGORIES.map((cat) => (
              <div key={cat.id} className="p-4 rounded-xl bg-white/5 border border-white/5">
                <div className="font-bebas text-lg text-zinc-200 tracking-wider mb-2">
                  {cat.name}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((s) => (
                    <button
                      key={s.name}
                      onClick={() => {
                        sound.playSelect();
                        setSelectedSkillFilter(s.name);
                      }}
                      className={`text-xs px-2.5 py-1 rounded-md transition-colors ${
                        selectedSkillFilter === s.name
                          ? "bg-[#E50914] text-white font-bold"
                          : s.isPrimary
                          ? "bg-white/10 hover:bg-white/20 text-white font-medium"
                          : "bg-white/5 hover:bg-white/15 text-zinc-400 hover:text-zinc-200"
                      }`}
                    >
                      {s.name}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Row */}
      <NetflixRow
        title="Education"
        subtitle="Rajarajeswari College of Engineering, Tungal PU Science College, Sri Sathya Sai Loka Seva Vidya Kendra"
        items={educationRowCards}
        aspectRatio="backdrop"
      />

      {/* Certifications */}
      <section className="px-4 sm:px-6 lg:px-12 py-10 max-w-7xl mx-auto">
        <h2 className="font-bebas text-3xl sm:text-4xl text-white tracking-wide mb-1">
          CERTIFICATIONS
        </h2>
        <p className="text-xs sm:text-sm text-zinc-400 mb-6">
          Google, Anthropic, NVIDIA &amp; upGrad
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              className="p-4 rounded-xl bg-[#181818] border border-white/10 hover:border-red-600/60 transition-colors flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-red-500">
                  {cert.issuer}
                </span>
                <h3 className="font-semibold text-white text-xs sm:text-sm mt-1 leading-snug">
                  {cert.title}
                </h3>
              </div>
              <div className="mt-4 text-[11px] text-zinc-400">
                {cert.category}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Achievements & Community */}
      <section className="px-4 sm:px-6 lg:px-12 py-8 max-w-7xl mx-auto">
        <h2 className="font-bebas text-3xl sm:text-4xl text-white tracking-wide mb-6">
          ACHIEVEMENTS &amp; COMMUNITY
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ACHIEVEMENTS.map((a) => (
            <div
              key={a.id}
              className="p-5 rounded-xl bg-[#181818] border border-white/10 space-y-2"
            >
              <div className="flex items-center gap-2 text-[#E50914]">
                <Award className="w-4 h-4" />
                <span className="text-[11px] font-semibold uppercase tracking-wider">
                  {a.subtitle}
                </span>
              </div>
              <h3 className="font-bebas text-2xl text-white tracking-wide">{a.title}</h3>
              <p className="text-xs text-zinc-300 leading-relaxed">{a.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="recruiter-contact" className="px-4 sm:px-6 lg:px-12 py-16 max-w-5xl mx-auto">
        <ContactForm
          defaultPurpose="Hiring"
          prefillMessage={prefilledContactMessage}
        />
      </section>

      <Footer />

      <DetailModal
        item={selectedModalItem}
        onClose={() => setSelectedModalItem(null)}
      />

      <SkimModeModal
        isOpen={isSkimModeOpen}
        onClose={() => setIsSkimModeOpen(false)}
        onShortlistPrefill={handleShortlistPrefill}
      />
    </div>
  );
}

export default function RecruiterPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#141414]" />}>
      <RecruiterContent />
    </Suspense>
  );
}
