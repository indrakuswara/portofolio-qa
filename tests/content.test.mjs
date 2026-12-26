import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const content = JSON.parse(
  readFileSync(new URL("../src/content.json", import.meta.url), "utf8")
);

test("header states the verified identity", () => {
  assert.equal(content.name, "Indra Kuswara");
  assert.equal(content.role, "QA Engineer");
  assert.equal(content.location, "Bekasi, Indonesia");
});

test("about carries the verified numbers", () => {
  assert.match(content.about, /7\+ years/);
  assert.match(content.about, /team of 7 QA engineers/);
  assert.match(content.about, /Together with my team, I built end-to-end automation suites/);
  assert.match(content.about, /took 4 hours manually now runs in \*\*under 1 hour\*\*/);
  assert.match(content.about, /automation covering 95% of features/);
  assert.match(content.about, /51 critical features/);
  assert.match(content.about, /data validation across databases and ETL pipelines/);
  assert.match(content.about, /UAT directly with enterprise clients/);
  assert.match(content.about, /root cause analysis from production data/);
});

test("experience lists all four roles with detailed bullets", () => {
  assert.equal(content.experience.length, 4);
  const companies = content.experience.map((e) => e.company).join(" | ");
  assert.match(companies, /Advotics/);
  assert.match(companies, /Narasi\.tv/);
  assert.match(companies, /Moladin/);
  assert.equal(content.experience[0].period, "Jan 2021 - Present");
  for (const job of content.experience) {
    assert.ok(job.bullets.length >= 3, `too few bullets: ${job.title}`);
  }
  const allBullets = content.experience.flatMap((e) => e.bullets).join(" ");
  assert.match(allBullets, /51 critical features/);
  assert.match(allBullets, /100% of critical issues/);
  assert.match(allBullets, /WMS, DMS, ARM, Fleet/);
});

test("tools and skills sections are populated", () => {
  const evidencedTools = [
    "Playwright", "Selenium", "Katalon Studio", "Postman", "k6", "JMeter", "Jira",
    "Trello", "ClickUp", "GitHub Actions", "GitLab", "Git", "MySQL", "PostgreSQL",
    "MongoDB", "SQLite", "Firebase Crashlytics", "Chucker", "Microsoft Excel",
  ];
  assert.deepEqual(
    [...content.tools].sort(),
    [...evidencedTools].sort(),
    "tools must be exactly the evidenced set, nothing fabricated"
  );
  assert.ok(content.techSkills.some((s) => /TypeScript/.test(s)));
  assert.ok(content.techSkills.some((s) => /contract testing/i.test(s)));
  assert.ok(content.techSkills.some((s) => /AI-assisted development/.test(s)));
  assert.ok(content.techSkills.some((s) => /Prompt engineering/.test(s)));
  assert.ok(content.techSkills.includes("Agile/Scrum"));
  assert.ok(content.techSkills.includes("Gherkin"));
  assert.ok(content.techSkills.includes("SQL"));
  assert.ok(content.softSkills.length >= 3);
});

