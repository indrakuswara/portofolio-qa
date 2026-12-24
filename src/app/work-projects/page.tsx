import type { Metadata } from "next";
import content from "../../content.json";
import { Nav } from "../../lib/nav";
import { rich } from "../../lib/rich";
import { Monogram, FooterQuote } from "../../lib/chrome";

export const metadata: Metadata = {
  title: "Work Projects | Indra Kuswara",
  description:
    "Work projects from Advotics, Narasi.tv, and Moladin: promotion calculation testing, real-time location tracking, supply chain automation, UI migration, KPI performance management, and Mokas.",
};

export default function WorkProjects() {
  return (
    <main className="page">
      <header>
        <div className="top">
          <Monogram />
          <div>
            <p className="name">Indra Kuswara</p>
            <p className="back">
              <a href="/">&larr; Back to portfolio</a>
            </p>
          </div>
        </div>
        <hr className="rule" />
        <h1>Work Projects</h1>
        <p className="role">Projects from Advotics, Narasi.tv, and Moladin</p>
        <p className="lede">
          The work behind the job titles: what I tested, how I tested it, and
          what came out of it. Newest first.
        </p>
        <Nav />
      </header>

      {content.workProjects.map((project) => (
        <section key={project.title} className="work-project">
          <h2 className="project-h">{project.title}</h2>
          <p className="company">{project.company}</p>
          <ul>
            {project.bullets.map((bullet) => (
              <li key={bullet}>{rich(bullet)}</li>
            ))}
          </ul>
          <p className="tools-line">Tools: {project.tools}</p>
        </section>
      ))}

      <footer>
        <p className="footer-links">
          <a href="/">Back to portfolio</a>
          {" · "}
          <a href="/personal-projects">Personal Projects</a>
        </p>
        <FooterQuote />
      </footer>
    </main>
  );
}
