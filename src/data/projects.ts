export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  category: 'aiml' | 'fullstack' | 'analytics' | 'hackathon' | 'concept';
  featured: boolean;
  githubUrl?: string;
  liveUrl?: string;
  technologies: string[];
  description: string;
  problem: string;
  approach: string;
  results: string[];
  whatILearned: string;
  keyFeatures: string[];
  metrics: string[];
  architectureDiagram?: 'placewise' | 'chukta' | 'preppilot' | 'retention' | 'generic';
}

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "placewise",
    title: "PlaceWise",
    subtitle: "Explainable and Fair Campus Placement Predictor",
    tagline:
      "End-to-end ML system predicting placement outcomes and salary bands with SHAP explanations and Fairlearn auditing.",
    category: "aiml",
    featured: true,
    githubUrl: "https://github.com/Prajwalkumar-1906/PlaceWise",
    technologies: [
      "Python",
      "XGBoost",
      "Scikit-learn",
      "SHAP",
      "Fairlearn",
      "FastAPI",
      "Streamlit",
      "MLflow",
      "Docker"
    ],
    description:
      "Developed an end-to-end ML system predicting placement outcomes and salary bands, served through FastAPI REST APIs and a multi-page Streamlit app.",
    problem:
      "Campus placement prediction models can act as opaque black boxes and exhibit demographic disparities across college tiers.",
    approach:
      "Trained and tuned an XGBoost classifier on 5,000 synthetic student records, evaluating on a 750-record held-out test set with SHAP explanations. Audited and mitigated college-tier disparities using Fairlearn auditing and reweighing, served via FastAPI REST APIs and a multi-page Streamlit app tracked with MLflow and packaged in Docker.",
    results: [
      "0.87 ROC-AUC on a 750-record held-out test set (trained on 5,000 synthetic student records)",
      "Reduced college-tier demographic parity gap by 62% using Fairlearn auditing and reweighing",
      "Test accuracy rose from 80.8% to 85.5% in the fairness benchmark on synthetic records"
    ],
    whatILearned:
      "Fairness auditing and reweighing with Fairlearn, explaining XGBoost predictions using SHAP, experiment tracking with MLflow, and serving ML models via FastAPI and Streamlit in Docker.",
    keyFeatures: [
      "End-to-end ML system predicting placement outcomes and salary bands.",
      "FastAPI REST APIs and multi-page Streamlit interface.",
      "XGBoost classifier trained on 5,000 synthetic student records with 0.87 ROC-AUC on a 750-record held-out test set.",
      "SHAP explanations alongside Fairlearn auditing and reweighing."
    ],
    metrics: [
      "0.87 ROC-AUC (5,000 synthetic records / 750 held-out test)",
      "62% lower parity gap (fairness benchmark)",
      "80.8% → 85.5% test accuracy"
    ],
    architectureDiagram: "placewise"
  },
  {
    id: "chukta",
    title: "Chukta",
    subtitle: "Group Expense Splitting and UPI Settlement App",
    tagline:
      "Full-stack group expense app with JWT auth, real-time Socket.IO sync, UPI links, and a debt-simplification engine.",
    category: "fullstack",
    featured: true,
    githubUrl: "https://github.com/Prajwalkumar-1906/Chukta",
    technologies: [
      "TypeScript",
      "Next.js",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Socket.IO",
      "Docker"
    ],
    description:
      "Developed a full-stack app with JWT authentication, UPI deep links, QR codes and real-time group sync using Socket.IO.",
    problem:
      "Group expenses create unnecessary bilateral transfers and risk floating-point rounding drift during money calculations.",
    approach:
      "Engineered a debt-simplification engine using bitmask dynamic programming with a greedy heap fallback. Represented all monetary amounts as integer paise for consistent calculations and validated the settlement engine with unit and property-based tests.",
    results: [
      "Reduced transfers by 74–93% in simulated groups of 4–16",
      "Consistent money calculations using integer paise",
      "Settlement engine validated with unit and property-based tests"
    ],
    whatILearned:
      "Bitmask dynamic programming with greedy heap fallback, integer-paise financial math, property-based testing, JWT authentication, Prisma schemas, and real-time group sync with Socket.IO.",
    keyFeatures: [
      "JWT authentication, UPI deep links, and QR codes.",
      "Real-time group sync using Socket.IO.",
      "Debt-simplification engine (bitmask dynamic programming, greedy heap fallback) reducing transfers by 74–93% in simulated groups of 4–16.",
      "Integer-paise arithmetic validated with unit and property-based tests."
    ],
    metrics: [
      "74–93% fewer transfers (simulated groups of 4–16)",
      "Integer Paise Math",
      "Unit & Property-Based Tests"
    ],
    architectureDiagram: "chukta"
  },
  {
    id: "preppilot",
    title: "PrepPilot",
    subtitle: "AI Interview Coach with Speech Feedback",
    tagline:
      "Mock interview platform with rubric-based LLM evaluation, faster-whisper speech analysis, and progress dashboards.",
    category: "aiml",
    featured: true,
    // GitHub URL was not embedded as a hyperlink in the resume PDF; omit until provided.
    technologies: [
      "React",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "faster-whisper",
      "Gemini/OpenAI APIs",
      "Docker"
    ],
    description:
      "Developed a mock interview platform with rubric-based LLM evaluation across four dimensions, supporting text and voice answers with a 54-question bank.",
    problem:
      "Candidates preparing for interviews need structured evaluation of answer content alongside objective feedback on speaking delivery.",
    approach:
      "Built a React, TypeScript, FastAPI, PostgreSQL and SQLAlchemy platform supporting text and voice answers against a 54-question bank. Integrated a faster-whisper speech pipeline to transcribe responses and report speaking pace and filler-word usage, paired with rubric-based LLM evaluation across four dimensions using Gemini/OpenAI APIs.",
    results: [
      "Rubric-based LLM evaluation across four dimensions for text and voice answers",
      "54-question bank with adaptive question difficulty",
      "faster-whisper pipeline reporting speaking pace and filler-word usage"
    ],
    whatILearned:
      "Building speech transcription pipelines with faster-whisper, structured rubric evaluation with Gemini/OpenAI APIs, SQLAlchemy data modeling, and adaptive progress analytics dashboards.",
    keyFeatures: [
      "Rubric-based LLM evaluation across four dimensions (text and voice answers).",
      "54-question bank with adaptive question difficulty.",
      "faster-whisper speech pipeline reporting speaking pace and filler-word usage.",
      "Progress analytics dashboards to help users identify weak topics."
    ],
    metrics: [
      "4 Evaluation Dimensions",
      "54-Question Bank",
      "faster-whisper Speech Feedback"
    ],
    architectureDiagram: "preppilot"
  }
];

