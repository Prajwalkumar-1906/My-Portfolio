export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field: string;
  period: string;
  grade: string;
  coursework?: string[];
  website: string;
  image: string;
  badge: string;
}

export const EDUCATION: EducationItem[] = [
  {
    id: "rrce",
    institution: "Rajarajeswari College of Engineering, Bengaluru",
    degree: "B.E. in Computer Science & Engineering",
    field: "Computer Science & Engineering",
    period: "2023 – 2027",
    grade: "CGPA: 7.8",
    coursework: [
      "Data Structures and Algorithms",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks"
    ],
    website: "https://www.rrce.org/",
    image: "/assets/webp/RRCE.webp",
    badge: "CGPA: 7.8"
  },
  {
    id: "tungal",
    institution: "Tungal PU Science College",
    degree: "PUC, Karnataka State Board",
    field: "Science",
    period: "2021 – 2023",
    grade: "82%",
    website: "https://www.tungalschools.com/",
    image: "/assets/webp/Tungal.webp",
    badge: "82%"
  },
  {
    id: "sathya-sai-vidya-kendra",
    institution: "Sri Sathya Sai Loka Seva Vidya Kendra",
    degree: "Class 10, CBSE",
    field: "CBSE Curriculum",
    period: "2021",
    grade: "81%",
    website: "https://www.sathyasaigrama.com/",
    image: "/assets/webp/Sathya_sai_grama.webp",
    badge: "81%"
  }
];

export interface PublicationItem {
  id: string;
  title: string;
  authors: string;
  journal: string;
  volumeIssuePages: string;
  date: string;
  doi: string;
  doiUrl: string;
  highlights: string[];
}

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: "crop-selection-dss",
    title:
      "An Intelligent Decision Support System for Crop Selection Based on Market Trends and Environmental Factors",
    authors:
      "A. Richard Williams, Premkumar B. K., Beeresh S., Prajwalkumar M.*, Rahul G. (*Corresponding author)",
    journal: "International Journal of Scientific Research and Technology",
    volumeIssuePages: "3(12), 720–726",
    date: "Dec 2026",
    doi: "10.5281/zenodo.25590449",
    doiUrl: "https://doi.org/10.5281/zenodo.25590449",
    highlights: [
      "Proposed an explainable framework combining agro-climatic data with market-price forecasting to rank crops by expected net profit.",
      "Designed a hybrid ML architecture: Random Forest for crop classification, XGBoost and ANN for yield and price regression, SHAP for transparency."
    ]
  }
];

export interface CertificationItem {
  id: string;
  issuer: string;
  title: string;
  category: 'AI' | 'Programming';
  badgeColor: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "google-intro-genai",
    issuer: "Google",
    title: "Introduction to Generative AI",
    category: "AI",
    badgeColor: "bg-blue-950/60 text-blue-400 border-blue-800/50"
  },
  {
    id: "anthropic-ai-fluency",
    issuer: "Anthropic",
    title: "AI Fluency: Framework & Foundations",
    category: "AI",
    badgeColor: "bg-red-950/60 text-red-400 border-red-800/50"
  },
  {
    id: "google-gemini-app",
    issuer: "Google",
    title: "Create your First Gemini Application",
    category: "AI",
    badgeColor: "bg-blue-950/60 text-blue-400 border-blue-800/50"
  },
  {
    id: "nvidia-jetson",
    issuer: "NVIDIA",
    title: "Getting Started with AI on Jetson Nano",
    category: "AI",
    badgeColor: "bg-emerald-950/60 text-emerald-400 border-emerald-800/50"
  },
  {
    id: "upgrad-python",
    issuer: "upGrad",
    title: "Introduction to Python",
    category: "Programming",
    badgeColor: "bg-purple-950/60 text-purple-400 border-purple-800/50"
  }
];

export interface AchievementItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconType: 'trophy' | 'code' | 'users' | 'heart' | 'mic';
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "hackathons-leetcode",
    title: "Top 5 Hackathon Finish & 70+ LeetCode",
    subtitle: "Competitive & Algorithmic Problem Solving",
    description:
      "Top 5 finish in one of 2 hackathons attended; solved 70+ LeetCode problems.",
    iconType: "trophy"
  },
  {
    id: "linkedin-content",
    title: "10,000+ Followers on LinkedIn",
    subtitle: "Technical Content Marketing, Freelancer, Speaker & Mentor",
    description:
      "Technical content marketing on LinkedIn with 10,000+ followers; freelancer, speaker and mentor.",
    iconType: "mic"
  },
  {
    id: "community",
    title: "Community & Volunteering",
    subtitle: "One World One Family Mission, GDG Bengaluru & AIXchange",
    description:
      "Member of One World One Family Mission (non-profit) and GDG Bengaluru; volunteer at AIXchange Meetup Community; regular at tech conferences and workshops.",
    iconType: "heart"
  }
];