test("projects carry the verified numbers, without investigation tags", () => {
  assert.equal(content.projects.length, 6);
  const [ujicatat, agents, deploy, pact, api, sauce] = content.projects;
  assert.deepEqual(content.projects.map((p) => p.title), [
    "UjiCatat",
    "AI QA Agents",
    "Deploy Validation Automation",
    "Contract Testing with Pact",
    "API Testing + k6 Performance",
    "SauceDemo E2E Automation",
  ], "rarest personal projects lead, SauceDemo last");
  assert.match(sauce.body, /78 test cases/);
  assert.match(sauce.body, /233 assertions/);
  assert.match(sauce.body, /3 browsers/);
  assert.equal(sauce.url, "https://github.com/indrakuswara/saucedemo-automation");
  assert.match(api.body, /28 .*API tests/);
  assert.match(api.body, /5 performance scenarios/);
  assert.equal(api.url, "https://github.com/indrakuswara/api-testing-k6");
  assert.equal(deploy.url, "https://github.com/indrakuswara/perpustakaan-shalawat");
  assert.match(deploy.body, /48 passed, 0 failed/);
  assert.match(deploy.body, /22 local-environment tests skipped in production by design/);
  assert.match(deploy.body, /63 screenshots/);
  assert.equal(pact.url, "https://github.com/indrakuswara/contract-testing-pact");
  assert.match(pact.body, /2 interactions/);
  assert.match(pact.body, /contract verification passing in about/);
  assert.match(pact.body, /2\.4 seconds/);
  assert.ok(!("url" in ujicatat), "no direct app link on the homepage card");
  assert.match(ujicatat.body, /recording and running test cases/);
  assert.doesNotMatch(ujicatat.body, /automation|smoke|every deploy/i);
  assert.match(ujicatat.tools, /Next\.js, TypeScript, PostgreSQL/);
  assert.equal(agents.url, "https://github.com/indrakuswara/ai-qa-agents");
  assert.match(agents.tools, /Muse, Playwright, TypeScript, Markdown playbooks/);
  assert.match(agents.body, /human-gated/);
  assert.match(agents.body, /8 generated tests/);
  assert.match(agents.body, /5 passed, 3 failed/);
  assert.match(agents.body, /6 passed, 2 failed/);
  assert.doesNotMatch(JSON.stringify(agents), /100% automated|automation report/i);
  assert.match(deploy.tools, /Playwright, TypeScript, GitHub Actions/);
  assert.match(pact.tools, /Pact, TypeScript/);
  assert.match(api.tools, /TypeScript, Zod, k6/);
  assert.match(sauce.tools, /Playwright, TypeScript, GitHub Actions/);
  for (const project of content.projects) {
    assert.ok(!("tag" in project), `tag should be gone: ${project.title}`);
  }
});

test("samples showcase four QA artifacts", () => {
  assert.equal(content.samples.length, 4);
  const slugs = content.samples.map((s) => s.slug);
  assert.deepEqual(slugs, ["test-plan", "test-cases", "bug-report", "checklist"]);
  for (const sample of content.samples) {
    assert.ok(sample.title.length > 0);
    assert.ok(sample.summary.length > 0);
    assert.ok(sample.blocks.length >= 3, `too few blocks: ${sample.slug}`);
    const first = sample.blocks[0];
    assert.equal(first.type, "p", `first block must be the sample label: ${sample.slug}`);
    assert.match(first.text, /Sample/, `sample not labeled: ${sample.slug}`);
    assert.match(first.text, /UjiCatat/, `sample source not named: ${sample.slug}`);
    for (const block of sample.blocks) {
      assert.ok(
        ["h", "p", "list", "table"].includes(block.type),
        `unknown block type in ${sample.slug}: ${block.type}`
      );
      if (block.type === "table") {
        for (const row of block.rows) {
          assert.equal(row.length, block.head.length, `ragged table row in ${sample.slug}`);
        }
      }
    }
  }
  assert.ok(!JSON.stringify(content.samples).includes("SauceDemo"), "samples must use UjiCatat, not SauceDemo");
  const cases = content.samples.find((s) => s.slug === "test-cases");
  const table = cases.blocks.find((b) => b.type === "table");
  assert.ok(table && table.rows.length === 10, "test cases table must hold exactly 10 rows");
});

test("philosophy is present, target line removed", () => {
  assert.match(content.philosophy.quote, /If you are kind to others/);
  assert.ok(!("target" in content), "target field should be removed");
  assert.ok(
    !JSON.stringify(content).includes("Next target"),
    "target sentence should be gone from content"
  );
});

const sourceFiles = [
  "../src/app/page.tsx",
  "../src/app/layout.tsx",
  "../src/app/samples/[slug]/page.tsx",
].map((path) => readFileSync(new URL(path, import.meta.url), "utf8"));

test("copy passes the No AI Slop filter", () => {
  const all = JSON.stringify(content) + sourceFiles.join("\n");
  assert.ok(!all.includes("—"), "em dash found in content or page source");
  assert.ok(!all.includes("Not just"), "binary contrast found in content");
});

