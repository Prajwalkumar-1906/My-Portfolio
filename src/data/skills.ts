export interface SkillCategory {
  id: string;
  name: string;
  skills: {
    name: string;
    usedIn?: string;
    isPrimary?: boolean;
  }[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    name: "Languages",
    skills: [
      { name: "Python", usedIn: "placewise", isPrimary: true },
      { name: "JavaScript", isPrimary: true },
      { name: "TypeScript", usedIn: "chukta", isPrimary: true },
      { name: "SQL", usedIn: "preppilot", isPrimary: true }
    ]
  },
  {
    id: "aiml",
    name: "AI/ML",
    skills: [
      { name: "Machine Learning", usedIn: "placewise", isPrimary: true },
      { name: "Model Evaluation", usedIn: "placewise", isPrimary: true },
      { name: "Scikit-learn", usedIn: "placewise", isPrimary: true },
      { name: "PyTorch", isPrimary: true },
      { name: "Pandas", isPrimary: false },
      { name: "NumPy", isPrimary: false }
    ]
  },
  {
    id: "genai",
    name: "Generative AI",
    skills: [
      { name: "LLM API Integration", usedIn: "preppilot", isPrimary: true },
      { name: "Prompt Engineering", isPrimary: true },
      { name: "RAG", isPrimary: true },
      { name: "ChromaDB", isPrimary: false },
      { name: "Pinecone", isPrimary: false },
      { name: "LangChain", isPrimary: true },
      { name: "LangGraph", isPrimary: false },
      { name: "MCP", isPrimary: false }
    ]
  },
  {
    id: "web",
    name: "Web",
    skills: [
      { name: "HTML", isPrimary: false },
      { name: "CSS", isPrimary: false },
      { name: "React.js", usedIn: "preppilot", isPrimary: true },
      { name: "Next.js", usedIn: "chukta", isPrimary: true },
      { name: "Responsive Design", isPrimary: false },
      { name: "Node.js", usedIn: "chukta", isPrimary: true },
      { name: "Express.js", usedIn: "chukta", isPrimary: true },
      { name: "FastAPI", usedIn: "placewise", isPrimary: true },
      { name: "REST APIs", usedIn: "placewise", isPrimary: true },
      { name: "Authentication", usedIn: "chukta", isPrimary: false }
    ]
  },
  {
    id: "databases_cloud_devops",
    name: "Databases, Cloud & DevOps",
    skills: [
      { name: "PostgreSQL", usedIn: "chukta", isPrimary: true },
      { name: "MongoDB", isPrimary: false },
      { name: "AWS", isPrimary: false },
      { name: "Docker", usedIn: "placewise", isPrimary: true },
      { name: "CI/CD", isPrimary: false },
      { name: "Git", isPrimary: true },
      { name: "GitHub", isPrimary: true }
    ]
  },
  {
    id: "data_analysis",
    name: "Data Analysis",
    skills: [
      { name: "Excel", isPrimary: false },
      { name: "Power BI", isPrimary: false },
      { name: "Data Visualisation", isPrimary: false },
      { name: "Statistics", isPrimary: false }
    ]
  },
  {
    id: "core_concepts",
    name: "Core Concepts",
    skills: [
      { name: "Data Structures and Algorithms", isPrimary: true },
      { name: "OOP", isPrimary: true },
      { name: "DBMS", isPrimary: true },
      { name: "Operating Systems", isPrimary: false },
      { name: "Computer Networks", isPrimary: false }
    ]
  },
  {
    id: "soft_skills",
    name: "Soft Skills",
    skills: [
      { name: "Problem Solving", isPrimary: true },
      { name: "Communication", isPrimary: true },
      { name: "Teamwork", isPrimary: false },
      { name: "Leadership", isPrimary: true },
      { name: "Adaptability", isPrimary: false }
    ]
  }
];

export interface GlobeSkill {
  name: string;
  category: string;
  size: number;
}

export const GLOBE_SKILLS: GlobeSkill[] = [
  { name: "Python", category: "Languages", size: 1.4 },
  { name: "TypeScript", category: "Languages", size: 1.3 },
  { name: "React.js", category: "Web", size: 1.3 },
  { name: "Next.js", category: "Web", size: 1.3 },
  { name: "FastAPI", category: "Web", size: 1.2 },
  { name: "PostgreSQL", category: "Databases", size: 1.2 },
  { name: "PyTorch", category: "AI/ML", size: 1.2 },
  { name: "Scikit-learn", category: "AI/ML", size: 1.2 },
  { name: "XGBoost", category: "AI/ML", size: 1.2 },
  { name: "SHAP", category: "AI/ML", size: 1.1 },
  { name: "Fairlearn", category: "AI/ML", size: 1.1 },
  { name: "LangChain", category: "GenAI", size: 1.1 },
  { name: "LangGraph", category: "GenAI", size: 1.0 },
  { name: "RAG", category: "GenAI", size: 1.2 },
  { name: "MCP", category: "GenAI", size: 1.0 },
  { name: "Docker", category: "DevOps", size: 1.1 },
  { name: "AWS", category: "Cloud", size: 1.0 },
  { name: "Node.js", category: "Web", size: 1.1 },
  { name: "SQL", category: "Languages", size: 1.1 },
  { name: "DSA", category: "Core CS", size: 1.2 }
];
