export const SITE_URL = "https://prajwalkumar-portfolio.vercel.app";
export const RESUME_PDF_PATH = "/resumes/Prajwalkumar_Madiwal_Resume.pdf";
export const RESUME_FILE_NAME = "Prajwalkumar_Madiwal_Resume.pdf";
export const RESUME_LAST_UPDATED = "Dec 2026";
export const PUBLICATION_DOI_URL = "https://doi.org/10.5281/zenodo.25590449";

export interface ProfileData {
  name: string;
  fullName: string;
  title: string;
  tagline: string;
  summary: string;
  location: string;
  email: string;
  portfolioUrl: string;
  linkedin: string;
  github: string;
  instagram: string;
  instagramHandle: string;
  twitter: string;
  twitterHandle: string;
  whatsapp: string;
  calendly: string;
  languages: string[];
  statusBadge: string;
  graduatingYear: string;
  resumePdf: string;
  resumeFileName: string;
  resumeLastUpdated: string;
  nowPlaying: {
    role: string;
    focus: string;
    status: string;
  };
  stats: {
    label: string;
    value: string;
    description: string;
  }[];
  preferredRoles: string[];
  elevatorPitch: string;
}

export const PROFILE: ProfileData = {
  name: "Prajwalkumar",
  fullName: "Prajwalkumar Madiwal",
  title: "Software Engineer | AI/ML Engineer",
  tagline: "Software Engineer | AI/ML Engineer | Final-year CSE Student (2027)",
  summary:
    "Final-year Computer Science Engineering student (2027) with a Project Intern stint at ABB and hands-on experience in full-stack development, machine learning and Generative AI. Built end-to-end applications using Python, TypeScript, React, FastAPI and PostgreSQL, and co-authored a published research paper on explainable decision support. Brings student community leadership and clear communication; seeking a Software Engineer or AI/ML Engineer role.",
  location: "Bengaluru, India",
  email: "pkm.digi@gmail.com",
  portfolioUrl: SITE_URL,
  linkedin: "https://www.linkedin.com/in/prajwalkumarm/",
  github: "https://github.com/Prajwalkumar-1906",
  instagram: "https://www.instagram.com/foreverprajwalkumar/",
  instagramHandle: "@foreverprajwalkumar",
  twitter: "https://x.com/prajwalkumar_19",
  twitterHandle: "@prajwalkumar_19",
  whatsapp: "",
  calendly: "",
  languages: ["English", "Hindi", "Kannada", "Telugu", "Marathi"],
  statusBadge: "Open to Work",
  graduatingYear: "2027",
  resumePdf: RESUME_PDF_PATH,
  resumeFileName: RESUME_FILE_NAME,
  resumeLastUpdated: RESUME_LAST_UPDATED,
  nowPlaying: {
    role: "Project Intern @ ABB (Sep–Dec 2026)",
    focus: "Seeking Software Engineer or AI/ML Engineer roles",
    status: "Final-year CSE student, graduating 2027"
  },
  stats: [
    { label: "LinkedIn Followers", value: "10,000+", description: "Technical content marketing on LinkedIn" },
    { label: "LeetCode Solved", value: "70+", description: "Data structures and algorithms problems" },
    { label: "Club Event Participants", value: "300+", description: "Across 2 Dream Den Club (CSE) events at RRCE" },
    { label: "Hackathon Finish", value: "Top 5", description: "Finish in one of 2 hackathons attended" },
    { label: "CGPA (B.E. CSE)", value: "7.8", description: "Rajarajeswari College of Engineering (2023–2027)" },
    { label: "Published Paper", value: "Dec 2026", description: "Peer-reviewed paper with DOI (corresponding author)" }
  ],
  preferredRoles: ["Software Engineer", "AI/ML Engineer"],
  elevatorPitch:
    "Hi! I am Prajwalkumar Madiwal, a final-year Computer Science Engineering student (2027) at RRCE Bengaluru with a Project Intern stint at ABB (Sep–Dec 2026). I build end-to-end applications using Python, TypeScript, React, FastAPI and PostgreSQL — including PlaceWise, Chukta, and PrepPilot — and co-authored a published research paper on explainable decision support. I'm seeking a Software Engineer or AI/ML Engineer role."
};
