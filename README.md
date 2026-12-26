# Prajwalkumar Madiwal — Portfolio

Interactive Next.js + TypeScript portfolio for **Prajwalkumar Madiwal** (`Software Engineer | AI/ML Engineer`), aligned with [public/resumes/Prajwalkumar_Madiwal_Resume.pdf](public/resumes/Prajwalkumar_Madiwal_Resume.pdf) (Last Updated: Dec 2026).

## Live Site
- Portfolio: https://prajwalkumar-portfolio.vercel.app
- LinkedIn: https://www.linkedin.com/in/prajwalkumarm/ (10,000+ followers)
- GitHub: https://github.com/Prajwalkumar-1906
- Publication DOI: https://doi.org/10.5281/zenodo.25590449

## Key Routes
- `/` — Welcome Gate (server-renders name, headline, summary, and resume/GitHub/LinkedIn links)
- `/who` — Profile switcher
- `/recruiter` — Experience (ABB Project Intern, Sep–Dec 2026), Featured Projects (PlaceWise, Chukta, PrepPilot), Other Projects, Publication, Leadership, Job Fit Analyzer, single Resume PDF & QR access, Skills, Education, Certifications, Achievements
- `/browse` — Visual journey, highlights, projects, publication, and community overview
- `/sessions` — Public speaking, workshops, bios, and quote wizard
- `/network` — Verified socials, leadership & communities, guestbook
- `/contact` — Direct messaging form
- `/privacy` — Privacy policy (Last Updated: Dec 2026)

## Environment Variables
Copy `.env.example` to `.env.local` and configure as needed:

```bash
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-3.5-flash-lite
```

The chatbot (`/api/chat`) and Job Fit Analyzer (`/api/job-fit`) use `GEMINI_MODEL` (defaulting to `gemini-3.5-flash-lite`) with grounded fallbacks sourced from `src/data/knowledge.json`, `src/data/projects.ts`, and `src/data/skills.ts`.

## Scripts
```bash
npm run dev
npm run lint
npm run build
npm test
```
