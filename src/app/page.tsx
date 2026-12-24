import content from "../content.json";
import { rich } from "../lib/rich";
import { Nav } from "../lib/nav";
import { Monogram, FooterQuote } from "../lib/chrome";

export default function Home() {
  return (
    <main className="page">
      <header>
        <div className="top">
          <Monogram />
          <div>
            <p className="name">{content.name}</p>
            <p className="meta">
              {content.role} | {content.location}
            </p>
            <p className="contact-line">
              <a href={`mailto:${content.email}`}>Email</a>
              {" · "}
              <a href={content.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              {" · "}
              <a href={content.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              {" · "}
              <a href="/IndraKuswara_CV.pdf" download>
                Download CV
              </a>
            </p>
          </div>
        </div>
        <hr className="rule" />
        <h1 className="statement">
          I test supply chain software for a living, and I build small tools
          that make testing <em>less miserable.</em>
        </h1>
        <Nav />
      </header>

      <section id="about">
        <h2>About</h2>
        <p>
          <span className="dropcap">QA</span>
          {rich(content.about.slice(2))}
        </p>
        <div className="pull">
          <span>51</span> critical features automated &middot; regression{" "}
          <span>4 hours &rarr; under 1</span> &middot; <span>95%</span> of
          new-release features covered
        </div>
      </section>

      <section id="experience">
        <h2>Experience</h2>
        {content.experience.map((job) => (
          <article key={`${job.title}-${job.period}`} className="job">
            <h3>
              {job.title}, {job.company}{" "}
              <span className="period">({job.period})</span>
            </h3>
            <ul>
              {job.bullets.map((bullet) => (
                <li key={bullet}>{rich(bullet)}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section id="skills">
        <h2>Tools &amp; Skills</h2>
        <h3>Tools</h3>
        <p className="skills-line">{content.tools.join(" · ")}</p>
        <h3>Technical Skills</h3>
        <p className="skills-line">{content.techSkills.join(" · ")}</p>
        <h3>Soft Skills</h3>
        <p className="skills-line">{content.softSkills.join(" · ")}</p>
      </section>

      <section id="samples">
        <h2>Samples</h2>
        <p>
          Work samples based on UjiCatat, my own live test case recording
          app, showing how I plan, write, and report testing.
        </p>
        <ul className="samples">
          {content.samples.map((sample) => (
            <li key={sample.slug}>
              <a href={`/samples/${sample.slug}`}>{sample.title}</a>
              <span>{sample.summary}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="education">
        <h2>Education</h2>
        <p>{content.education}</p>
      </section>

      <footer id="contact">
        <h2>Contact</h2>
        <p className="footer-links">
          <a href={`mailto:${content.email}`}>{content.email}</a>
          {" · "}
          <a href={content.linkedin} target="_blank" rel="noreferrer">
            linkedin.com/in/indrakuswara
          </a>
          {" · "}
          <a href={content.github} target="_blank" rel="noreferrer">
            github.com/indrakuswara
          </a>
        </p>
        <FooterQuote />
      </footer>
    </main>
  );
}
