import type { Metadata } from "next";
import content from "../../content.json";
import { Nav } from "../../lib/nav";

export const metadata: Metadata = {
  title: "Personal Projects | Indra Kuswara",
  description:
    "Personal projects with evidence: UjiCatat, deploy validation automation, contract testing with Pact, API testing with k6, and SauceDemo E2E automation.",
};

export default function PersonalProjects() {
  return (
    <main className="page">
      <header>
        <p className="back">
          <a href="/">&larr; Indra Kuswara</a>
        </p>
        <h1>Personal Projects</h1>
        <p className="role">Built, shipped, and evidenced</p>
        <p>
          Projects I build outside work to practice what I preach: real
          products, real test suites, and evidence you can check. Open one
          for the story and the proof.
        </p>
        <Nav />
      </header>

      <section>
        <ul className="samples">
          {content.projects.map((project) => (
            <li key={project.slug}>
              <a href={`/personal-projects/${project.slug}`}>{project.title}</a>
              <span>{project.summary}</span>
              <span className="tools-line">Tools: {project.tools}</span>
            </li>
          ))}
        </ul>
      </section>

      <footer>
        <p>
          <a href="/">Back to portfolio</a>
          {" · "}
          <a href="/work-projects">Work Projects</a>
        </p>
      </footer>
    </main>
  );
}
