export interface ServiceItem {
  id: string;
  title: string;
  category: 'Speaking' | 'Coaching' | 'Technical' | 'Content';
  shortDesc: string;
  targetAudience: string;
  format: string;
  duration: string;
  outcomes: string[];
  popular?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "public-speaking",
    title: "Public Speaking & Keynotes",
    category: "Speaking",
    shortDesc:
      "Engaging talks on software engineering, AI/ML, Generative AI, and building student tech communities.",
    targetAudience: "Colleges, Universities, Tech Communities, Conferences, Meetups",
    format: "Keynote / Stage Presentation (In-person or Virtual)",
    duration: "30 to 60 minutes",
    outcomes: [
      "Practical perspectives on full-stack, ML, and Generative AI workflows.",
      "Accessible explanations of explainable AI (SHAP) and fair ML.",
      "Interactive Q&A drawn from project and internship experience."
    ],
    popular: true
  },
  {
    id: "training-workshops",
    title: "Training & Technical Workshops",
    category: "Technical",
    shortDesc:
      "Hands-on workshops walking learners from concept to working Python, web, or Generative AI applications.",
    targetAudience: "Engineering Students, Developer Communities",
    format: "Interactive Hands-on Lab / Workshop",
    duration: "2 to 4 hours",
    outcomes: [
      "Guided implementation of LLM APIs, RAG, or full-stack features.",
      "Clean project workflows using Git, REST APIs, and Docker.",
      "Takeaway starter repositories and practice exercises."
    ],
    popular: true
  },
  {
    id: "ai-software-technology",
    title: "AI & Software Engineering Sessions",
    category: "Technical",
    shortDesc:
      "Deep-dive walkthroughs covering explainable ML (SHAP, Fairlearn), speech pipelines, and full-stack architecture.",
    targetAudience: "CS Students, Developer Meetups, Hackathon Participants",
    format: "Technical Session & Live Demo",
    duration: "60 to 90 minutes",
    outcomes: [
      "How to evaluate ML models and audit fairness with Fairlearn.",
      "End-to-end integration across React, FastAPI, PostgreSQL, and Docker.",
      "Lessons from building PlaceWise, Chukta, and PrepPilot."
    ],
    popular: true
  },
  {
    id: "resume-review",
    title: "Resume Review & Mentoring",
    category: "Coaching",
    shortDesc:
      "Practical feedback for students structuring software and AI/ML project bullets and portfolios.",
    targetAudience: "Students & Early Career Engineers",
    format: "1-on-1 Session + Written Feedback",
    duration: "45 minutes",
    outcomes: [
      "Clear, factual project descriptions and measurable impact phrasing.",
      "ATS-friendly formatting and technical skill grouping.",
      "Actionable next steps for GitHub and LinkedIn presentation."
    ]
  },
  {
    id: "mock-interviews",
    title: "Mock Interviews & Feedback",
    category: "Coaching",
    shortDesc:
      "Structured practice interviews focusing on problem-solving clarity, project walkthroughs, and communication.",
    targetAudience: "Engineering Students Preparing for Internships & Placements",
    format: "Mock Interview + Debrief",
    duration: "60 minutes",
    outcomes: [
      "Structured walkthroughs of projects and core CS fundamentals.",
      "Direct feedback on pacing, filler words, and explanation clarity.",
      "Targeted practice areas for follow-up preparation."
    ]
  },
  {
    id: "technical-content",
    title: "Technical Content & Community",
    category: "Content",
    shortDesc:
      "Writing and content guidance for technical LinkedIn presence and developer community initiatives.",
    targetAudience: "Students, Clubs, Early-stage Tech Teams",
    format: "Advisory Session",
    duration: "Project-based",
    outcomes: [
      "Practical lessons from growing a LinkedIn audience to 10,000+ followers.",
      "Clear, concise technical storytelling without hype.",
      "Event planning frameworks from Dream Den Club (300+ participants across 2 events)."
    ]
  }
];

export const SPEAKING_VENUES = [
  "Colleges & Universities",
  "Tech Communities & Meetups",
  "Workshops & Hackathons",
  "Conferences & Panels"
];

export const PROOF_METRICS = [
  {
    title: "10,000+ Followers",
    subtitle: "LinkedIn Technical Content",
    description: "Technical content marketing on LinkedIn; freelancer, speaker and mentor."
  },
  {
    title: "300+ Participants",
    subtitle: "Dream Den Club (CSE), RRCE",
    description: "Planning and end-to-end execution of 2 club events as Student Community Manager."
  },
  {
    title: "Chief Advisor",
    subtitle: "Coding Club, RRCE",
    description: "Mentoring core team members on technical initiatives and campus coding community."
  },
  {
    title: "GDG & AIXchange",
    subtitle: "Bengaluru Tech Communities",
    description: "Member of GDG Bengaluru and volunteer at AIXchange Meetup Community."
  },
  {
    title: "One World One Family",
    subtitle: "Non-profit Member",
    description: "Active member alongside regular participation at tech conferences and workshops."
  }
];

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  organization: string;
  quote: string;
  isPlaceholder: boolean;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "placeholder-1",
    name: "Event Organizers & Attendees",
    role: "Campus & Community Leadership",
    organization: "Colleges & Tech Meetups",
    quote:
      "Verified feedback and endorsements from event organizers and attendees will appear here after submission and review.",
    isPlaceholder: true
  }
];
