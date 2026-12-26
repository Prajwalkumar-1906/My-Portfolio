export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  date: string;
  readTime: string;
  category: string;
  snippet: string;
  content: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "post-1",
    slug: "ai-fairness-in-placement-prediction",
    title: "Auditing Placement Prediction Models with SHAP & Fairlearn",
    date: "Dec 2026",
    readTime: "5 min read",
    category: "AI & Fairness",
    snippet:
      "How PlaceWise used 5,000 synthetic student records, SHAP explanations, and Fairlearn reweighing to cut the college-tier demographic parity gap by 62%.",
    content:
      "In PlaceWise, an XGBoost classifier trained on 5,000 synthetic student records achieved 0.87 ROC-AUC on a 750-record held-out test set. Auditing with Fairlearn and applying reweighing reduced the college-tier demographic parity gap by 62%, while test accuracy moved from 80.8% to 85.5% in the fairness benchmark on synthetic records."
  },
  {
    id: "post-2",
    slug: "debt-simplification-chukta",
    title: "Minimizing Group Expense Transfers with Bitmask DP & Integer Paise",
    date: "Nov 2026",
    readTime: "6 min read",
    category: "Algorithms & Systems",
    snippet:
      "Inside Chukta's debt-simplification engine: bitmask dynamic programming with greedy heap fallback, reducing transfers by 74–93% in simulated groups of 4–16.",
    content:
      "Group expense apps need both fewer transfers and exact arithmetic. Chukta combines bitmask dynamic programming with a greedy heap fallback to reduce transfers by 74–93% in simulated groups of 4–16, stores every balance in integer paise, and validates the settlement engine with unit and property-based tests."
  },
  {
    id: "post-3",
    slug: "speech-feedback-preppilot",
    title: "Building Speech & Rubric Evaluation in PrepPilot with faster-whisper",
    date: "Oct 2026",
    readTime: "4 min read",
    category: "Generative AI",
    snippet:
      "Pairing faster-whisper transcription with four-dimension rubric LLM evaluation across a 54-question interview bank.",
    content:
      "PrepPilot supports text and voice mock interviews using React, TypeScript, FastAPI, PostgreSQL and SQLAlchemy. A faster-whisper speech pipeline transcribes responses and reports speaking pace and filler-word usage, while Gemini/OpenAI APIs score answers across four rubric dimensions with adaptive difficulty."
  }
];