test("page is a clean document: CV link kept, mascot hero gone", () => {
  const page = readFileSync(new URL("../src/app/page.tsx", import.meta.url), "utf8");
  assert.match(page, /href="\/IndraKuswara_CV\.pdf"/);
  assert.ok(!page.includes("Indra_Kuswara_CV_ATS.pdf"), "old CV filename still linked");
  assert.ok(!page.includes("mascot"), "mascot should not be on the clean document page");
  assert.ok(
    existsSync(new URL("../public/IndraKuswara_CV.pdf", import.meta.url)),
    "renamed CV PDF missing from public/"
  );
});

test("L text-first palette: paper, ink, rust, Georgia, narrow column", () => {
  const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
  assert.match(css, /^a \{[^}]*color: var\(--text\)/m);
  for (const token of ["#f6f1e6", "#211d18", "#b4552d", "#8f3d1c", "#efe3cf", "Georgia", "max-width: 680px"]) {
    assert.ok(css.toLowerCase().includes(token.toLowerCase()), `palette token missing from css: ${token}`);
  }
  assert.match(css, /\.mono \{[^}]*box-shadow: 3px 3px 0/s, "framed monogram with offset shadow");
  assert.match(css, /\.lede::first-letter/, "drop cap on the lede");
  assert.match(css, /counter\(section, decimal-leading-zero\)/, "numbered sections");
  assert.ok(!/\.pull\b/.test(css), "pull metric css removed with repeated metric line");
  assert.ok(
    existsSync(new URL("../src/app/icon.png", import.meta.url)),
    "tab icon missing"
  );
  assert.ok(
    existsSync(new URL("../src/app/apple-icon.png", import.meta.url)),
    "apple icon missing"
  );
  const layout = readFileSync(new URL("../src/app/layout.tsx", import.meta.url), "utf8");
  assert.match(layout, /images: \["\/og-preview\.png"\]/);
  assert.ok(!layout.includes("mascot"), "mascot should not be the link preview");
  assert.ok(
    existsSync(new URL("../public/og-preview.png", import.meta.url)),
    "og preview image missing from public/"
  );
});

