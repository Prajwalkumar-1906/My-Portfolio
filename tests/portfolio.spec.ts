import { test, expect } from "@playwright/test";

test.describe("Portfolio E2E & Resume Alignment Tests", () => {
  test("1. Welcome Gate loads with SSR content and transitions to /who", async ({ page, request }) => {
    // Verify SSR HTML on "/" includes name, headline, summary, and resume/GitHub/LinkedIn links
    const ssrRes = await request.get("/");
    expect(ssrRes.status()).toBe(200);
    const ssrHtml = await ssrRes.text();
    expect(ssrHtml).toContain("Prajwalkumar Madiwal");
    expect(ssrHtml).toContain("Software Engineer | AI/ML Engineer");
    expect(ssrHtml).toContain("Final-year Computer Science Engineering student (2027)");
    expect(ssrHtml).toContain("/resumes/Prajwalkumar_Madiwal_Resume.pdf");
    expect(ssrHtml).toContain("https://github.com/Prajwalkumar-1906");
    expect(ssrHtml).toContain("https://www.linkedin.com/in/prajwalkumarm/");
    expect(ssrHtml).toContain("https://prajwalkumar-portfolio.vercel.app");
    expect(ssrHtml).not.toContain("76762");
    expect(ssrHtml).not.toContain("prajwalkumar-madiwal.vercel.app");
    expect(ssrHtml).not.toContain("Netflix-grade");
    expect(ssrHtml).not.toContain("World-class");

    await page.goto("/");
    await expect(page.locator("h1")).toContainText("PRAJWALKUMAR MADIWAL");

    const enterBtn = page.getByRole("button", { name: /ENTER/i });
    await expect(enterBtn).toBeVisible({ timeout: 6000 });
    await enterBtn.click();

    await page.waitForURL("**/who", { timeout: 10000 });
    await expect(page.getByRole("heading", { name: /WHO'S WATCHING\?/i })).toBeVisible();

    await expect(page.getByText("RECRUITER", { exact: true })).toBeVisible();
    await expect(page.getByText("JUST BROWSING", { exact: true })).toBeVisible();
    await expect(page.getByText("BOOK A SESSION", { exact: true })).toBeVisible();
    await expect(page.getByText("NETWORKER", { exact: true })).toBeVisible();
  });

  test("2. Deep links bypass Welcome Gate and show resume-aligned content", async ({ page }) => {
    await page.goto("/recruiter");
    await expect(page.locator("h1")).toContainText("Prajwalkumar Madiwal");
    await expect(page.getByText("Software Engineer | AI/ML Engineer").first()).toBeVisible();
    await expect(page.getByText("Project Intern @ ABB (Sep–Dec 2026)").first()).toBeVisible();

    await page.goto("/browse");
    await expect(page.locator("h1")).toContainText("Explore The Show");
    await expect(page.getByText("Beyond the Code: Values & Service")).toBeVisible();

    await page.goto("/sessions");
    await expect(page.getByText(/REQUEST A CUSTOM SESSION QUOTE/i)).toBeVisible();

    await page.goto("/network");
    await expect(page.locator("h1")).toContainText("Let's Connect");

    await page.goto("/?skip=1");
    await page.waitForURL("**/who", { timeout: 8000 });
    await expect(page.getByRole("heading", { name: /WHO'S WATCHING\?/i })).toBeVisible();
  });

  test("3. Social links match verified URLs on /network", async ({ page }) => {
    await page.goto("/network");

    const igLink = page.locator('a[href="https://www.instagram.com/foreverprajwalkumar/"]').first();
    await expect(igLink).toBeVisible();
    await expect(igLink).toHaveAttribute("target", "_blank");
    await expect(igLink).toHaveAttribute("rel", /noopener/);

    const xLink = page.locator('a[href="https://x.com/prajwalkumar_19"]').first();
    await expect(xLink).toBeVisible();
    await expect(xLink).toHaveAttribute("target", "_blank");

    const liLink = page.locator('a[href="https://www.linkedin.com/in/prajwalkumarm/"]').first();
    await expect(liLink).toBeVisible();

    const ghLink = page.locator('a[href="https://github.com/Prajwalkumar-1906"]').first();
    await expect(ghLink).toBeVisible();
  });

  test("4. Recruiter Page: Single Resume, Featured Projects, Publication, Leadership & Job Fit", async ({ page }) => {
    await page.goto("/recruiter");

    // Single resume & QR section
    await expect(page.getByText("RESUME & QR ACCESS")).toBeVisible();
    await expect(page.getByText("Dec 2026").first()).toBeVisible();
    await expect(page.locator('a[href="/resumes/Prajwalkumar_Madiwal_Resume.pdf"]').first()).toBeVisible();

    // Featured projects in order + qualifiers
    await expect(page.getByRole("heading", { name: "PlaceWise" }).first()).toBeVisible();
    await expect(page.getByRole("heading", { name: "Chukta" }).first()).toBeVisible();
    await expect(page.getByRole("heading", { name: "PrepPilot" }).first()).toBeVisible();
    await expect(page.getByText(/synthetic student records/i).first()).toBeVisible();
    await expect(page.getByText(/simulated groups/i).first()).toBeVisible();
    await expect(page.getByRole("heading", { name: "Other Projects" })).toBeVisible();

    // Publication with DOI link
    await expect(page.getByRole("heading", { name: "PUBLICATION" })).toBeVisible();
    await expect(
      page.locator('a[href="https://doi.org/10.5281/zenodo.25590449"]').first()
    ).toBeVisible();

    // Leadership
    await expect(page.getByRole("heading", { name: "LEADERSHIP" })).toBeVisible();
    await expect(page.getByText(/Dream Den Club \(CSE\), RRCE/i).first()).toBeVisible();
    await expect(page.getByText(/Coding Club, RRCE/i).first()).toBeVisible();

    // Old values must not appear
    const bodyText = await page.locator("body").innerText();
    expect(bodyText).not.toContain("Data & Business Analyst");
    expect(bodyText).not.toContain("Season 2");
    expect(bodyText).not.toContain("76762");

    // Job Fit Analyzer
    await expect(page.getByText("JOB FIT ANALYZER")).toBeVisible();
    const textarea = page.locator("#jd-input");
    await textarea.fill("Seeking a Software Engineer with TypeScript, React, Next.js, Python, FastAPI and PostgreSQL experience.");
    await page.getByRole("button", { name: /Run Job Fit Analysis/i }).click();
    await expect(page.getByText(/Fit Assessment:/i)).toBeVisible({ timeout: 15000 });
    await expect(page.getByText(/Matching Skills & Stacks/i)).toBeVisible();
  });

  test("5. Speaker Session: Multi-step Quote Wizard", async ({ page }) => {
    await page.goto("/sessions");
    await expect(page.getByText(/REQUEST A CUSTOM SESSION QUOTE/i)).toBeVisible();

    const sessionCard = page.locator("#quote-section button").filter({ hasText: "Generative AI" }).first();
    await sessionCard.click();
    await page.getByRole("button", { name: /Continue/i }).click();

    await page.getByRole("button", { name: /Engineering & Computer Science Students/i }).click();
    await page.getByRole("button", { name: /Continue/i }).click();

    await page.locator("#qw-institution").fill("Rajarajeswari College of Engineering");
    await page.locator("#qw-city").fill("Bengaluru, Karnataka");
    await page.getByRole("button", { name: /Continue/i }).click();

    await page.getByRole("button", { name: /Continue/i }).click();

    await page.locator("#qw-name").fill("Prof. Testing User");
    await page.locator("#qw-email").fill("test.organizer@domain.edu");

    const dispatched = page.getByText(/Quote Request Dispatched!/i);
    if (!(await dispatched.isVisible())) {
      const continueBtn = page.getByRole("button", { name: /Continue/i });
      if (await continueBtn.isVisible()) await continueBtn.click();
      const submitBtn = page.getByRole("button", { name: /Submit Official Quote Request/i });
      if (await submitBtn.isVisible()) await submitBtn.click();
    }

    await expect(page.getByText(/Quote Request Dispatched!/i)).toBeVisible({ timeout: 10000 });
  });

  test("6. vCard API returns valid .vcf without phone number", async ({ request }) => {
    const response = await request.get("/api/vcard");
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("text/vcard");

    const vcfText = await response.text();
    expect(vcfText).toContain("BEGIN:VCARD");
    expect(vcfText).toContain("FN:Prajwalkumar Madiwal");
    expect(vcfText).toContain("TITLE:Software Engineer | AI/ML Engineer");
    expect(vcfText).toContain("EMAIL;TYPE=INTERNET,PREF:pkm.digi@gmail.com");
    expect(vcfText).toContain("https://prajwalkumar-portfolio.vercel.app");
    expect(vcfText).toContain("https://www.linkedin.com/in/prajwalkumarm/");
    expect(vcfText).toContain("https://github.com/Prajwalkumar-1906");
    expect(vcfText).not.toContain("TEL");
    expect(vcfText).not.toContain("76762");
    expect(vcfText).toContain("END:VCARD");
  });

  test("7. Chatbot API grounding, publication, and fallback behavior", async ({ request }) => {
    const eduRes = await request.post("/api/chat", {
      data: { message: "What college does Prajwal attend and what is his CGPA?" }
    });
    expect(eduRes.status()).toBe(200);
    const eduData = await eduRes.json();
    expect(eduData.reply).toContain("Rajarajeswari College of Engineering");
    expect(eduData.reply).toContain("7.8");

    const pubRes = await request.post("/api/chat", {
      data: { message: "Tell me about his published research paper" }
    });
    expect(pubRes.status()).toBe(200);
    const pubData = await pubRes.json();
    expect(pubData.reply).toContain("10.5281/zenodo.25590449");

    const unknownRes = await request.post("/api/chat", {
      data: { message: "What is his favorite pizza topping and secret password?" }
    });
    expect(unknownRes.status()).toBe(200);
    const unknownData = await unknownRes.json();
    expect(unknownData.reply).toContain("pkm.digi@gmail.com");
  });

  test("8. Contact API validation and submission", async ({ request }) => {
    const failRes = await request.post("/api/contact", {
      data: { name: "A", email: "not-an-email", purpose: "hire", message: "short" }
    });
    expect(failRes.status()).toBe(400);

    const successRes = await request.post("/api/contact", {
      data: {
        name: "Recruiter Alice",
        email: "alice@techcorp.com",
        purpose: "hire",
        message: "Hello Prajwal, reviewing your profile for an AI/ML Engineer position."
      }
    });
    expect(successRes.status()).toBe(200);
    const successData = await successRes.json();
    expect(successData.success).toBe(true);

    const getRes = await request.get("/api/contact");
    expect(getRes.status()).toBe(200);
    const getData = await getRes.json();
    expect(getData.success).toBe(true);
    expect(Array.isArray(getData.messages)).toBe(true);
  });

  test("9. Cinematic Logo & Entrance Portrait rendering", async ({ page }) => {
    await page.goto("/");
    const portraitImg = page.locator('img[src*="gate_portrait.webp"]');
    await expect(portraitImg).toBeVisible({ timeout: 8000 });

    const logoText = page.locator("header").getByText("PRAJWAL", { exact: true });
    await expect(logoText).toBeVisible();

    await page.goto("/who");
    const whoHeading = page.getByRole("heading", { name: /WHO'S WATCHING\?/i });
    await expect(whoHeading).toBeVisible();

    const whoLogo = page.locator("header").getByText("PRAJWAL", { exact: true });
    await expect(whoLogo).toBeVisible();

    const logoBox = await whoLogo.boundingBox();
    const headingBox = await whoHeading.boundingBox();
    expect(logoBox).not.toBeNull();
    expect(headingBox).not.toBeNull();
    if (logoBox && headingBox) {
      expect(logoBox.y + logoBox.height).toBeLessThanOrEqual(headingBox.y);
    }
  });

  test("10. Ask Srushti Chatbot UI", async ({ page }) => {
    await page.goto("/browse");
    const launcherBtn = page.getByRole("button", { name: /Ask Srushti AI Assistant/i });
    await expect(launcherBtn).toBeVisible({ timeout: 8000 });
    await launcherBtn.click();

    const dialog = page.getByRole("dialog", { name: /AI Concierge/i });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText("ASK SRUSHTI")).toBeVisible();
  });

  test("11. /api/tts endpoint security, length limits, and fallback behavior", async ({ request }) => {
    const oversizeRes = await request.post("/api/tts", {
      data: { text: "A".repeat(601), lang: "en-IN" }
    });
    expect(oversizeRes.status()).toBe(400);

    const crossOriginRes = await request.post("/api/tts", {
      headers: { origin: "https://malicious-external-site.com" },
      data: { text: "Hello", lang: "en-IN" }
    });
    expect(crossOriginRes.status()).toBe(403);

    const normalRes = await request.post("/api/tts", {
      data: { text: "Hello from Srushti", lang: "en-IN" }
    });
    if (normalRes.status() === 503) {
      const data = await normalRes.json();
      expect(data.fallback).toBe("browser");
    } else {
      expect([200, 429]).toContain(normalRes.status());
    }
  });

  test("12. Voice Assistant UI & disclosure modal", async ({ page }) => {
    await page.goto("/browse");
    await page.getByRole("button", { name: /Ask Srushti AI Assistant/i }).click();
    const dialog = page.getByRole("dialog", { name: /AI Concierge/i });
    await expect(dialog.getByText(/AI-generated voice of Srushti/i)).toBeVisible();

    await dialog.getByLabel(/View synthetic voice disclosure/i).click();
    await expect(page.getByText(/SYNTHETIC VOICE DISCLOSURE/i)).toBeVisible();
    await page.getByRole("button", { name: /Understood/i }).click();

    await dialog.getByTitle(/Voice Settings/i).click();
    await expect(dialog.getByText("0.9x")).toBeVisible();
    await expect(dialog.getByText("1x")).toBeVisible();
    await expect(dialog.getByText("1.15x")).toBeVisible();
  });

  test("13. Security check: API keys never exposed in client HTML", async ({ page }) => {
    await page.goto("/browse");
    const htmlContent = await page.content();
    expect(htmlContent).not.toContain("ELEVENLABS_API_KEY");
    expect(htmlContent).not.toContain("xi-api-key");
  });
});
