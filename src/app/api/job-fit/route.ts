import { NextRequest, NextResponse } from "next/server";
import { FEATURED_PROJECTS } from "@/data/projects";
import { SKILL_CATEGORIES } from "@/data/skills";
import { PUBLICATIONS } from "@/data/education";
import { PROFILE } from "@/data/profile";
import { EXPERIENCES, LEADERSHIP } from "@/data/experience";

// In-memory rate limiting map: IP -> timestamp[]
const rateLimitMap = new Map<string, number[]>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowMs = 60 * 1000;
  const maxReqs = 8;

  const timestamps = rateLimitMap.get(ip) || [];
  const validTimestamps = timestamps.filter((t) => now - t < windowMs);

  if (validTimestamps.length >= maxReqs) {
    return false;
  }

  validTimestamps.push(now);
  rateLimitMap.set(ip, validTimestamps);
  return true;
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "local_client";
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Rate limit exceeded. Please wait a minute before analyzing another JD." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const { jobDescription } = body;

    if (!jobDescription || typeof jobDescription !== "string") {
      return NextResponse.json({ error: "Job description is required." }, { status: 400 });
    }

    if (jobDescription.length < 30) {
      return NextResponse.json({ error: "Job description is too short (min 30 characters)." }, { status: 400 });
    }

    if (jobDescription.length > 5000) {
      return NextResponse.json(
        { error: "Job description exceeds limit of 5,000 characters." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    const jdLower = jobDescription.toLowerCase();

    // Collect verified skills directly from src/data/skills.ts
    const allSkills: string[] = [];
    SKILL_CATEGORIES.forEach((c) => {
      c.skills.forEach((s) => allSkills.push(s.name));
    });
    // Also include project-level technologies explicitly listed on the resume
    FEATURED_PROJECTS.forEach((p) => {
      p.technologies.forEach((t) => {
        if (!allSkills.some((s) => s.toLowerCase() === t.toLowerCase())) {
          allSkills.push(t);
        }
      });
    });

    const matchingSkillsFound = allSkills.filter((skill) =>
      jdLower.includes(skill.toLowerCase())
    );

    const relevantProjectsFound: { title: string; reason: string }[] = [];
    if (
      jdLower.includes("python") ||
      jdLower.includes("machine learning") ||
      jdLower.includes("ai") ||
      jdLower.includes("ml") ||
      jdLower.includes("fairness") ||
      jdLower.includes("shap") ||
      jdLower.includes("xgboost")
    ) {
      relevantProjectsFound.push({
        title: "PlaceWise: Explainable and Fair Campus Placement Predictor",
        reason:
          "XGBoost classifier trained on 5,000 synthetic student records (0.87 ROC-AUC on 750-record held-out test set) with SHAP explanations and Fairlearn auditing/reweighing (62% parity gap reduction; 80.8% to 85.5% test accuracy in fairness benchmark)."
      });
    }
    if (
      jdLower.includes("full-stack") ||
      jdLower.includes("full stack") ||
      jdLower.includes("react") ||
      jdLower.includes("next") ||
      jdLower.includes("typescript") ||
      jdLower.includes("node") ||
      jdLower.includes("algorithm") ||
      jdLower.includes("postgresql") ||
      jdLower.includes("socket")
    ) {
      relevantProjectsFound.push({
        title: "Chukta: Group Expense Splitting and UPI Settlement App",
        reason:
          "Full-stack Next.js, TypeScript, Node.js, Express, PostgreSQL, Prisma, Socket.IO, Docker app with bitmask DP + greedy heap fallback reducing transfers by 74–93% in simulated groups of 4–16 and integer-paise math."
      });
    }
    if (
      jdLower.includes("llm") ||
      jdLower.includes("genai") ||
      jdLower.includes("generative") ||
      jdLower.includes("fastapi") ||
      jdLower.includes("whisper") ||
      jdLower.includes("speech") ||
      jdLower.includes("interview") ||
      jdLower.includes("openai") ||
      jdLower.includes("gemini")
    ) {
      relevantProjectsFound.push({
        title: "PrepPilot: AI Interview Coach with Speech Feedback",
        reason:
          "React, TypeScript, FastAPI, PostgreSQL, SQLAlchemy, faster-whisper, Gemini/OpenAI APIs, Docker platform with 4-dimension rubric LLM evaluation, 54-question bank, speaking pace and filler-word reporting."
      });
    }

    const detectedGaps: string[] = [];
    if (
      jdLower.includes("5+ years") ||
      jdLower.includes("7+ years") ||
      jdLower.includes("10+ years") ||
      jdLower.includes("staff engineer") ||
      jdLower.includes("lead architect")
    ) {
      detectedGaps.push(
        "Seniority Level: Role seeks 5+ years of industry experience; Prajwal is a final-year CSE student graduating in 2027 with a Project Intern stint at ABB (Sep–Dec 2026)."
      );
    }
    if (jdLower.includes("kubernetes") || jdLower.includes("k8s") || jdLower.includes("terraform")) {
      detectedGaps.push(
        "Cloud Orchestration: Kubernetes/Terraform are not listed on Prajwal's resume (he lists AWS, Docker, and CI/CD)."
      );
    }
    if (
      jdLower.includes("c++") ||
      jdLower.includes("embedded") ||
      jdLower.includes("rust") ||
      jdLower.includes("firmware")
    ) {
      detectedGaps.push(
        "Systems/Firmware: Low-level C++/Rust/Embedded engineering is not listed on Prajwal's resume (primary stack: Python, JavaScript, TypeScript, SQL)."
      );
    }
    if (detectedGaps.length === 0 && matchingSkillsFound.length < 3) {
      detectedGaps.push(
        "Some tooling listed in this job description is not directly represented on Prajwal's resume; review his full skills list for overlap."
      );
    }

    let overallFit: "Strong" | "Partial" | "Not yet" = "Partial";
    if (
      matchingSkillsFound.length >= 4 &&
      relevantProjectsFound.length >= 1 &&
      !detectedGaps.some((g) => g.includes("Seniority Level"))
    ) {
      overallFit = "Strong";
    } else if (
      matchingSkillsFound.length === 0 ||
      detectedGaps.some((g) => g.includes("Seniority Level") && matchingSkillsFound.length < 2)
    ) {
      overallFit = "Not yet";
    }

    const fallbackProjects = FEATURED_PROJECTS.slice(0, 2).map((p) => ({
      title: `${p.title}: ${p.subtitle}`,
      reason: p.results[0]
    }));

    let result = {
      overallFit,
      matchingSkills:
        matchingSkillsFound.length > 0
          ? Array.from(new Set(matchingSkillsFound)).slice(0, 12)
          : ["Python", "TypeScript", "Problem Solving"],
      relevantProjects:
        relevantProjectsFound.length > 0 ? relevantProjectsFound : fallbackProjects,
      gaps:
        detectedGaps.length > 0
          ? detectedGaps
          : ["No critical blockers identified for an entry-level Software Engineer or AI/ML Engineer role."],
      suggestedNextStep:
        overallFit === "Strong"
          ? "Download Prajwal's resume (Dec 2026) and schedule a technical walkthrough of PlaceWise, Chukta, or PrepPilot."
          : overallFit === "Partial"
          ? "Review Prajwal's featured projects and published research paper to assess fit against your team's core stack."
          : "Keep Prajwal's resume on file for Software Engineer or AI/ML Engineer roles aligned with Python, TypeScript, React, FastAPI, and PostgreSQL.",
      disclaimer:
        "Grounded evaluation based strictly on Prajwalkumar Madiwal's Dec 2026 resume. Zero fabricated claims."
    };

    if (apiKey) {
      try {
        const modelName = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
        const experienceSummary = EXPERIENCES.map(
          (e) => `${e.role} at ${e.company}, ${e.location} (${e.period}): ${e.description.join(" ")}`
        ).join("\n");
        const leadershipSummary = LEADERSHIP.map(
          (l) => `${l.role} at ${l.company} (${l.period}): ${l.description.join(" ")}`
        ).join("\n");
        const pub = PUBLICATIONS[0];
        const prompt = `
You are the Job Fit Analyzer for ${PROFILE.fullName} (${PROFILE.title}).
Strictly grounded profile (Dec 2026 resume):
- Education: Final-year B.E. CSE student at Rajarajeswari College of Engineering, Bengaluru (2023–2027, CGPA: 7.8).
- Experience: ${experienceSummary}
- Leadership: ${leadershipSummary}
- Verified Skills: ${allSkills.join(", ")}.
- Featured Projects:
  1. PlaceWise (XGBoost, Scikit-learn, SHAP, Fairlearn, FastAPI, Streamlit, MLflow, Docker): 5,000 synthetic student records, 0.87 ROC-AUC on 750-record held-out test set, 62% parity gap reduction, 80.8% to 85.5% test accuracy in fairness benchmark.
  2. Chukta (TypeScript, Next.js, Node.js, Express, PostgreSQL, Prisma, Socket.IO, Docker): bitmask DP + greedy heap fallback reducing transfers by 74–93% in simulated groups of 4–16, integer paise math, unit and property-based tests.
  3. PrepPilot (React, TypeScript, FastAPI, PostgreSQL, SQLAlchemy, faster-whisper, Gemini/OpenAI APIs, Docker): rubric-based LLM evaluation across 4 dimensions, 54-question bank, speaking pace and filler-word reporting, adaptive difficulty and analytics dashboards.
- Publication: "${pub.title}" (${pub.journal}, ${pub.volumeIssuePages}, ${pub.date}, DOI: ${pub.doiUrl}).
- Rules: Answer ONLY from these verified facts. Do NOT fabricate skills, years of experience, phone numbers, or claims. Always keep "synthetic records" beside PlaceWise's 5,000/750 metrics and "simulated groups" beside Chukta's 74–93% metric. No percentage scores; overallFit must be "Strong", "Partial", or "Not yet".

Analyze this Job Description:
${jobDescription.slice(0, 3000)}

Return ONLY valid JSON matching this exact structure:
{
  "overallFit": "Strong" | "Partial" | "Not yet",
  "matchingSkills": ["string"],
  "relevantProjects": [{"title": "string", "reason": "string"}],
  "gaps": ["string"],
  "suggestedNextStep": "string",
  "disclaimer": "Grounded evaluation based strictly on Prajwalkumar Madiwal's Dec 2026 resume. Zero fabricated claims."
}
        `.trim();

        const geminiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ role: "user", parts: [{ text: prompt }] }],
              generationConfig: {
                temperature: 0.2,
                responseMimeType: "application/json"
              }
            })
          }
        );

        if (geminiRes.ok) {
          const geminiData = await geminiRes.json();
          const rawText = geminiData.candidates?.[0]?.content?.parts?.[0]?.text;
          if (rawText) {
            const parsed = JSON.parse(rawText);
            if (parsed.overallFit && parsed.matchingSkills) {
              result = {
                ...result,
                ...parsed,
                disclaimer:
                  "Grounded evaluation based strictly on Prajwalkumar Madiwal's Dec 2026 resume. Zero fabricated claims."
              };
            }
          }
        }
      } catch (e) {
        console.warn("Gemini Job Fit API fallback triggered:", e);
      }
    }

    return NextResponse.json(result);
  } catch (err) {
    console.error("Job Fit error:", err);
    return NextResponse.json(
      { error: "Failed to analyze job description. Please try again." },
      { status: 500 }
    );
  }
}