export const OTHER_PROJECTS: ProjectItem[] = [
  {
    id: "customer-retention-engine",
    title: "Predictive Customer Retention Engine",
    subtitle: "Churn Classification Pipeline",
    tagline: "Customer churn classification pipeline built with Python, Random Forest, and XGBoost.",
    category: "analytics",
    featured: false,
    githubUrl: "https://github.com/Prajwalkumar-1906/Predictive-Customer-Retention-Engine-for-Galaxy-Systems",
    technologies: ["Python", "Random Forest", "XGBoost", "Pandas", "NumPy", "Scikit-learn"],
    description: "A classification pipeline exploring behavioral and transaction features to surface churn risk.",
    problem: "Identifying at-risk B2B accounts early from historical transaction patterns.",
    approach: "Evaluated Random Forest and XGBoost classifiers using engineered recency and frequency features.",
    results: [
      "Calibrated churn probability risk scores for account review"
    ],
    whatILearned: "Translating transactional logs into classification features and tuning decision thresholds.",
    keyFeatures: [
      "Recency, frequency, and lag feature engineering.",
      "Comparison of Random Forest and XGBoost classifiers."
    ],
    metrics: ["Churn Classification"],
    architectureDiagram: "retention"
  },
  {
    id: "vendor-growth-pipeline",
    title: "The Vendor Growth Pipeline",
    subtitle: "ETL & Performance Metric Suite",
    tagline: "Automated ingestion and performance tracking across vendor data feeds.",
    category: "analytics",
    featured: false,
    githubUrl: "https://github.com/Prajwalkumar-1906/The-Vendor-Growth-Pipeline",
    technologies: [],
    description: "An ETL script designed to ingest, standardize, and summarize multi-channel vendor performance data.",
    problem: "Manual spreadsheet compilation created reporting delays.",
    approach: "Standardized order, return, and fulfillment feeds into structured summary tables.",
    results: [
      "Streamlined vendor performance reporting"
    ],
    whatILearned: "Data standardization across divergent input schemas.",
    keyFeatures: [
      "Automated multi-vendor data ingestion and standardization.",
      "Structured KPI summary outputs."
    ],
    metrics: ["Automated ETL"],
    architectureDiagram: "generic"
  },
  {
    id: "community-hero",
    title: "Community Hero Platform",
    subtitle: "Hackathon Prototype",
    tagline: "Civic collaboration and neighborhood assistance prototype built during a hackathon.",
    category: "hackathon",
    featured: false,
    githubUrl: "https://github.com/Prajwalkumar-1906",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    description: "A rapid hackathon prototype connecting help requests with nearby volunteers.",
    problem: "Coordinating local assistance requests efficiently during urgent situations.",
    approach: "Built a proximity-based request dispatch web prototype using React, Node.js, Express, and MongoDB.",
    results: [
      "Delivered functional prototype under hackathon time constraints"
    ],
    whatILearned: "Rapid prototyping, API integration, and scoping under strict time limits.",
    keyFeatures: [
      "Volunteer matching interface.",
      "Real-time request acknowledgment workflow."
    ],
    metrics: ["Hackathon Prototype"],
    architectureDiagram: "generic"
  },
  {
    id: "sms-payment-system",
    title: "SMS-Based Offline Payment Protocol",
    subtitle: "Technical Concept Proposal",
    tagline: "Concept exploring peer-to-peer transfers in low-connectivity environments.",
    category: "concept",
    featured: false,
    technologies: [],
    description: "An architectural concept exploring SMS tokenization for low-connectivity digital payments.",
    problem: "Users without mobile internet cannot access standard app-based payment flows.",
    approach: "Proposed a tokenized SMS confirmation flow focused on replay-resistant verification.",
    results: [
      "Documented conceptual security and workflow architecture"
    ],
    whatILearned: "Designing transaction protocols for connectivity-constrained environments.",
    keyFeatures: [
      "SMS-based verification concept.",
      "Designed for low-connectivity environments."
    ],
    metrics: ["Concept Proposal"],
    architectureDiagram: "generic"
  }
];

export const PROJECTS: ProjectItem[] = [...FEATURED_PROJECTS, ...OTHER_PROJECTS];