test("work projects carry the approved Mokas entry, no period or job title", () => {
  assert.equal(content.workProjects.length, 6);
  const mokas = content.workProjects.find((p) => p.title === "Mokas (Motor Bekas)");
  assert.equal(content.workProjects[5].title, "Mokas (Motor Bekas)", "oldest work project goes last");
  assert.equal(mokas.title, "Mokas (Motor Bekas)");
  assert.equal(mokas.company, "PT Moladin Digital Indonesia");
  assert.ok(!("period" in mokas), "work projects show no period");
  assert.ok(!("role" in mokas), "work projects show no job title");
  const text = mokas.bullets.join(" ");
  assert.match(text, /new Moladin product/);
  assert.match(text, /brainstorming/);
  assert.match(text, /OLX/);
  assert.match(text, /UAT/);
  assert.match(text, /Result: the new product shipped/);
  assert.match(mokas.tools, /Jira/);
  const page = readFileSync(new URL("../src/app/page.tsx", import.meta.url), "utf8");
  assert.ok(!page.includes("<h2>Work Projects</h2>"), "work projects moved off homepage");
  assert.ok(!page.includes("<h2>Personal Projects</h2>"), "personal projects moved off homepage");
  const nav = readFileSync(new URL("../src/lib/nav.tsx", import.meta.url), "utf8");
  assert.match(nav, /href="\/work-projects"/, "nav links to work projects page");
  assert.match(nav, /href="\/personal-projects"/, "nav links to personal projects page");
  const workPage = readFileSync(new URL("../src/app/work-projects/page.tsx", import.meta.url), "utf8");
  assert.match(workPage, /<h1>Work Projects<\/h1>/);
  assert.match(workPage, /content\.workProjects\.map/);

  const tracking = content.workProjects.find((p) => p.title === "Real-Time Location Tracking");
  assert.equal(tracking.title, "Real-Time Location Tracking");
  assert.equal(tracking.company, "PT Advotics Teknologi Global");
  assert.ok(!("period" in tracking), "work projects show no period");
  assert.ok(!("role" in tracking), "work projects show no job title");
  const trackingText = tracking.bullets.join(" ");
  assert.match(trackingText, /real devices against Android emulators/);
  assert.match(trackingText, /battery drain and overheating/);
  assert.match(trackingText, /exported the app's SQLite database/);
  assert.match(trackingText, /killing the app/);
  assert.match(trackingText, /Result: features shipped in line with requirements, and post-release location gaps were traced/);
  assert.match(trackingText, /UAT/);
  assert.ok(!trackingText.includes("OLX"), "Mokas competitor line must not leak here");
  assert.match(tracking.tools, /SQLite/);

  const kpi = content.workProjects.find((p) => p.title === "Performance Management (KPI)");
  assert.deepEqual(content.workProjects.map((p) => p.title), [
    "Promotion",
    "Real-Time Location Tracking",
    "Supply Chain Automation Suite (WMS, DMS)",
    "Legacy-to-New UI Migration",
    "Performance Management (KPI)",
    "Mokas (Motor Bekas)",
  ], "work projects in the owner period order");
  assert.equal(kpi.title, "Performance Management (KPI)");
  assert.equal(kpi.company, "PT Advotics Teknologi Global");
  assert.ok(!("period" in kpi), "work projects show no period");
  assert.ok(!("role" in kpi), "work projects show no job title");
  const kpiText = kpi.bullets.join(" ");
  assert.match(kpiText, /ETL job that swept data across every 30 minutes/);
  assert.match(kpiText, /team of about 4 QA engineers/);
  assert.match(kpiText, /mandatory checks/);
  assert.match(kpiText, /reproduced each issue until the evidence matched/);
  assert.match(kpiText, /root cause analysis \(RCA\)/);
  assert.match(kpiText, /UAT with the client/);
  assert.match(kpiText, /Business Development team in preparing live data/);
  assert.match(kpiText, /timeline promised to the client was met/);
  assert.match(kpi.tools, /Postman/);

  const suite = content.workProjects.find((p) => p.title === "Supply Chain Automation Suite (WMS, DMS)");
  assert.equal(suite.company, "PT Advotics Teknologi Global");
  assert.ok(!("period" in suite), "work projects show no period");
  assert.ok(!("role" in suite), "work projects show no job title");
  const suiteText = suite.bullets.join(" ");
  assert.match(suiteText, /51 critical features automated/);
  assert.match(suiteText, /regression cut by \*\*75%\*\*, from 4 hours to \*\*under 1 hour\*\*/);
  assert.match(suiteText, /\*\*95% of features\*\* in new releases covered by automation/);
  assert.match(suiteText, /outside the release train/);
  assert.match(suiteText, /spearhead of our regression results/);
  assert.match(suite.tools, /Selenium, Gherkin, GitLab/);

  const narasi = content.workProjects.find((p) => p.title === "Legacy-to-New UI Migration");
  assert.equal(narasi.company, "Narasi.tv");
  assert.ok(!("period" in narasi), "work projects show no period");
  assert.ok(!("role" in narasi), "work projects show no job title");
  const narasiText = narasi.bullets.join(" ");
  assert.match(narasiText, /feature parity/);
  assert.match(narasiText, /ads implementation, page indexing, and scrolling/);
  assert.match(narasiText, /Jakarta regional election/);
  assert.match(narasiText, /ran manually on my local machine rather than in CI/);
  assert.match(narasi.tools, /Playwright, TypeScript, Gherkin, Postman, JMeter, MySQL, Google Analytics, Chrome DevTools/);
  assert.match(narasiText, /tested APIs with Postman and JMeter/);

  const promo = content.workProjects.find((p) => p.title === "Promotion");
  assert.equal(promo.company, "PT Advotics Teknologi Global");
  assert.ok(!("period" in promo), "work projects show no period");
  assert.ok(!("role" in promo), "work projects show no job title");
  const promoText = promo.bullets.join(" ");
  assert.match(promoText, /tiering, apply to order/);
  assert.match(promoText, /gift with purchase/);
  assert.match(promoText, /multiplication of minimum quantity versus apply only to minimum quantity/);
  assert.match(promoText, /calculated expected results for combined promotions by hand/);
  assert.match(promoText, /rounding configuration closed the calculation gap/);
  assert.match(promoText, /like contract testing but for calculations/);
  assert.match(promoText, /over 150 bugs found/);
  assert.match(content.education, /Universitas Gunadarma \(2012-2016\)/);
  const leadText = content.experience[0].bullets.join(" ");
  assert.match(leadText, /On every project, set the testing procedure and mandatory checks/);
  assert.match(leadText, /monthly one-on-ones/);
  assert.match(leadText, /QA hiring and onboarding/);
  assert.match(leadText, /hire or no-hire decision/);
  assert.match(leadText, /KPI metrics/);
  assert.match(leadText, /junior, mid-level, and senior/);
  assert.match(leadText, /Made the automation suite the regression reference/);
  assert.match(JSON.stringify(content.experience), /web, Android, and iOS/, "iOS evidence at Advotics");
  assert.match(narasiText, /web, Android, and iOS/, "iOS evidence at Narasi");
  assert.match(promoText, /\*\*over 150 bugs found\*\*/, "key numbers carry bold markers");
  const richSrc = readFileSync(new URL("../src/lib/rich.tsx", import.meta.url), "utf8");
  assert.match(richSrc, /<strong/, "rich helper renders bold markers as strong");
  assert.match(promo.tools, /Postman/);
  assert.match(narasiText, /Inspected network requests in browser DevTools/);
  assert.match(suiteText, /Fleet included in the DMS package at the time/);
});

test("copy is English only, no Indonesian filler words", () => {
  const all = (JSON.stringify(content) + sourceFiles.join("\n")).toLowerCase();
  for (const word of ["saya", "dengan", "yang", "dan ", "tahun", "pengalaman", "unduh"]) {
    assert.ok(!all.includes(word), `found Indonesian word: ${word}`);
  }
});

test("personal project pages: list, details with evidence, video only on UjiCatat", () => {
  const slugs = ["ujicatat", "ai-qa-agents", "deploy-validation", "contract-testing-pact", "api-testing-k6", "saucedemo-e2e"];
  assert.deepEqual(content.projects.map((p) => p.slug), slugs, "personal project slugs in order");
  for (const project of content.projects) {
    assert.ok(project.summary.length > 0, `summary missing: ${project.slug}`);
    assert.ok(Array.isArray(project.sections) && project.sections.length >= 2, `detail sections missing: ${project.slug}`);
    const shots = project.sections.filter((sec) => sec.img);
    assert.ok(shots.length >= 1, `evidence image missing: ${project.slug}`);
    for (const sec of shots) {
      assert.ok(sec.alt.length > 0 && sec.caption.length > 0, `alt/caption missing: ${project.slug}`);
      assert.ok(
        existsSync(new URL(`../public${sec.img}`, import.meta.url)),
        `evidence image missing from public/: ${sec.img}`
      );
    }
  }
  const listPage = readFileSync(new URL("../src/app/personal-projects/page.tsx", import.meta.url), "utf8");
  assert.match(listPage, /<h1>Personal Projects<\/h1>/);
  assert.match(listPage, /content\.projects\.map/);
  const detailPage = readFileSync(
    new URL("../src/app/personal-projects/[slug]/page.tsx", import.meta.url),
    "utf8"
  );
  assert.match(detailPage, /slug === "ujicatat" \? \(\s*<video/, "video only on UjiCatat detail");
  assert.match(detailPage, /generateStaticParams/);
  const worker = readFileSync(new URL("../worker.js", import.meta.url), "utf8");
  assert.match(worker, /"\/ujicatat"/, "old ujicatat route handled");
  assert.match(worker, /\/personal-projects\/ujicatat/, "old ujicatat route redirects to canonical detail");
  assert.ok(
    existsSync(new URL("../public/ujicatat/ujicatat-promo-v2.mp4", import.meta.url)),
    "ujicatat promo video published"
  );
  const allDetail = JSON.stringify(content.projects);
  assert.doesNotMatch(allDetail, /automation control room|Every deploy, validated/i);
  assert.ok(
    existsSync(new URL("../public/ujicatat/og-preview.jpg", import.meta.url)),
    "ujicatat og preview missing"
  );
});

test("every page carries the shared navbar", () => {
  const pages = [
    "../src/app/page.tsx",
    "../src/app/work-projects/page.tsx",
    "../src/app/personal-projects/page.tsx",
    "../src/app/personal-projects/[slug]/page.tsx",
    "../src/app/samples/[slug]/page.tsx",
  ];
  for (const path of pages) {
    const src = readFileSync(new URL(path, import.meta.url), "utf8");
    assert.match(src, /<Nav \/>/, `navbar missing: ${path}`);
  }
  const nav = readFileSync(new URL("../src/lib/nav.tsx", import.meta.url), "utf8");
  for (const href of ["/#about", "/#experience", "/#skills", "/work-projects", "/personal-projects", "/#samples", "/#contact"]) {
    assert.ok(nav.includes(`href="${href}"`), `nav link missing: ${href}`);
  }
});

test("personal project evidence images open in a popup", () => {
  const detail = readFileSync(
    new URL("../src/app/personal-projects/[slug]/page.tsx", import.meta.url),
    "utf8"
  );
  assert.match(detail, /<EvidenceImage/, "detail page uses popup evidence image");
  const comp = readFileSync(
    new URL("../src/lib/evidence-image.tsx", import.meta.url),
    "utf8"
  );
  assert.match(comp, /"use client"/);
  assert.match(comp, /<dialog/);
  assert.match(comp, /showModal/);
  assert.match(comp, /aria-label/);
});

test("every personal project detail carries a flowchart diagram", () => {
  for (const project of content.projects) {
    assert.ok(project.flowchart, `flowchart missing: ${project.slug}`);
    assert.equal(
      project.flowchart.src,
      `/personal-projects/${project.slug}/flowchart.svg`,
      `flowchart path: ${project.slug}`
    );
    assert.ok(project.flowchart.alt.length > 0, `flowchart alt missing: ${project.slug}`);
    assert.ok(project.flowchart.caption.length > 0, `flowchart caption missing: ${project.slug}`);
    assert.ok(
      existsSync(new URL(`../public${project.flowchart.src}`, import.meta.url)),
      `flowchart file missing from public/: ${project.flowchart.src}`
    );
  }
  const detail = readFileSync(
    new URL("../src/app/personal-projects/[slug]/page.tsx", import.meta.url),
    "utf8"
  );
  assert.match(detail, /project\.flowchart/, "detail page renders the flowchart");
  assert.match(detail, /The flow/, "flowchart has its own section");
  assert.match(
    detail,
    /className="flowchart-figure"/,
    "flowchart is wrapped in a size-constrained figure"
  );
  const css = readFileSync(
    new URL("../src/app/globals.css", import.meta.url),
    "utf8"
  );
  assert.match(
    css,
    /\.flowchart-figure\s*\{[^}]*max-width:\s*460px;[^}]*margin-inline:\s*auto;/s,
    "flowchart figure is capped at 460px and centered"
  );
});

test("philosophy quote lives only in the footer, on every page", () => {
  const chrome = readFileSync(new URL("../src/lib/chrome.tsx", import.meta.url), "utf8");
  assert.match(chrome, /content\.philosophy\.quote/, "footer quote component renders the philosophy");
  assert.match(chrome, /className="mono"/, "monogram component present");
  const pages = [
    "../src/app/page.tsx",
    "../src/app/work-projects/page.tsx",
    "../src/app/personal-projects/page.tsx",
    "../src/app/personal-projects/[slug]/page.tsx",
    "../src/app/samples/[slug]/page.tsx",
  ];
  for (const path of pages) {
    const src = readFileSync(new URL(path, import.meta.url), "utf8");
    assert.match(src, /<Monogram \/>/, `monogram missing: ${path}`);
    assert.match(src, /<FooterQuote \/>/, `footer quote missing: ${path}`);
    assert.ok(!src.includes("content.philosophy"), `philosophy must not render outside the footer: ${path}`);
    const footerAt = src.indexOf("<footer");
    assert.ok(footerAt > -1 && src.indexOf("<FooterQuote />") > footerAt, `quote must sit inside the footer: ${path}`);
  }
  const home = readFileSync(new URL("../src/app/page.tsx", import.meta.url), "utf8");
  assert.ok(!home.includes('className="philosophy"'), "philosophy moved out of About");
  assert.match(home, /less miserable/, "text-first statement headline on the front page");
  assert.ok(!home.includes('className="pull"'), "repeated pull metric removed from front page");
});

test("no teal or plain white left in css or flowchart svgs", () => {
  const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
  const banned = ["#0f766e", "#115e59", "#f0fdfa", "#cbd5d1", "#f4f7f7", "#ffffff", "#fff;", "#fff)", "teal"];
  for (const token of banned) {
    assert.ok(!css.toLowerCase().includes(token), `old palette token in css: ${token}`);
  }
  for (const project of content.projects) {
    const svg = readFileSync(new URL(`../public${project.flowchart.src}`, import.meta.url), "utf8");
    for (const token of banned) {
      assert.ok(!svg.toLowerCase().includes(token), `old palette token in ${project.slug} flowchart: ${token}`);
    }
    assert.ok(svg.includes("#b4552d"), `rust missing in ${project.slug} flowchart`);
    assert.ok(svg.includes("#f6f1e6"), `paper missing in ${project.slug} flowchart`);
    assert.ok(svg.includes("#efe3cf"), `warm fill missing in ${project.slug} flowchart`);
    assert.ok(svg.includes("#211d18"), `ink missing in ${project.slug} flowchart`);
  }
});

test("polish pass: one-row desktop nav, scrollable table, roomy dialog", () => {
  const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
  assert.match(css, /nav \{[^}]*flex-wrap: nowrap;/s, "desktop nav stays on one row");
  assert.match(css, /nav \{[^}]*justify-content: space-between;/s, "nav spreads across the column");
  assert.match(css, /table \{[^}]*min-width: 600px;/s, "table keeps readable columns and scrolls in its wrap");
  assert.match(css, /\.evidence-dialog \{[^}]*width: min\(880px, 94vw\);/s, "evidence dialog opens wide");
  assert.match(css, /section\[id\] \{[^}]*scroll-margin-top: 24px;/s, "anchor sections clear the top edge");
  assert.match(css, /@media \(max-width: 680px\) \{\s*nav \{[^}]*flex-wrap: wrap;/s, "nav wraps before intermediate widths overflow");
  assert.ok(css.indexOf("transition: none") > css.indexOf("transition: color 150ms"), "reduced-motion override comes after base link transition");
});

test("body text is justified with hyphenation, chrome stays left or center", () => {
  const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
  assert.match(css, /^p,\s*\nli \{[^}]*text-align: justify;[^}]*hyphens: auto;/ms, "paragraphs and list items justified with hyphens");
  for (const sel of [".name", ".meta", ".contact-line", ".back", ".role", ".company", ".tools-line", ".footer-links", ".footer-quote .q", ".footer-note", ".sig", ".evidence-dialog p", ".sample-note", ".skills-line"]) {
    const escaped = sel.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    assert.match(css, new RegExp(`${escaped} \\{[^}]*text-align: left;`, "s"), `${sel} stays left aligned`);
  }
  assert.match(css, /\.flowchart-figure figcaption \{[^}]*text-align: center;/s, "flowchart caption stays centered");
  assert.ok(!/\.evidence figcaption \{[^}]*text-align:/s.test(css), "evidence caption must not override flowchart centering (equal specificity, later wins)");
  assert.ok(!css.includes(".orn"), "footer ornament styles removed");
  const chrome = readFileSync(new URL("../src/lib/chrome.tsx", import.meta.url), "utf8");
  assert.ok(!chrome.includes('className="orn"'), "footer ornament element removed");
  assert.ok(!chrome.includes("&middot;"), "footer ornament dots removed");
});
