export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  description: string[];
  website?: string;
  image?: string;
  badges: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "abb",
    role: "Project Intern",
    company: "ABB",
    location: "Bengaluru",
    period: "Sep 2026 – Dec 2026",
    type: "Internship Experience",
    description: [
      "Developed a full-stack predictive maintenance dashboard using React, FastAPI and PostgreSQL, enabling engineers to monitor equipment health in one place.",
      "Built an anomaly detection model using Python and Scikit-learn, applying feature engineering and model tuning to strengthen equipment fault detection.",
      "Collaborated with the IntegrateP team to integrate the model through REST APIs, using Git and Agile sprints."
    ],
    website: "https://www.abb.com/global/en",
    image: "/assets/webp/ABB_Office.webp",
    badges: ["React", "FastAPI", "PostgreSQL", "Python", "Scikit-learn", "REST APIs", "Agile"]
  }
];

export const LEADERSHIP: ExperienceItem[] = [
  {
    id: "dream-den-club",
    role: "Student Community Manager",
    company: "Dream Den Club (CSE), RRCE",
    location: "Bengaluru",
    period: "May 2026 – Present",
    type: "Leadership",
    description: [
      "Spearheaded planning and end-to-end execution of 2 club events with 300+ participants, covering logistics, team responsibilities and engagement."
    ],
    image: "/assets/webp/RRCE.webp",
    badges: ["2 Club Events", "300+ Participants", "Event Execution", "Community Leadership"]
  },
  {
    id: "coding-club",
    role: "Chief Advisor",
    company: "Coding Club, RRCE",
    location: "Bengaluru",
    period: "Nov 2026 – Present",
    type: "Leadership",
    description: [
      "Mentor core team members and advise on planning and execution of technical initiatives to build an active campus coding community."
    ],
    image: "/assets/webp/RRCE.webp",
    badges: ["Mentorship", "Technical Initiatives", "Campus Coding Community"]
  }
];
