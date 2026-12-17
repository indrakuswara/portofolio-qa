import content from "../content.json";

// Renders **bold** markers from content.json as <strong>.
function rich(text: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? <strong key={i}>{part}</strong> : part,
  );
}

export default function Home() {
  return (
    <main className="page">
      <header>
        <h1>{content.name}</h1>
        <p className="role">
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
        <nav aria-label="Sections">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Tools &amp; Skills</a>
          <a href="#work-projects">Work Projects</a>
          <a href="#projects">Personal Projects</a>
          <a href="#samples">Samples</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section id="about">
        <h2>About</h2>
        <p>{rich(content.about)}</p>
        <p className="philosophy">
          &ldquo;{content.philosophy.quote}&rdquo; {content.philosophy.note}
        </p>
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
        <p>{content.tools.join(" · ")}</p>
        <h3>Technical Skills</h3>
        <p>{content.techSkills.join(" · ")}</p>
        <h3>Soft Skills</h3>
        <p>{content.softSkills.join(" · ")}</p>
      </section>

      <section id="work-projects">
        <h2>Work Projects</h2>
        {content.workProjects.map((project) => (
          <article key={project.title} className="work-project">
            <h3>{project.title}</h3>
            <p className="company">{project.company}</p>
            <ul>
              {project.bullets.map((bullet) => (
                <li key={bullet}>{rich(bullet)}</li>
              ))}
            </ul>
            <p className="tools-line">Tools: {project.tools}</p>
          </article>
        ))}
      </section>

      <section id="projects">
        <h2>Personal Projects</h2>
        {content.projects.map((project) => (
          <article key={project.title} className="project">
            <h3>{project.title}</h3>
            <p>{rich(project.body)}</p>
            <p className="tools-line">Tools: {project.tools}</p>
            <p>
              {"url" in project && project.url ? (
                <a href={project.url} target="_blank" rel="noreferrer">
                  {project.linkLabel}
                </a>
              ) : null}
              {"url" in project && project.url && "caseStudy" in project && project.caseStudy
                ? " · "
                : null}
              {"caseStudy" in project && project.caseStudy ? (
                <a href={project.caseStudy}>Read the case study</a>
              ) : null}
            </p>
          </article>
        ))}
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
        <p>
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
      </footer>
    </main>
  );
}
