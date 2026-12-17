export const metadata = {
  title: "UjiCatat | Indra Kuswara",
  description:
    "UjiCatat is my own web app for recording and running test cases: quick capture, completeness meter, suites, runs with screenshot evidence, share links, and PDF export.",
};

const features = [
  {
    img: "/ujicatat/library.jpg",
    alt: "UjiCatat test case library with quick capture",
    title: "Capture it in seconds",
    body: "I write test cases every day, and spreadsheets were where they went to get lost. UjiCatat starts with a library organized by project and module, and quick capture: type a title, hit Enter, and the draft is saved. No form to fill in before the idea escapes.",
  },
  {
    img: "/ujicatat/editor.jpg",
    alt: "UjiCatat detail editor with completeness meter at 100 percent",
    title: "Fill it in until it is Ready",
    body: "The detail editor holds steps, test data, and expected results, with a completeness meter that only marks a case Ready when it is actually complete. Autosave runs the whole time, so nothing depends on remembering to press save.",
  },
  {
    img: "/ujicatat/suite.jpg",
    alt: "UjiCatat suite builder with the Pilot regression suite",
    title: "Build the suite, reuse the cases",
    body: "Cases are picked into suites like Pilot regression and ordered once, then reused every run. No copies, no drifting duplicates of the same case in five files.",
  },
  {
    img: "/ujicatat/run.jpg",
    alt: "UjiCatat test run with results and screenshot evidence",
    title: "Run it, mark it, prove it",
    body: "A run walks the suite case by case: mark the result, attach screenshot evidence, and lock it in. Evidence images open in a popup viewer, in the run, in the automation report, and on the public share page.",
  },
  {
    img: "/ujicatat/share.jpg",
    alt: "UjiCatat public share page for a finished run",
    title: "Send a link, no login needed",
    body: "Finished runs can be shared as a read-only public link, frozen with their results and evidence. Stakeholders see exactly what was tested without an account, and the link can be revoked any time.",
  },
  {
    img: "/ujicatat/pdf.jpg",
    alt: "UjiCatat PDF evidence report",
    title: "A report worth attaching",
    body: "One click exports a PDF evidence report: honest summary up front, full case detail and screenshots inside. It is the document I attach when someone asks what was actually tested.",
  },
  {
    img: "/ujicatat/automation.jpg",
    alt: "UjiCatat automation control room showing deploy validation runs",
    title: "Every deploy, validated",
    body: "UjiCatat validates itself. After every production deploy, a Playwright smoke suite runs full CRUD against production with uniquely marked test data, cleans up after itself, and posts per-test results with screenshots to an automation control room. The same deploy-validation pattern I run on my other live sites.",
  },
];

export default function UjiCatat() {
  return (
    <main className="page">
      <header>
        <p>
          <a href="/">&larr; Indra Kuswara</a>
        </p>
        <h1>UjiCatat</h1>
        <p className="role">Test cases, suites, runs, evidence. One home.</p>
        <p>
          Test cases scattered in spreadsheets was my daily reality as a QA
          lead. UjiCatat is the web app I built to fix it for myself: record
          cases fast, complete them properly, run them with evidence, and
          share the result. It is live, I sign in with GitHub, and a pilot
          project inside it shows the whole flow end to end.
        </p>
        <p>
          <a href="https://ujicatat.vercel.app" target="_blank" rel="noreferrer">
            ujicatat.vercel.app
          </a>
        </p>
      </header>

      <video
        className="case-video"
        controls
        preload="none"
        poster="/ujicatat/poster.png"
        src="/ujicatat/ujicatat-promo.mp4"
      />

      {features.map((feature) => (
        <section key={feature.title}>
          <h2>{feature.title}</h2>
          <p>{feature.body}</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="case-shot" src={feature.img} alt={feature.alt} loading="lazy" />
        </section>
      ))}

      <section>
        <h2>Stack</h2>
        <p>
          Next.js and TypeScript, PostgreSQL on Neon, Vercel Blob for
          evidence images, GitHub OAuth for sign-in, Playwright for the
          post-deploy smoke validation, deployed on Vercel.
        </p>
        <p>
          <a href="https://ujicatat.vercel.app" target="_blank" rel="noreferrer">
            Open UjiCatat
          </a>
          {" · "}
          <a href="/">Back to portfolio</a>
        </p>
      </section>
    </main>
  );
}
